"""Finger Rhythm local renderer; shares the chart and pixel renderer with GitHub Pages."""
import base64
import json
import os
import re
import subprocess
from multiprocessing import Pool
import numpy as np
from analisar import carregar, analisar, reservar_cta

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

PRONTOS = ("auto", "floresta", "neon", "cosmos", "vulcao", "oceano", "castelo", "deserto", "gelo")

def arquivos(op):
    """Motor, mundos prontos e só os temas de música que este vídeo usa."""
    pedidos = [op.get("tema") or "auto"] + [f.get("tema") for f in op.get("fases") or [] if isinstance(f, dict)]
    extras = []
    for k in dict.fromkeys(k for k in pedidos if k and k not in PRONTOS):
        if not re.fullmatch(r"[a-z0-9_-]+", k) or not os.path.exists(os.path.join(RAIZ, "temas-finger", k + ".js")):
            raise SystemExit(f"Tema Finger '{k}' não existe em temas-finger/.")
        extras.append(f"temas-finger/{k}.js")
    return ["fingerarte.js", "temas-finger/mundos.js", *extras, "finger.js"]

def pagina(p, mapa, op, popup="nao"):
    from gerar import abrir, por_popup
    br = abrir(p)
    pg = br.new_page(viewport={"width": 540, "height": 960})
    pg.set_content('<meta charset="utf-8"><canvas id="c"></canvas>')
    for nome in arquivos(op):
        with open(os.path.join(RAIZ, nome), encoding="utf-8") as f:
            pg.add_script_tag(content=f.read())
    D = pg.evaluate("""([mapa,op]) => {
        window.D=planejarFinger(mapa,op); window.M=motorFinger(document.getElementById('c'),D);
        return D;
    }""", [mapa, op])
    por_popup(pg, popup, [], mapa["duracao"], "finger")
    return br, pg, D

def quadro(pg, t):
    return base64.b64decode(pg.evaluate("""t => (M.desenhar(t),
      comPopup(document.getElementById('c'),t,false).toDataURL('image/png').split(',')[1])""", t))

def parte(args):
    from playwright.sync_api import sync_playwright
    mapa, op, popup, i0, i1, dest, fps, crf = args
    ff = subprocess.Popen(["ffmpeg","-y","-v","error","-f","image2pipe","-c:v","png","-framerate",str(fps),"-i","-",
        "-c:v","libx264","-pix_fmt","yuv420p","-preset","veryfast","-crf",str(crf),dest], stdin=subprocess.PIPE)
    try:
        with sync_playwright() as p:
            br, pg, _ = pagina(p, mapa, op, popup)
            try:
                for i in range(i0,i1): ff.stdin.write(quadro(pg,(i+.5)/fps))
            finally: br.close()
        ff.stdin.close()
        if ff.wait(): raise RuntimeError("FFmpeg falhou")
    except BaseException:
        ff.kill(); ff.wait(); raise

def retro(x, modo, taxa=48000):
    """Same source-derived band shaping, sample-and-hold and blend as retroaudio.js."""
    if modo == "original": return x
    from scipy.signal import lfilter
    eight=modo=="8bit"; blend=.42 if modo=="hibrido" else 1
    rate=11025 if eight else 24000; levels=127 if eight else 32767
    def lp(y,hz):
        a=1-np.exp(-2*np.pi*hz/taxa)
        return lfilter([a],[1,-(1-a)],y,axis=0)
    low=lp(x,180); mid=lp(x,2600 if eight else 5500)
    shaped=.90*np.tanh(low*2.15)+.64*np.tanh((mid-low)*(3.2 if eight else 1.9))+.20*np.tanh((x-mid)*1.6)
    filtered=lp(shaped,min(rate*.42,8500))
    if not len(x): return x
    event=np.ceil(np.floor(np.arange(len(x))*rate/taxa)*taxa/rate).astype(int)
    held=np.round(np.clip(filtered[event],-1,1)*levels)/levels
    a=.6 if eight else .85
    rebuilt=lfilter([a],[1,-(1-a)],held,axis=0)
    return np.clip(x*(1-blend)+rebuilt*blend,-1,1).astype(np.float32)

