(function(root){
"use strict";

const W=1536,H=1536;
const themes={
 ginkgo:{sx:0,sy:0,qr:[119,121,284],bg:"#24222b",gold:"#f7d482"},
 moon:{sx:512,sy:0,qr:[118,120,282],bg:"#16182a",gold:"#f7d482"},
 crimson:{sx:1024,sy:0,qr:[108,117,286],bg:"#321e25",gold:"#f7d482"},
 lotus:{sx:0,sy:512,qr:[120,115,284],bg:"#22263f",gold:"#e5c68b"},
 cat:{sx:512,sy:512,qr:[118,114,284],bg:"#302a36",gold:"#f7d482"},
 ocean:{sx:1024,sy:512,qr:[110,114,284],bg:"#172b49",gold:"#f7d482"}
};
const artwork=new Image();
artwork.src="./assets/frames.png?v=08g";
function qrPixels(c,m,x,y,scale,margin=4){
 const n=(m.length+margin*2)*scale;
 c.fillStyle="#fff";c.fillRect(x,y,n,n);
 c.fillStyle="#000";
 for(let r=0;r<m.length;r++)for(let col=0;col<m.length;col++)if(m[r][col])c.fillRect(x+(col+margin)*scale,y+(r+margin)*scale,scale,scale);
}
const plaqueColors={
 ginkgo:["#574021","#241912"],moon:["#353653","#18192d"],crimson:["#592733","#29151e"],
 lotus:["#414b72","#1c203a"],cat:["#5a442d","#2a2027"],ocean:["#284b6b","#12273f"]
};
function font(c,n,weight="bold"){c.font=weight+" "+n+'px "DejaVu Sans", "Segoe UI", Arial, sans-serif'}
function clean(v){return String(v||"").trim().replace(/\s+/g," ").slice(0,120)}
function splitLines(c,txt,max){
 const lines=[];let line="";
 for(const word of txt.split(" ")){
   const next=line?line+" "+word:word;
   if(c.measureText(next).width<=max){line=next;continue}
   if(line){lines.push(line);line=""}
   for(const ch of Array.from(word)){if(line&&c.measureText(line+ch).width>max){lines.push(line);line=ch}else line+=ch}
 }
 if(line)lines.push(line);return lines;
}
function layoutTitle(c,txt,max,s){
 let size=Math.round(58*s),lines=[];
 do{font(c,size);lines=splitLines(c,txt,max);if(lines.length<=2)break;size-=2}while(size>Math.round(25*s));
 return {size,lines};
}
function plaquePath(c,x,y,w,h,cut){
 c.beginPath();c.moveTo(x+cut,y);c.lineTo(x+w-cut,y);c.lineTo(x+w,y+cut);c.lineTo(x+w,y+h-cut);
 c.lineTo(x+w-cut,y+h);c.lineTo(x+cut,y+h);c.lineTo(x,y+h-cut);c.lineTo(x,y+cut);c.closePath()
}
function diamond(c,x,y,r){c.beginPath();c.moveTo(x,y-r);c.lineTo(x+r,y);c.lineTo(x,y+r);c.lineTo(x-r,y);c.closePath();c.fill()}
function plaque(c,side,extra,t,theme,title,credit,layout){
 const s=side/1536,x=Math.round(68*s),y=side+Math.round(20*s),w=side-2*x,h=extra-Math.round(40*s);
 const col=plaqueColors[theme]||plaqueColors.ginkgo;
 c.save();const grad=c.createLinearGradient(0,y,0,y+h);grad.addColorStop(0,col[0]);grad.addColorStop(1,col[1]);
 plaquePath(c,x,y,w,h,24*s);c.fillStyle=grad;c.fill();c.strokeStyle=t.gold;c.lineWidth=3*s;c.stroke();
 plaquePath(c,x+10*s,y+10*s,w-20*s,h-20*s,17*s);c.strokeStyle="#bd9859";c.lineWidth=1.25*s;c.stroke();
 const cx=side/2,mid=y+h/2;c.fillStyle=t.gold;
 diamond(c,x+42*s,mid,9*s);diamond(c,x+w-42*s,mid,9*s);
 c.textAlign="center";c.textBaseline="middle";
 const max=w-145*s,th=layout.lines.length*layout.size*1.23,ch=credit?32*s:0,gap=title&&credit?12*s:0;
 let cursor=mid-(th+gap+ch)/2;
 if(title){font(c,layout.size);c.fillStyle="#fff3d9";for(const line of layout.lines){c.fillText(line,cx,cursor+layout.size*.615,max);cursor+=layout.size*1.23}}
 if(credit){cursor+=gap;font(c,Math.round(30*s),"normal");c.fillStyle=t.gold;c.fillText(credit,cx,cursor+ch/2,max)}
 c.restore();
}
function drawCard(canvas,m,opts={}){
 const t=themes[opts.theme]||themes.ginkgo;
 const title=clean(opts.title),credit=clean(opts.credit);
 const [px,py,pn]=t.qr, modules=m.length+8;
 // Adjust canvas resolution to fit the artwork opening exactly with integer-size modules.
 const scale=Math.max(5,Math.round(pn*3/modules)),qsize=modules*scale;
 const side=Math.floor(qsize*512/pn);
 const unit=side/1536;
 const measure=canvas.getContext("2d");
 const layout=title?layoutTitle(measure,title,side-285*unit,unit):{size:0,lines:[]};
 const extra=title||credit?Math.ceil(Math.max(144*unit,layout.lines.length*layout.size*1.23+(credit?32*unit:0)+(title&&credit?12*unit:0)+90*unit)):0;
 canvas.width=side;canvas.height=side+extra;
 const c=canvas.getContext("2d",{willReadFrequently:true});
 c.fillStyle=t.bg;c.fillRect(0,0,side,side+extra);
 if(artwork.complete&&artwork.naturalWidth)c.drawImage(artwork,t.sx,t.sy,512,512,0,0,side,side);
 const x=Math.floor(px*side/512),y=Math.floor(py*side/512);
 // Thin accent outside the quiet zone; never overlaps QR modules.
 c.strokeStyle=t.gold;c.lineWidth=3;c.strokeRect(x-2,y-2,qsize+4,qsize+4);
 qrPixels(c,m,x,y,scale,4);
 if(extra)plaque(c,side,extra,t,opts.theme,title,credit,layout);
 return canvas;
}
function ready(){return artwork.decode()}
function drawRaw(canvas,m){const scale=Math.max(8,Math.ceil(1024/(m.length+8))),n=(m.length+8)*scale;canvas.width=n;canvas.height=n;qrPixels(canvas.getContext("2d"),m,0,0,scale,4);return canvas}
root.LutusCard={drawCard,drawRaw,themes,ready,size:[W,H]};
})(globalThis);
