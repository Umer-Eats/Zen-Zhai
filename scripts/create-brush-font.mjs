/** Original Zen Zhai Brush Latin letterforms. Run: node scripts/create-brush-font.mjs.
 * The centerlines and broad-nib outlines below are original artwork, released
 * with the project. No third-party font outlines are used.
 */
import fs from 'node:fs';
import opentype from 'opentype.js';

// Each stroke uses a centerline; Q is a quadratic brush gesture.
const letters = {
 A:[650,'M30 0 L310 700 L580 0','M135 240 Q300 265 480 240'],
 B:[610,'M85 0 L100 700','M100 690 Q560 760 510 500 Q475 365 110 365','M110 365 Q600 440 530 155 Q480 -35 85 12'],
 C:[650,'M555 600 Q420 765 205 635 Q-20 480 100 160 Q245 -80 555 100'],
 D:[670,'M85 0 L100 700','M100 690 Q610 740 585 365 Q570 -20 85 12'],
 E:[570,'M495 685 Q305 715 100 690 L85 15 Q300 -5 510 20','M100 365 L430 375'],
 F:[550,'M85 0 L100 690 Q305 715 500 685','M100 370 L425 380'],
 G:[690,'M570 595 Q430 770 210 635 Q-10 480 105 160 Q255 -75 575 95 L580 330 L375 330'],
 H:[680,'M95 700 L80 0','M570 705 L555 0','M90 350 Q300 375 565 355'],
 I:[320,'M85 690 L250 700','M165 690 L150 10','M65 0 L240 10'],
 J:[490,'M235 690 L430 700','M360 695 L345 155 Q310 -90 85 30'],
 K:[630,'M95 700 L80 0','M550 700 L100 310','M275 465 L565 0'],
 L:[540,'M100 700 L85 15 Q295 -5 495 25'],
 M:[820,'M60 0 L100 700 L385 100 L690 700 L730 0'],
 N:[700,'M80 0 L95 700 L580 0 L595 700'],
 O:[720,'M365 700 Q70 705 75 350 Q60 -5 350 0 Q640 -5 640 355 Q655 705 365 700'],
 P:[600,'M85 0 L100 690 Q550 755 525 485 Q500 300 95 355'],
 Q:[720,'M365 700 Q70 705 75 350 Q60 -5 350 0 Q640 -5 640 355 Q655 705 365 700','M390 150 Q520 -30 680 -100'],
 R:[650,'M85 0 L100 690 Q550 755 525 485 Q500 300 95 355','M325 360 Q465 125 580 0'],
 S:[590,'M500 610 Q350 780 155 635 Q-15 480 315 350 Q665 205 450 40 Q240 -90 65 100'],
 T:[630,'M40 680 Q310 710 590 690','M320 695 L300 0'],
 U:[680,'M95 700 L85 220 Q85 -30 320 0 Q555 -25 565 230 L580 700'],
 V:[640,'M65 700 L300 0 L585 700'],
 W:[900,'M60 700 L235 0 L460 590 L615 0 L850 700'],
 X:[640,'M75 700 L570 0','M565 700 L65 0'],
 Y:[650,'M65 700 L315 340 L590 700','M315 340 L300 0'],
 Z:[610,'M75 685 L545 700 L65 15 L540 20'],
 a:[520,'M430 400 Q280 555 120 400 Q-15 175 120 40 Q255 -80 420 150','M430 475 L415 30 Q435 -5 485 30'],
 b:[530,'M100 735 L80 0','M90 340 Q260 575 425 420 Q555 220 400 40 Q230 -75 90 100'],
 c:[460,'M400 400 Q265 550 115 400 Q-15 215 105 55 Q240 -60 405 70'],
 d:[540,'M425 400 Q270 555 115 400 Q-15 175 115 40 Q260 -80 420 150','M445 735 L420 25 Q445 -5 495 30'],
 e:[480,'M80 245 Q270 220 415 320 Q380 550 175 440 Q-5 325 90 100 Q205 -65 425 65'],
 f:[330,'M65 -190 Q130 100 145 475 Q150 780 325 695','M30 460 L300 475'],
 g:[540,'M430 400 Q270 555 115 400 Q-15 175 115 40 Q260 -80 420 150','M435 475 L415 -55 Q375 -300 100 -145'],
 h:[540,'M100 735 L80 0','M90 330 Q280 570 415 410 Q450 345 430 35 Q450 -5 495 30'],
 i:[260,'M120 465 L100 35 Q120 -5 185 30','M130 650 L132 670'],
 j:[270,'M155 465 L135 -70 Q120 -240 -15 -180','M165 650 L167 670'],
 k:[500,'M100 735 L80 0','M430 475 L95 190','M245 315 L450 0'],
 l:[260,'M125 735 L100 35 Q120 -5 195 30'],
 m:[810,'M90 470 L75 0','M85 330 Q240 565 370 410 L360 0','M370 330 Q550 560 685 410 Q720 345 700 35 Q720 -5 765 30'],
 n:[540,'M90 470 L75 0','M85 330 Q275 570 415 410 Q450 345 430 35 Q450 -5 495 30'],
 o:[530,'M270 475 Q55 475 60 235 Q45 -5 255 0 Q470 -5 465 240 Q480 475 270 475'],
 p:[540,'M95 470 L70 -205','M90 340 Q270 575 430 420 Q560 220 405 40 Q235 -75 90 100'],
 q:[530,'M430 400 Q270 555 115 400 Q-15 175 115 40 Q260 -80 420 150','M435 475 L410 -205'],
 r:[390,'M90 470 L75 0','M85 325 Q215 570 350 420'],
 s:[430,'M360 405 Q210 550 90 405 Q5 295 225 230 Q460 145 305 20 Q160 -60 55 65'],
 t:[340,'M160 650 L140 125 Q130 -40 295 40','M40 460 L300 475'],
 u:[540,'M90 470 L75 140 Q65 -50 240 15 Q340 50 420 180','M435 475 L420 35 Q440 -5 495 30'],
 v:[490,'M55 475 L235 0 L445 475'],
 w:[720,'M50 475 L190 0 L365 420 L500 0 L680 475'],
 x:[480,'M65 475 L420 0','M415 475 L55 0'],
 y:[490,'M55 475 L235 0','M445 475 L195 -110 Q130 -250 35 -180'],
 z:[450,'M65 460 L390 475 L55 10 L395 20'],
};