def gerar(o):
    from playwright.sync_api import sync_playwright
    from gerar import faixa_picos
    y=carregar(o.musica,o.inicio,o.duracao)
    stems=None
    if o.separar:
        from separar import separar, modelo_para
        stems=separar(o.musica,o.inicio,o.duracao,o.saida,nome=modelo_para(o.seguir))
    mapa=analisar(y, [], o.bpm,o.seguir,"dificil",stems,vias=4,livres=True,com_segurar=False)
    if stems is not None and not mapa.get("canto"):
        from analisar import mapa_vocal
        mapa.update(mapa_vocal(stems.get("vocals"), y))
    mapa["inicio"], mapa["ajuste"] = o.inicio, o.ajuste_letra
    reservar_cta(mapa,o.cta)
    fases=None
    if o.finger_fases:
        with open(o.finger_fases,encoding="utf-8") as f: fases=json.load(f)
    op={"tema":o.tema,"semente":o.semente,"identidade":os.path.basename(o.musica),"cta":o.cta!="nao"}
    if fases is not None: op["fases"]=fases
    with sync_playwright() as p:
        br,pg,D=pagina(p,mapa,op,o.popup)
        try:
            print(f"Finger Rhythm | {mapa['bpm']} BPM | {len(D['notas'])} notas",flush=True)
            for i,s in enumerate(D["phases"]): print(f"Fase {i+1}: {s['dedos']} dedos, {s['velocidade']}, {s['tema']}, {s['notas']} notas",flush=True)
            if o.capa or o.nome:
                img=pg.evaluate("i => (M.capa(i),document.getElementById('c').toDataURL('image/png').split(',')[1])",{"musica":o.nome or os.path.basename(o.musica),"banda":o.banda,"slogan":o.slogan})
                with open(os.path.join(o.saida,"capa.png"),"wb") as f: f.write(base64.b64decode(img))
            if o.foto:
                for s in o.foto.split(","):
                    with open(os.path.join(o.saida,f"foto_{s}.png"),"wb") as f: f.write(quadro(pg,float(s)))
        finally: br.close()
    if o.capa or o.foto: return
    fps=o.fps; total=max(1,int(mapa["duracao"]*fps)); dur=total/fps
    workers=max(1,min(4,os.cpu_count() or 2,total))
    arqs=[os.path.abspath(os.path.join(o.saida,f"finger_parte{i}.mp4")) for i in range(workers)]
    with Pool(workers) as pool:
        pool.map(parte,[(mapa,op,o.popup,total*i//workers,total*(i+1)//workers,arqs[i],fps,o.crf) for i in range(workers)])
    lista=os.path.join(o.saida,"finger_partes.txt")
    with open(lista,"w",encoding="utf-8") as f:
        for a in arqs: f.write(f"file '{os.path.basename(a)}'\n")
    n=round(dur*48000)
    if o.som=="picos":
        x=np.repeat(faixa_picos(D["tempos"],dur)[:,None],2,axis=1)
    elif o.som=="efeitos":
        x=np.zeros((n,2),np.float32)
    else:
        raw=subprocess.check_output(["ffmpeg","-v","error","-ss",str(o.inicio),"-t",str(dur),"-i",o.musica,
                                    "-ac","2","-ar","48000","-f","f32le","-"])
        x=np.frombuffer(raw,np.float32).reshape(-1,2).copy()
        x=np.pad(x[:n],((0,max(0,n-len(x))),(0,0)))
        fade=min(n//2,round(.15*48000)); tail=min(n//2,round(1.5*48000))
        if fade: x[:fade]*=np.linspace(0,1,fade)[:,None]
        if tail: x[-tail:]*=np.linspace(1,0,tail)[:,None]
        x=retro(x,o.finger_audio)
    mp4=os.path.join(o.saida,"video.mp4")
    subprocess.run(["ffmpeg","-y","-v","error","-f","concat","-safe","0","-i",lista,"-f","f32le","-ar","48000","-ac","2","-i","-",
                    "-map","0:v","-map","1:a","-c:v","copy","-c:a","aac","-b:a","192k","-movflags","+faststart",mp4],input=x.astype(np.float32).tobytes(),check=True)
    for a in arqs+[lista]: os.remove(a)
    print("pronto:",mp4,flush=True)


def conferir(nome, codigo):
    """Abre um tema de música, desenha as cinco fases e devolve o que falta (usado pelo publicar_tema.py)."""
    from playwright.sync_api import sync_playwright
    from gerar import abrir
    falta=[]
    mapa=dict(duracao=50,bpm=120,batidas=[i*.5 for i in range(101)],passo_energia=.1,energia=[.3+.6*((i//60)%2) for i in range(500)],
              notas=[dict(t=i*.5,p=i%2,som=["bumbo","caixa","baixo","melodia"][i%4],f=.8) for i in range(1,100)])
    with sync_playwright() as p:
        br=abrir(p); pg=br.new_page(); pg.set_content("<p>")
        try:
            for a in ("fingerarte.js","temas-finger/mundos.js"):
                with open(os.path.join(RAIZ,a),encoding="utf-8") as f: pg.add_script_tag(content=f.read())
            pg.add_script_tag(content=codigo)
            with open(os.path.join(RAIZ,"finger.js"),encoding="utf-8") as f: pg.add_script_tag(content=f.read())
            r=pg.evaluate("""([mapa,nome]) => {
              const falta=[], F=MUNDOS_FINGER[nome]; if(!F) return ['MUNDOS_FINGER.'+nome];
              const K=fingerArte(document), ids=new Set();
              for(let i=0;i<5;i++){ const m=F(K,i); ids.add(m.id);
                for(const k of ['id','nome','nevoa','onda','piso','parede','poste','arco','pulseira','topo','baixo','topoVivo','baixoVivo','antesDaMao','frente']) if(!m[k]) falta.push('fase '+(i+1)+': '+k); }
              if(falta.length) return falta;
              if(ids.size<3) falta.push('pelo menos 3 cenas com id diferente (achei '+ids.size+')');
              const D=planejarFinger(mapa,{tema:nome}), L=(c)=>{const q=document.createElement('canvas');q.width=90;q.height=160;const g=q.getContext('2d',{willReadFrequently:true});g.imageSmoothingEnabled=false;g.drawImage(c,0,0,90,160);return g.getImageData(0,0,90,160).data;};
              const medias=[]; let ms=0;
              for(let i=0;i<5;i++){ const c=document.createElement('canvas'), M=motorFinger(c,D), t=i*10+5.02; M.desenhar(t); const a=L(c);
                let furo=0; for(let k=3;k<a.length;k+=4) if(a[k]<250) furo++; if(furo) falta.push('fase '+(i+1)+': '+Math.ceil(furo/144)+'% da tela sem pintura');
                const t0=performance.now(); M.desenhar(t+.3); ms=Math.max(ms,performance.now()-t0); const b=L(c);
                let mexe=0,n=0; for(let y=0;y<160;y++)for(let x=0;x<90;x++){ if(y>30&&y<80&&x>12&&x<78) continue; if(y>=80&&x>17&&x<64) continue; n++; const k=(y*90+x)*4; if(Math.abs(a[k]-b[k])+Math.abs(a[k+1]-b[k+1])+Math.abs(a[k+2]-b[k+2])>40) mexe++; }
                if(mexe/n<.06) falta.push('fase '+(i+1)+': fundo quase parado ('+(mexe/n*100).toFixed(0)+'% se mexe, mínimo 6%)');
                const q=[]; for(const [y0,y1] of [[16,30],[95,115],[130,158]]) for(let z=0;z<3;z++){ let s=0,w=0; for(let y=y0;y<y1;y++)for(let x=0;x<90;x++){if(x>17&&x<64&&y>80)continue;s+=a[(y*90+x)*4+z];w++;} q.push(s/w); } medias.push(q); }
              let dif=0; for(let i=0;i<5;i++) if(medias.slice(0,i).every(o=>o.reduce((s,v,k)=>s+Math.abs(v-medias[i][k]),0)/9>12)) dif++;
              if(dif<3) falta.push('pelo menos 3 fases com cores bem diferentes (achei '+dif+')');
              if(ms>400) falta.push('quadro lento demais ('+Math.round(ms)+' ms): guarde as peças com peca()');
              return falta; }""",[mapa,nome])
            falta+=r
        except Exception as e:
            falta.append("rodar sem erro: "+str(e).splitlines()[0])
        finally: br.close()
    return falta
