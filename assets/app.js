"use strict";
const $=s=>document.querySelector(s), D=document;
const sample="#TA#eJxrZ2RlmjaDn8mGYdIkFtZJzKxT09kYWCccmDDrLKMOmwbjZBZW1umMjIwTJk+Um2jCMJNh0mmHSAYwOO2Q3cAAA0DhxANQ4UIDqODkiQwTGSYxMR6YxMTGfdrhmhBYdNZZJmeQyaxwk8MwTX7AgARg5jAcOHDa4Qor1BTGWUCRyYwMDCBTDhw4AFHFyARiUyLLdo6BcX00y1ZvI4ualw3zn3ZsP7T92fylQPR0wxTmm33Pdk14sXXa09bO93tmPW3f9XTOrmebFj7tWvF8yu7ncxqfTd/2cvqW93t6gILPdzc/2Tn/RfPeJzu6gMqAgk/2tj1dv/PFvslAjS/nLno2d/+LZY3PNja92Nf8cvUMrpcztrycsfnpjo5nvYuezdzybEYf0Digtud9nS+m737a2WtnaGRh97R129N1zU97Nz/tXy/GcZxHK6Lhwf9bVaGSy3/5XOA8a3USAKSCxyc=";
const tr={
 vi:{bundle:"Tải QR + Text Code",bundleCN:"Text Code thử nghiệm · Chưa xác thực",bundleGL:"Text Code từ QR · Chưa xác thực hạn",frame0:"Bạch quả",frame1:"Nguyệt Dạ",frame2:"Hồng Kim",frame3:"Lam Liên",frame4:"Miêu Kim",frame5:"Hải Lam",home:"Trang chủ",heading:"Chuyển đổi QR đội hình",intro:"Từ CN sang Global hoặc đọc lại QR Global.",input:"Nguồn đội hình",sample:"Thử mẫu K28",drop:"Thả ảnh chứa QR vào đây",drophelp:"Ảnh hướng dẫn hoặc ảnh QR · PNG, JPG, WebP",choose:"Chọn ảnh",paste:"Hoặc Ctrl + V để dán ảnh",remove:"Đổi ảnh",readfull:"Đọc toàn ảnh",readcrop:"Đọc vùng chọn",crophelp:"Nếu khó đọc, kéo chọn quanh mã QR rồi bấm Đọc vùng chọn.",manual:"Nhập dữ liệu QR dạng #TA#",decode:"Đọc và chuyển đổi",wait:"Chưa chọn ảnh. Bạn có thể thử mẫu K28.",from:"Nguồn",slots:"Số vị trí",out:"Đầu ra",textcode:"Text Code Global",pending:"Chờ QR",copy:"Sao chép",codewait:"Đọc QR để tính Text Code tương ứng.",reexport:"Tải QR Global đã xuất lại",how:"Cách dùng trong game",step1:"Tải ảnh QR thành phẩm.",step2:"Trong Onmyoji Global, mở Lineup Assistant → Lineup Code và quét ảnh.",step3:"Nếu Text Code thử nghiệm không dùng được, nhập QR rồi chia sẻ lại đội hình trong game để lấy mã mới.",preview:"Thiết kế QR chia sẻ",previewsub:"PNG độ phân giải cao · Viền QR 4 ô",design:"Mẫu khung",dark:"Hắc kim",cream:"Trắng kem",jade:"Ngọc kim",previewempty:"Bản mẫu · Chưa có QR của bạn",titlename:"Tên đội hình trên khung",credit:"Nguồn / ghi chú (tùy chọn)",download:"Tải ảnh QR có khung",processing:"Đang đọc và kiểm tra QR…",cnok:"Đã chuyển đổi cấu trúc CN → Global. Dữ liệu đội hình khác được giữ nguyên. Hãy quét thử trong game.",globalok:"Đã đọc QR dạng Global. Dữ liệu gốc giữ nguyên; chưa xác thực text code.",cncode:"Mã thử nghiệm",globalcode:"Chưa xác thực server",cninfo:"Mã MD5 tính từ QR sau chuyển đổi, chưa được game xác nhận và có thể báo quá hạn. Nếu không dùng được, nhập QR vào game rồi chia sẻ lại để lấy Text Code mới.",globalinfo:"Mã này là MD5 của QR Global, không phải mã do server cấp. Nếu báo quá hạn: nhập QR vào game, xuất/chia sẻ lại đội hình và sao chép mã mới trực tiếp từ game. Web không kiểm tra hoặc gia hạn mã.",ready:"Sẵn sàng xuất",scanned:"QR ảnh đã đọc lại: dữ liệu trùng khớp. Không xác nhận hạn text code.",scanWarn:"Không đọc lại được ảnh khung. Hãy thử chọn khung khác.",copied:"Đã sao chép mã text.",copyfail:"Không sao chép được tự động. Hãy bôi đen và copy mã.",tooBig:"Ảnh tối đa 20 MB, PNG, JPG hoặc WebP.",noQR:"Không thấy QR #TA# đọc được. Hãy chọn vùng QR hoặc tải ảnh QR rõ hơn.",noCrop:"Kéo chọn vùng QR trước.",decoded:"Đã đọc mã",uploadError:"Không mở được ảnh.",themeTitle:"K28 – Farm nhanh",emptyCode:"|TA|...",sourceCN:"CN (5)",sourceGL:"Global (4)"},
 en:{bundle:"Download QR + Text Code",bundleCN:"Experimental text code · Not verified",bundleGL:"QR-derived text code · Validity unknown",frame0:"Golden Ginkgo",frame1:"Moonlit Shrine",frame2:"Crimson Gold",frame3:"Moonlit Lotus",frame4:"Golden Cat",frame5:"Azure Waves",home:"Home",heading:"Convert lineup QR",intro:"Convert CN to Global or read an existing Global QR.",input:"Lineup source",sample:"Try K28 sample",drop:"Drop an image containing a QR",drophelp:"Guide or QR image · PNG, JPG, WebP",choose:"Choose image",paste:"Or paste an image with Ctrl + V",remove:"Change image",readfull:"Read full image",readcrop:"Read selection",crophelp:"If the QR is hard to read, select its area and read the selection.",manual:"Enter raw #TA# QR data",decode:"Read & convert",wait:"No image selected. Try the K28 example.",from:"Source",slots:"Slots",out:"Output",textcode:"Global Text Code",pending:"Waiting for QR",copy:"Copy",codewait:"Read a QR to calculate its matching text code.",reexport:"Upload re-exported Global QR",how:"How to use in game",step1:"Download the framed QR.",step2:"In Onmyoji Global, open Lineup Assistant → Lineup Code and scan.",step3:"If the experimental text code fails, import the QR and share the lineup again in game to obtain a fresh code.",preview:"QR sharing design",previewsub:"High-resolution PNG · 4-module quiet zone",design:"Frame preview",dark:"Obsidian",cream:"Ivory",jade:"Jade",previewempty:"Example · Your QR not loaded",titlename:"Lineup title on card",credit:"Source / note (optional)",download:"Download framed QR",processing:"Reading and verifying QR…",cnok:"Converted CN → Global layout. Other lineup data is unchanged. Test it in game.",globalok:"Read a Global-format QR. Payload unchanged; text-code validity unknown.",cncode:"Experimental code",globalcode:"Server status unknown",cninfo:"MD5 derived from the converted Global QR. The game has not verified it and may report it as expired. If rejected, import the QR in Global and share the lineup again for a fresh code.",globalinfo:"This is the MD5 derived from the Global QR, not a server-issued code. If expired, import the QR in game, share/export the lineup again, and copy the fresh code in game. The website cannot verify or renew it.",ready:"Ready to export",scanned:"QR image decoded and payload matches; text-code validity is not verified.",scanWarn:"Could not verify the framed image. Try another frame.",copied:"Text code copied.",copyfail:"Automatic copy failed. Select the code and copy manually.",tooBig:"Use a PNG, JPG or WebP image up to 20 MB.",noQR:"No readable #TA# QR found. Select the QR region or upload a clearer image.",noCrop:"Select the QR region first.",decoded:"QR decoded",uploadError:"Could not open image.",themeTitle:"K28 – Fast farming",emptyCode:"|TA|...",sourceCN:"CN (5)",sourceGL:"Global (4)"}
};
let lang="vi",theme="ginkgo",current=null,mat=null,sourceImage=null,selection=null,drag=null,attempt=0,toastTimer=0;
const text=k=>tr[lang][k]||k;
function notify(s){const a=$("#toast");a.textContent=s;a.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>a.hidden=true,3300)}
function message(k,type="",literal=false){const a=$("#status");a.className="notice"+(type?" "+type:"");a.textContent=literal?k:text(k)}
function refresh(){
 D.documentElement.lang=lang;D.querySelectorAll("[data-i]").forEach(el=>el.textContent=text(el.dataset.i));$("#vi").classList.toggle("selected",lang==="vi");$("#en").classList.toggle("selected",lang==="en");
 for(const l of ["vi","en"])$("#"+l).setAttribute("aria-pressed",String(lang===l));
 $("#title").placeholder=lang==="vi"?"Tên đội hình":"Lineup name";$("#credit").placeholder=lang==="vi"?"Ví dụ: nguồn blogger":"e.g. original author";
 
 if(current){showResult(current,false)}else{message("wait");$("#codeInfo").textContent=text("codewait");$("#previewTag").textContent=text("design");render(false)}
}
function render(check=true){
 const m=mat||LutusCore.matrix(LutusCore.convert(sample).output);let title=current?$("#title").value:"";
 LutusCard.drawCard($("#card"),m,{theme,title,credit:current?$("#credit").value:"",lang});
 if(current&&check){const c=$("#card"),g=c.getContext("2d",{willReadFrequently:true});let ok=false;try{ok=LutusCore.decodePixels(g.getImageData(0,0,c.width,c.height))===current.output}catch{}$("#scanCheck").textContent=text(ok?"scanned":"scanWarn");$("#scanCheck").style.color=ok?"#a0d1ad":"#d0b67d";$("#download").disabled=!ok;$("#bundleDownload").disabled=!ok;return ok}
 else $("#scanCheck").textContent="";
}
function clearResult(){current=null;mat=null;$("#code").value="";$("#copy").disabled=true;$("#download").disabled=true;$("#bundleDownload").disabled=true;$("#meta").hidden=true;$("#reexport").hidden=true;$("#codeTag").className="tag neutral";$("#codeTag").textContent=text("pending");$("#codeInfo").textContent=text("codewait");$("#noResult").hidden=false;$("#previewTag").textContent=text("design");$("#title").value="";$("#credit").value="";render(false)}
function showResult(r,resetTitle=true){
 current=r;if(resetTitle){mat=LutusCore.matrix(r.output);$("#title").value="";$("#credit").value=""}
 $("#meta").hidden=false;$("#from").textContent=text(r.kind==="cn"?"sourceCN":"sourceGL");$("#slots").textContent=r.count;$("#noResult").hidden=true;$("#previewTag").textContent=text("ready");$("#previewTag").className="tag green";message(r.kind==="cn"?"cnok":"globalok",r.kind==="cn"?"warn":"ok");
 $("#code").value=r.code||"";$("#copy").disabled=!r.code;$("#code").placeholder=r.code?"|TA|...":text("emptyCode");$("#codeTag").className="tag "+"amber";$("#codeTag").textContent=text(r.kind==="cn"?"cncode":"globalcode");$("#codeInfo").textContent=text(r.kind==="cn"?"cninfo":"globalinfo");$("#reexport").hidden=false;$("#download").disabled=false;render();
}
function convert(payload){try{const r=LutusCore.convert(payload);showResult(r);return r}catch(e){clearResult();message(lang==="en"?(e.en||e.message):e.message,"bad",true);return null}}
function busy(on){for(const id of ["choose","example","readFull","readCrop","convertText","remove","reexport"])$("#"+id).disabled=on}
const nextFrame=()=>new Promise(r=>setTimeout(r,0));
function regionCanvas(im,b,scale){
 let x=Math.max(0,Math.floor(b.x)),y=Math.max(0,Math.floor(b.y)),w=Math.min(im.naturalWidth-x,Math.ceil(b.w)),h=Math.min(im.naturalHeight-y,Math.ceil(b.h));if(w<8||h<8)return null;
 const s=Math.min(scale,Math.sqrt(8_000_000/(w*h)),2600/Math.max(w,h));const c=D.createElement("canvas");c.width=Math.max(1,Math.round(w*s));c.height=Math.max(1,Math.round(h*s));
 const g=c.getContext("2d",{willReadFrequently:true});g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);g.drawImage(im,x,y,w,h,0,0,c.width,c.height);return g.getImageData(0,0,c.width,c.height);
}
async function scan(im,box,serial){
 const w=im.naturalWidth,h=im.naturalHeight;
 const regions=box?[box]:[{x:0,y:0,w,h},{x:w*.5,y:h*.5,w:w*.5,h:h*.5},{x:w*.3,y:h*.48,w:w*.7,h:h*.52},{x:0,y:h*.5,w:w*.5,h:h*.5},{x:0,y:0,w:w*.55,h:h*.65},{x:w*.45,y:0,w:w*.55,h:h*.65}];
 for(const b of regions)for(const scale of (box?[1,2,3,4]:[1,2,3])){
  if(serial!==attempt)return null;await nextFrame();const data=regionCanvas(im,b,scale);if(!data)continue;let r;try{r=LutusCore.decodePixels(data)}catch{}if(r&&r.startsWith("#TA#"))return r;
 }
 return null;
}
function drawSource(){
 if(!sourceImage)return;const c=$("#sourceCanvas"),g=c.getContext("2d");g.clearRect(0,0,c.width,c.height);g.drawImage(sourceImage,0,0,c.width,c.height);if(selection){g.fillStyle="#e2c15b40";g.fillRect(selection.x,selection.y,selection.w,selection.h);g.strokeStyle="#f5d471";g.lineWidth=3;g.strokeRect(selection.x,selection.y,selection.w,selection.h)}
}
function point(e){const c=$("#sourceCanvas"),r=c.getBoundingClientRect();return {x:Math.max(0,Math.min(c.width,(e.clientX-r.left)*c.width/r.width)),y:Math.max(0,Math.min(c.height,(e.clientY-r.top)*c.height/r.height))}}
$("#sourceCanvas").onpointerdown=e=>{drag=point(e);selection=null;e.target.setPointerCapture(e.pointerId)};
$("#sourceCanvas").onpointermove=e=>{if(!drag)return;const t=point(e);selection={x:Math.min(t.x,drag.x),y:Math.min(t.y,drag.y),w:Math.abs(t.x-drag.x),h:Math.abs(t.y-drag.y)};drawSource()};
$("#sourceCanvas").onpointerup=()=>drag=null;$("#sourceCanvas").onpointercancel=()=>drag=null;
async function readImage(crop=false){
 if(!sourceImage)return;
 let b=null;if(crop){if(!selection||selection.w<5||selection.h<5){message("noCrop","warn");return}const c=$("#sourceCanvas"),sx=sourceImage.naturalWidth/c.width,sy=sourceImage.naturalHeight/c.height;b={x:selection.x*sx,y:selection.y*sy,w:selection.w*sx,h:selection.h*sy}}
 const serial=++attempt;clearResult();message("processing");busy(true);try{const raw=await scan(sourceImage,b,serial);if(serial!==attempt)return;if(!raw){message("noQR","bad");return}$("#payload").value=raw;convert(raw)}catch(e){message(lang==="en"?(e.en||e.message):e.message,"bad",true)}finally{if(serial===attempt)busy(false)}
}
async function file(f){
 if(!f)return;if(f.size>20*1024*1024||(!/^image\/(png|jpeg|webp)$/i.test(f.type)&&!/\.(png|jpe?g|webp)$/i.test(f.name||""))){message("tooBig","bad");return}
 const serial=++attempt;clearResult();busy(true);message("processing");let u=URL.createObjectURL(f);
 try{const img=await new Promise((resolve,reject)=>{let i=new Image();i.onload=()=>resolve(i);i.onerror=reject;i.src=u});if(serial!==attempt)return;if(img.naturalWidth*img.naturalHeight>45_000_000)throw Error(text("tooBig"));sourceImage=img;selection=null;const c=$("#sourceCanvas"),s=Math.min(1,1000/img.naturalWidth,800/img.naturalHeight);c.width=Math.round(img.naturalWidth*s);c.height=Math.round(img.naturalHeight*s);$("#sourceBox").hidden=false;$("#drop").hidden=true;$("#fileName").textContent=f.name||"QR image";drawSource();await readImage(false)}catch(e){if(serial===attempt){message(e?.message||text("uploadError"),"bad",true);busy(false)}}finally{URL.revokeObjectURL(u)}
}
function select(){if(!$("#choose").disabled)$("#file").click()}
$("#choose").onclick=e=>{e.stopPropagation();select()};$("#drop").onclick=e=>{if(e.target!==$("#file"))select()};$("#file").onclick=e=>e.stopPropagation();$("#drop").onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();select()}};$("#file").onchange=()=>{file($("#file").files[0]);$("#file").value=""};$("#remove").onclick=select;$("#reexport").onclick=()=>{select()};
$("#drop").ondragover=e=>{e.preventDefault();$("#drop").classList.add("over")};$("#drop").ondragleave=()=>$("#drop").classList.remove("over");$("#drop").ondrop=e=>{e.preventDefault();$("#drop").classList.remove("over");file(e.dataTransfer.files[0])};D.addEventListener("paste",e=>{const f=[...(e.clipboardData?.files||[])].find(f=>f.type.startsWith("image/"));if(f){e.preventDefault();file(f)}});
$("#readFull").onclick=()=>readImage();$("#readCrop").onclick=()=>readImage(true);$("#convertText").onclick=()=>{++attempt;busy(false);convert($("#payload").value)};
$("#example").onclick=()=>{++attempt;sourceImage=null;$("#sourceBox").hidden=true;$("#drop").hidden=false;$("#payload").value=sample;convert(sample)};
$("#vi").onclick=()=>{lang="vi";refresh()};$("#en").onclick=()=>{lang="en";refresh()};D.querySelectorAll("[data-theme]").forEach(b=>b.onclick=()=>{theme=b.dataset.theme;D.querySelectorAll("[data-theme]").forEach(x=>{x.classList.toggle("active",x===b);x.setAttribute("aria-pressed",String(x===b))});render()});
let rTimer=0;for(const id of ["title","credit"])$("#"+id).oninput=()=>{clearTimeout(rTimer);rTimer=setTimeout(()=>render(),160)};
$("#copy").onclick=async()=>{if(!current?.code)return;const code=current.code;try{await navigator.clipboard.writeText(code);notify(text("copied"))}catch{const field=$("#code");field.focus();field.select();try{if(D.execCommand("copy"))notify(text("copied"));else notify(text("copyfail"))}catch{notify(text("copyfail"))}}};
function download(c,name){c.toBlob(blob=>{if(!blob)return;const u=URL.createObjectURL(blob),a=D.createElement("a");a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1200)},"image/png")}
$("#download").onclick=()=>{if(!current||!render())return;download($("#card"),"LUTUS-Global-"+theme+".png")};
function drawBundle(){
 const qr=$("#card"), c=D.createElement("canvas");c.width=qr.width;c.height=qr.height+190;
 const g=c.getContext("2d");g.fillStyle="#161813";g.fillRect(0,0,c.width,c.height);g.drawImage(qr,0,0);
 g.fillStyle="#8d7440";g.fillRect(60,qr.height+12,c.width-120,2);
 g.textAlign="center";g.textBaseline="middle";g.fillStyle="#f2d795";g.font='600 33px "DejaVu Sans", Arial, sans-serif';g.fillText(text(current.kind==="cn"?"bundleCN":"bundleGL"),c.width/2,qr.height+53);
 g.fillStyle="#f6f0df";g.font='46px "DejaVu Sans Mono", Consolas, monospace';g.fillText(current.code,c.width/2,qr.height+115,c.width-90);
 return c;
}
$("#bundleDownload").onclick=()=>{if(!current?.code||!render())return;const c=drawBundle();const g=c.getContext("2d");if(LutusCore.decodePixels(g.getImageData(0,0,c.width,c.height))!==current.output){notify(text("scanWarn"));return}download(c,"LUTUS-Global-"+theme+"-TextCode.png")};
clearResult();refresh();document.documentElement.dataset.appReady="true";
LutusCard.ready().then(()=>{
 const example=LutusCore.matrix(LutusCore.convert(sample).output);
 D.querySelectorAll("[data-theme]").forEach(b=>{
  const temp=D.createElement("canvas");LutusCard.drawCard(temp,example,{theme:b.dataset.theme});
  const thumb=b.querySelector("canvas");thumb.getContext("2d").drawImage(temp,0,0,160,160);
 });
 render();
}).catch(()=>message(lang==="vi"?"Không tải được khung ảnh.":"Could not load frame artwork.","bad",true));
