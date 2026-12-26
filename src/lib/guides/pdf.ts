import { PDFDocument, PDFHexString, StandardFonts, rgb } from "pdf-lib";
import qr from "qrcode-generator";
import type { Page } from "./layout.ts";

function colour(hex:string) {
  const [r,g,b]=hex.slice(1).match(/../g)!.map(x=>parseInt(x,16)/255);
  return rgb(r,g,b);
}
const width=595.2756,height=841.89;

export async function renderGuide(design:Page,logo:Uint8Array,decorate=true){
  const doc=await PDFDocument.create();
  doc.setTitle(design.name+" | "+design.title);
  doc.setAuthor("Scotland Counted");
  const page=doc.addPage([width,height]);
  const normal=await doc.embedFont(StandardFonts.Helvetica);
  const heavy=await doc.embedFont(StandardFonts.HelveticaBold);
  function link(url:string,x:number,y:number,w:number,h:number){
    page.node.addAnnot(doc.context.register(doc.context.obj({
      Type:"Annot",Subtype:"Link",Rect:[x,height-y-h,x+w,height-y],Border:[0,0,0],
      A:{Type:"Action",S:"URI",URI:PDFHexString.of(Array.from(new TextEncoder().encode(url),v=>v.toString(16).padStart(2,"0")).join(""))}
    })));
  }
  const mark=await doc.embedPng(logo);
  page.drawImage(mark,{x:30,y:height-52,width:140,height:24});
  for(const part of design.parts){
    if(part.kind==="path"){
      page.drawSvgPath(part.path,{x:0,y:height,color:colour(part.colour),opacity:part.opacity});
    }else if(part.kind==="box"){
      page.drawRectangle({x:part.x,y:height-part.y-part.h,width:part.w,height:part.h,color:colour(part.colour)});
    } else {
      const font=part.bold?heavy:normal;
      const size=Math.min(part.size,part.max/font.widthOfTextAtSize(part.text,1));
      if(size<10.99)throw Error(design.name+" "+design.key+" too wide ("+size.toFixed(1)+"): "+part.text);
      page.drawText(part.text,{x:part.x,y:height-part.y,size,font,color:colour(part.colour)});
      if(part.url)link(part.url,part.x,part.y-size,font.widthOfTextAtSize(part.text,size),size+4);
    }
  }
  if(decorate){
    if(design.key==="housing") page.drawText("Call your landlord",{font:heavy,size:19.5,x:48,y:height-160,color:rgb(1,1,1)});
    const code=qr(0,"M");
    code.addData(design.url);code.make();
    const n=code.getModuleCount(),step=84/(n+8),ink=colour("#101419");
    for(let row=0;row<n;row++){
      let x=0;
      while(x<n){
        if(!code.isDark(row,x)){x++;continue;}
        const start=x;
        do {x++;} while(x<n && code.isDark(row,x));
        page.drawRectangle({x:451.5+(start+4)*step,y:height-84.75-(row+5)*step,width:(x-start)*step,height:step+.02,color:ink});
      }
    }
    const w=heavy.widthOfTextAtSize(design.caption,11.25);
    page.drawText(design.caption,{x:493.5-w/2,y:height-182.5,font:heavy,size:11.25,color:ink});
    link(design.url,435,77,117,116);
  }
  return doc.save();
}
