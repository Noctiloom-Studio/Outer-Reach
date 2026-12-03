// One neutral silhouette for all unanalysed objects; no colour, size or icon encodes their type.
export function drawUnknownContact(ctx,o){
 const x=Math.round(o.x),y=Math.round(o.y);
 ctx.save();ctx.fillStyle="#26384a";ctx.strokeStyle="#9DB5C8";ctx.lineWidth=1;
 ctx.beginPath();ctx.moveTo(x,y-12);ctx.lineTo(x+12,y);ctx.lineTo(x,y+12);ctx.lineTo(x-12,y);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.fillStyle="#EDF6FF";ctx.font="bold 12px system-ui";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText("?",x,y);ctx.restore();
}
