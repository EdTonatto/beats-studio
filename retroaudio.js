// Source-only offline timbre effect, not MIDI transcription. Duration and sample count stay unchanged.
// 16-bit uses band shaping and a subtle sampler-style harmonic saturation; 8-bit is more stepped.
export function retroChannel(samples, sampleRate, mode='16bit') {
  if(mode==='original') return samples;
  if(!['8bit','16bit','hibrido'].includes(mode))throw Error('Modo de áudio retrô inválido');
  const eight=mode==='8bit', blend=mode==='hibrido'?.42:1, rate=eight?11025:24000, levels=eight?127:32767;
  const lowA=1-Math.exp(-2*Math.PI*180/sampleRate), highA=1-Math.exp(-2*Math.PI*(eight?2600:5500)/sampleRate);
  const aa=1-Math.exp(-2*Math.PI*Math.min(rate*.42,8500)/sampleRate);
  let low=0,mid=0,filtered=0, held=0,phase=1,prev=0;
  for(let i=0;i<samples.length;i++){
    const x=samples[i];low+=lowA*(x-low);mid+=highA*(x-mid);
    const band=mid-low,air=x-mid;
    const shaped=.90*Math.tanh(low*2.15)+.64*Math.tanh(band*(eight?3.2:1.9))+.20*Math.tanh(air*1.6);
    filtered+=aa*(shaped-filtered);
    if(phase>=1){held=Math.round(Math.max(-1,Math.min(1,filtered))*levels)/levels;phase-=1;}
    phase+=rate/sampleRate;
    // small reconstruction filter; no time shift or tempo change
    prev+= (eight?.6:.85)*(held-prev);
    samples[i]=Math.max(-1,Math.min(1,x*(1-blend)+prev*blend));
  }
  return samples;
}
export function retroBuffer(b,mode){if(mode==='original')return b;for(let c=0;c<b.numberOfChannels;c++)retroChannel(b.getChannelData(c),b.sampleRate,mode);return b;}
