// Orthographic projection of a rippled sphere, drawn back to front.
const ctx = document.querySelector('canvas').getContext('2d');
ctx.translate(500,500);
ctx.rotate(-0.42);
ctx.lineWidth=2;
for(let i=0;i<=100;i++){
  const t=Math.PI*i/100, r=394*Math.sin(t);
  ctx.beginPath();
  for(let j=0;j<=300;j++){
    const a=j*Math.PI/150;
    const wave=Math.sin(4*a+6*t)*Math.sin(t);
    const x=(r+36*wave)*Math.cos(a);
    const y=-385*Math.cos(t)+r*.31*Math.sin(a)+53*wave;
    ctx.lineTo(x,y);
  }
  ctx.closePath();
  ctx.fillStyle='#0b1111';
  ctx.strokeStyle='hsl('+ (155+25*i/100)+' 78% '+(76-40*i/100)+'%)';
  ctx.fill();ctx.stroke();
}
