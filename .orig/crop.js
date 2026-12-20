const sharp=require('sharp');const fs=require('fs');
// name: [leftFrac, topFrac, sizeFrac of width]  (square crop)
const B={anita:[0.12,0.0,0.76],arjun:[0.28,0.0,0.45],arun:[0.1,0.2,0.8],harpreet:[0,0.0,1],karan:[0.1,0.0,0.6],lakshmi:[0,0.1,1],meera:[0.1,0.0,0.8],neha:[0,0.12,1],rahul:[0.15,0.12,0.65],rajesh:[0.3,0.0,0.5],riya:[0,0.0,1],sheela:[0.2,0.2,0.6],suresh:[0,0.1,1],vikram:[0,0.12,1],vikramshah:[0.3,0.4,0.6]};
(async()=>{for(const [n,[l,t,s]] of Object.entries(B)){const b=fs.readFileSync('.orig/'+n+'.jpg');const m=await sharp(b).metadata();
let w=Math.round(m.width*s);let left=Math.round(m.width*l);let top=Math.round(m.height*t);
w=Math.min(w,m.width-left,m.height-top);
fs.writeFileSync('public/photos/people/'+n+'.jpg',await sharp(b).extract({left,top,width:w,height:w}).resize(480,480).jpeg({quality:84}).toBuffer());}})();
