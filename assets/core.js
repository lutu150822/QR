(function(root){
  "use strict";
  const MAX=2_000_000;
  function fail(en,vi){const e=new Error(vi);e.en=en;throw e}
  function b64(bytes){let s="";for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(s)}
  function unpack(payload){
    payload=String(payload||"").trim();
    if(payload.startsWith("|TA|"))fail("Text codes are server references. Upload the QR image from the game instead.","Mã |TA| chỉ là khóa tra cứu. Hãy tải ảnh QR trong game thay thế.");
    if(!/^#TA#[A-Za-z0-9+/]+={0,2}$/.test(payload)||payload.length>15000)fail("This is not a supported Onmyoji lineup QR.","Đây không phải QR đội hình Onmyoji #TA# được hỗ trợ.");
    let input;try{input=Uint8Array.from(atob(payload.slice(4)),c=>c.charCodeAt(0))}catch{fail("Invalid Base64 payload.","Chuỗi Base64 không hợp lệ.")}
    let size=0,chunks=[],inflater=new root.pako.Inflate({windowBits:15,chunkSize:16384});
    inflater.onData=c=>{size+=c.length;if(size>MAX)fail("Compressed payload exceeds the safety limit.","Dữ liệu nén vượt giới hạn an toàn.");chunks.push(c)};
    try{inflater.push(input,true)}catch(e){if(e.en)throw e;fail("Invalid compressed payload.","Dữ liệu nén không hợp lệ.")}
    if(inflater.err||!inflater.ended||!size)fail("Invalid or incomplete compressed payload.","Dữ liệu nén không hợp lệ hoặc chưa đầy đủ.");
    const raw=new Uint8Array(size);let p=0;for(const c of chunks){raw.set(c,p);p+=c.length}
    let obj;try{obj=root.MessagePack.decode(raw,{maxArrayLength:3000,maxMapLength:1000,maxStrLength:200000,maxBinLength:200000,maxExtLength:1000})}catch{fail("Unsupported MessagePack data.","Không nhận diện cấu trúc MessagePack.")}
    if(!obj||typeof obj!=="object"||!Array.isArray(obj[2])||obj[2].length<1||obj[2].length>16||!obj[2].every(x=>Array.isArray(x)&&Number.isInteger(x[0])))fail("Unrecognized lineup schema.","Cấu trúc đội hình chưa được hỗ trợ.");
    return {payload,raw,obj,version:obj[1],title:typeof obj[4]==="string"?obj[4]:"",count:obj[2].length}
  }
  function versionOffset(raw){
    // Only edit the exact observed format: top-level map, first key numeric 1, version positive fixint 5.
    let i=0,b=raw[i++];
    if((b&0xf0)===0x80){}else if(b===0xde)i+=2;else if(b===0xdf)i+=4;else return -1;
    return raw[i]===1&&raw[i+1]===5?i+1:-1;
  }
  function convert(payload){
    const src=unpack(payload);
    if(src.version===4)return {...src,sourceVersion:4,output:src.payload,kind:"global",code:"|TA|"+root.md5(src.payload.slice(4)),changed:false};
    if(src.version!==5)fail("Unknown version. No data was changed.","Phiên bản chưa được hỗ trợ. Không thay đổi dữ liệu.");
    const off=versionOffset(src.raw);
    if(off<0)fail("Unrecognized CN layout. No data was changed.","Cấu trúc CN chưa nhận diện. Không tự thay đổi.");
    const raw=src.raw.slice();raw[off]=4;const output="#TA#"+b64(root.pako.deflate(raw));const check=unpack(output);
    if(check.version!==4||check.raw.length!==src.raw.length||!check.raw.every((x,i)=>i===off?x===4:x===src.raw[i]))fail("Conversion verification failed.","Kiểm tra dữ liệu chuyển đổi thất bại.");
    return {...src,sourceVersion:5,output,kind:"cn",code:"|TA|"+root.md5(output.slice(4)),changed:true};
  }
  function matrix(payload){
    const q=root.qrcode(0,"M");try{q.addData(payload,"Byte");q.make()}catch{fail("Payload too large for one QR.","Dữ liệu quá lớn cho một QR.")}
    const n=q.getModuleCount();return Array.from({length:n},(_,y)=>Array.from({length:n},(_,x)=>q.isDark(y,x)));
  }
  function decodePixels(imageData){
    const x=root.jsQR(imageData.data,imageData.width,imageData.height,{inversionAttempts:"attemptBoth"});
    return x?.data||null;
  }
  root.LutusCore={unpack,convert,matrix,decodePixels};
})(globalThis);