function sample(stroke) {
 const tokens=stroke.match(/[MLQ]|-?\d+(?:\.\d+)?/g); let i=0,x=0,y=0; const points=[];
 while(i<tokens.length){const command=tokens[i++];
  if(command==='M'){x=+tokens[i++];y=+tokens[i++];points.push([x,y]);}
  if(command==='L'){const nx=+tokens[i++],ny=+tokens[i++];const n=Math.max(2,Math.ceil(Math.hypot(nx-x,ny-y)/18));const sx=x,sy=y;for(let j=1;j<=n;j++)points.push([sx+(nx-sx)*j/n,sy+(ny-sy)*j/n]);x=nx;y=ny;}
  if(command==='Q'){const cx=+tokens[i++],cy=+tokens[i++],nx=+tokens[i++],ny=+tokens[i++],sx=x,sy=y;for(let j=1;j<=32;j++){const t=j/32,u=1-t;points.push([u*u*sx+2*u*t*cx+t*t*nx,u*u*sy+2*u*t*cy+t*t*ny]);}x=nx;y=ny;}
 }return points;
}

function brush(path,stroke){
 const points=sample(stroke),left=[],right=[];
 for(let i=0;i<points.length;i++){
  const [x,y]=points[i],before=points[Math.max(0,i-1)],after=points[Math.min(points.length-1,i+1)];
  const dx=after[0]-before[0],dy=after[1]-before[1],len=Math.hypot(dx,dy)||1;
  const nx=-dy/len,ny=dx/len;
  // Broad brush: dark downstrokes, lighter cross strokes, tapered entry/exit.
  const edge=Math.min(i,points.length-1-i),taper=.52+.48*Math.min(1,edge/4);
  const radius=(12+19*Math.abs(nx*.94+ny*.34))*taper;
  const drift=1.1*Math.sin(i*.57);
  left.push([x+nx*(radius+drift)+y*.035+35,y+ny*(radius+drift)]);
  right.push([x-nx*radius+y*.035+35,y-ny*radius]);
 }
 const outline=[...left,...right.reverse()];path.moveTo(...outline[0]);for(const point of outline.slice(1))path.lineTo(...point);path.close();
}
const glyphs=[new opentype.Glyph({name:'.notdef',advanceWidth:500,path:new opentype.Path()}),new opentype.Glyph({name:'space',unicode:32,advanceWidth:270,path:new opentype.Path()})];
for(const [letter,[width,...strokes]] of Object.entries(letters)){
 const path=new opentype.Path();for(const stroke of strokes)brush(path,stroke);
 glyphs.push(new opentype.Glyph({name:letter,unicode:letter.charCodeAt(0),advanceWidth:width+45,path}));
}
const font=new opentype.Font({familyName:'Zen Zhai Brush',styleName:'Regular',unitsPerEm:1000,ascender:850,descender:-280,glyphs});
for (const names of Object.values(font.names)) {
 names.copyright={en:'Copyright 2026 Zen Zhai. Original letterforms. MIT License.'};
 names.description={en:'Original Latin brush lettering inspired by the rhythm, pressure, and tapered gestures of Chinese calligraphy.'};
}
fs.writeFileSync(new URL('../public/fonts/zen-zhai-brush.otf',import.meta.url),Buffer.from(font.toArrayBuffer()));
console.log(`Created Zen Zhai Brush: ${glyphs.length} original glyphs.`);
