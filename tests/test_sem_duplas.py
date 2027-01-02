"""Regression: single attacks outside gold, minimum spacing, Easy density."""
import pathlib, sys, unittest
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "localworker"))
from analisar import limpar_toques, FOLGA_GLOBAL

def note(t,p=0,d=0,dupla=False,f=.5):
    return dict(t=t,p=p,d=d,dupla=dupla,f=f)
class SemDuplas(unittest.TestCase):
    def test_todos_niveis(self):
        orig = [note(i*.05,i%2,f=((i%7)+1)/7) for i in range(200)]
        orig += [note(5,p,dupla=True) for p in (0,1,0)]
        orig += [note(6,0,d=1.2,f=1)]
        for nivel, gap in FOLGA_GLOBAL.items():
            with self.subTest(nivel=nivel):
                notas, ouros = limpar_toques(orig,[5,5],nivel,10)
                soltas = [n for n in notas if not n["dupla"]]
                self.assertEqual(ouros,[5])
                self.assertEqual([(n["t"],n["p"]) for n in notas if n["dupla"]], [(5,0),(5,1)])
                self.assertTrue(all(b["t"]-a["t"]>=gap-1e-9 for a,b in zip(soltas,soltas[1:])))
                self.assertTrue(all(abs(n["t"]-5)>=gap-1e-9 for n in soltas))
                self.assertTrue(all(n in orig for n in notas))
                if nivel=="facil":self.assertLessEqual(len(soltas),18)
    def test_conflito_preserva_forte(self):
        notas,_=limpar_toques([note(2,0,f=.1),note(2,1,f=.9),note(2.08,0,f=.4),note(3,0,d=.6)],[],"normal",10)
        self.assertEqual([(n["t"],n["p"]) for n in notas],[(2,1),(3,0)])
    def test_progressivo(self):
        original = [note(i/20, i%2, f=((i%7)+1)/7) for i in range(600)]
        original += [note(t,p,dupla=True) for t in (5,10,20,25) for p in (0,1)]
        notas, ouros = limpar_toques(original,[5,10,20,25],"progressivo",30)
        comuns = [n for n in notas if not n["dupla"]]
        fase = lambda t: min(2,int(t/10))
        gaps = (.28,.20,.18)
        limites = (18,25,40)
        counts = [sum(fase(n["t"])==i for n in comuns) for i in range(3)]
        self.assertTrue(all(0 < n <= teto for n, teto in zip(counts,limites)))
        self.assertTrue(counts[0] < counts[1] < counts[2])
        self.assertEqual(ouros,[5,10,20,25])
        self.assertEqual(sum(n["dupla"] for n in notas),8)
        self.assertTrue(all(b["t"]-a["t"]>=max(gaps[fase(a["t"])],gaps[fase(b["t"])])-1e-9 for a,b in zip(comuns,comuns[1:])))
        self.assertTrue(all(abs(n["t"]-o)>=max(gaps[fase(n["t"])],gaps[fase(o)])-1e-9 for n in comuns for o in ouros))
        self.assertEqual(limpar_toques([],[],"progressivo",0),([],[]))
if __name__=="__main__":unittest.main()
