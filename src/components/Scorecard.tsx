"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { trackShare } from "@/lib/analytics";
import styles from "./quiz.module.css";

type Card = {title:string; score:number; path:string; answers:boolean[]};

async function buildCard(title:string, marks:string) {
  const image = new Image();
  image.src = "/brand/logo-on-dark.png";
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width=1080;
  canvas.height=1080;
  const ctx=canvas.getContext("2d");
  if(!ctx) throw Error("Canvas unavailable");
  const gradient=ctx.createLinearGradient(0,0,1080,1080);
  gradient.addColorStop(0,"#06112c");
  gradient.addColorStop(1,"#0c3986");
  ctx.fillStyle=gradient;
  ctx.fillRect(0,0,1080,1080);
  ctx.drawImage(image,78,78,350,60);
  const draw=(value:string,size:number,x:number,y:number,colour="#fff",weight=700)=>{
    ctx.font=weight+" "+size+"px system-ui, sans-serif";
    ctx.fillStyle=colour;
    ctx.fillText(value,x,y,924);
  };
  draw("THE SCOTLAND QUIZ",36,78,265,"#a7ccff");
  draw(title,74,74,366);
  const score=marks.split("1").length-1;
  draw(score+" / "+marks.length,225,66,620,"#ffdf70",800);
  [...marks].forEach((mark,i)=>{
    const x=80+i*100;
    ctx.beginPath();
    ctx.arc(x+36,718,36,0,2*Math.PI);
    ctx.fillStyle=mark==="1"?"#6deabe":"#445b82";ctx.fill();
    ctx.strokeStyle=mark==="1"?"#081c40":"#fff";
    ctx.lineWidth=7;ctx.lineCap="round";ctx.lineJoin="round";ctx.beginPath();
    if(mark==="1"){ctx.moveTo(x+20,718);ctx.lineTo(x+31,729);ctx.lineTo(x+53,707);}
    else {ctx.moveTo(x+25,707);ctx.lineTo(x+47,729);ctx.moveTo(x+25,729);ctx.lineTo(x+47,707);}
    ctx.stroke();
  });
  draw(score===marks.length?"Can you match it?":"Can you beat it?",64,78,899);
  draw("scotlandcounted.org.uk/quiz",44,78,982,"#c4dcff",550);
  const blob=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(value=>value?resolve(value):reject(Error("Image unavailable")),"image/png"));
  return new File([blob],"scotland-counted-quiz.png",{type:"image/png"});
}

export default function Scorecard({title,path,answers,score}:Card) {
  const [file,setFile]=useState<File>();
  const [message,setMessage]=useState("");
  const [native,setNative]=useState(false);
  const marks=answers.map(ok=>ok?"1":"0").join("");
  useEffect(()=>{
    let open=true;
    buildCard(title,marks).then(result=>{
      if(!open)return;
      setFile(result);
      setNative(!!navigator.canShare?.({files:[result]}));
    }).catch(()=>{if(open)setMessage("Share the quiz link below. The image couldn’t load.");});
    return ()=>{open=false;};
  },[title,marks]);
  function save(){
    if(!file)return;
    const link=document.createElement("a");
    link.href=URL.createObjectURL(file);
    link.download=file.name;
    document.body.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(link.href),60000);
    trackShare("download_image",{contentType:"quiz",pagePath:path});
    setMessage("Scorecard saved as a PNG.");
  }
  async function share(){
    if(!file)return;
    try {
      await navigator.share({title,files:[file],text:"I got "+score+"/"+answers.length+". Try it at "+site.url+path});
      trackShare("native_share",{contentType:"quiz",pagePath:path});
    } catch(error){if((error as Error).name!=="AbortError")save();}
  }
  return <div className={styles.saveScore}>
    {file && <button type="button" onClick={native?share:save}>
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M12 15V3M7 8l5-5 5 5M5 12H3v9h18v-9h-2"/></svg>
      {native?"Share my scorecard":"Save my scorecard"}
    </button>}
    <span role="status">{message}</span>
  </div>;
}
