import random
random.seed(8)
start='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 650"><defs><filter id="ink"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4"/></filter><linearGradient id="wash" x2="0" y2="1"><stop stop-color="#78978c" stop-opacity=".5"/><stop offset="1" stop-color="#f5f7ef" stop-opacity=".1"/></linearGradient></defs>'
# Bamboo grove: independent traditional painting for search.
s=start+'<g filter="url(#ink)">'
for x in [30,70,145,210,1370,1440,1510,1580]:
 lean=random.randint(-100,100)
 for y in range(0,650,100):
  xx=x+lean*y/650;s+=f'<path d="M{xx} {y+95} L{xx+lean/7} {y}" stroke="#56705b" stroke-width="{random.randint(7,14)}" opacity=".55"/><path d="M{xx-8} {y+92}l20 -2" stroke="#263d2c" opacity=".5"/>'
  if y%200==0:
   for i in range(9):
    dx=random.randint(-115,115);dy=random.randint(-60,70)
    s+=f'<path d="M{xx} {y} Q{xx+dx/3} {y+dy-20} {xx+dx} {y+dy}" fill="none" stroke="#496c4d" opacity=".5"/><path d="M{xx+dx*.6} {y+dy*.6}q{dx*.3-20} -30 {dx*.4} {dy*.6}q-20 9 {-dx*.4} {-dy*.6}" fill="#58765b" opacity=".6"/>'
s+='</g></svg>';open('public/bamboo.svg','w').write(s)
# Lotus pond painting for favorites.
s=start+'<g filter="url(#ink)">'
for i in range(20):
 x=random.randint(10,1590);y=random.randint(350,650)
 s+=f'<ellipse cx="{x}" cy="{y}" rx="{random.randint(30,80)}" ry="{random.randint(12,30)}" fill="#89a58b" opacity=".4"/><path d="M{x} {y}q-20 -60 6 -110" fill="none" stroke="#6b8867" opacity=".5"/>'
 if i%2==0:
  for a in range(-2,3):s+=f'<path d="M{x+6} {y-100}Q{x+a*18-20} {y-170} {x+a*12} {y-155}Q{x+a*20+25} {y-125} {x+6} {y-100}" fill="#c58796" opacity=".45"/>'
for i in range(18):
 x=random.randint(0,1500);y=random.randint(430,650);s+=f'<path d="M{x} {y}q60 -10 130 0" fill="none" stroke="#8aaca1" opacity=".35"/>'
s+='</g></svg>';open('public/lotus.svg','w').write(s)
# Layered mountain ink wash for feng shui guide.
s=start+'<g filter="url(#ink)">'
for row in range(3):
 pts='0,650 '
 for x in range(-50,1700,75):pts+=f'{x},{random.randint(150,430)+row*65} '
 pts+='1600,650';s+=f'<polygon points="{pts}" fill="url(#wash)" opacity="{.4+row*.15}"/>'
for i in range(30):
 x=random.choice([random.randint(0,330),random.randint(1250,1600)]);y=random.randint(380,650);s+=f'<path d="M{x} {y}v-55" stroke="#405846" opacity=".5"/>'
 for j in range(4):s+=f'<path d="M{x} {y-55+j*10}l{-12-j*4} 15h{24+j*8}z" fill="#455f4c" opacity=".45"/>'
s+='</g></svg>';open('public/mountains.svg','w').write(s)
