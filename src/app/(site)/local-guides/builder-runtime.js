import { binDate, binColours } from "@/lib/binSchedule";
import qrcode from 'qrcode-generator';
import logoSource from '@/lib/guides/logo-source.js';
import guides from './guides.json';
import controls from './controls.json';

import { editions, layout, profile } from '@/lib/guides/layout';
import { binCouncil } from '@/lib/data/binCouncils';

const { types } = guides;
function safe(s){
 return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
}
function editionsFor(slug) {
 const area=profile(slug), council=binCouncil(slug);
 const content={},sources={};
 const links=[
  ['Bin guide',council.path],['Council contacts',area.contactUrl],['Schools',area.schoolUrl],
  ['Local advice',area.adviceUrl],['Housing',area.repairUrl],['Bank holidays','https://www.gov.uk/bank-holidays'],
 ];
 if(area.summerSource)links.push(['Summer dates',area.summerSource]);
 if(area.autumnSource)links.push(['Additional term dates',area.autumnSource]);
 for(const key of editions){
  const plan=layout(slug,key);
  const html='<header><a class="brand" href="/">Scotland Counted</a></header><div class="hero"><a class="qr"><img alt=""><span></span></a></div><div class="one"></div><div class="two"></div><div class="three"></div>' + (key==='housing'?'<div class="repairNumber"></div>':'');
  content[key]={url:plan.url,caption:plan.caption,pdf:'/local-guides/'+slug+'/'+key+'.pdf',html};
  sources[key]=links.map(([label,url])=>'<p><a href="'+safe(url)+'" target="_blank" rel="noreferrer">'+safe(label)+'</a></p>').join('');
 }
 return {content,sources};
}


// Keep the printable sheet's styles and private inputs separate from the site chrome.
export function mountBuilder(root, styles, onDownload, onHome, onRegionChange, slug="north-ayrshire") {
 const regional=slug!=="north-ayrshire";
 const {content,sources}=regional?editionsFor(slug):guides;
 const logoPath='/brand/logo-on-light.png';
 const logoImage=regional?loadedImage(logoPath):null;
 let localDates=[];
 const style=document.createElement('style');
 style.textContent=styles;
 root.innerHTML=controls;
 root.prepend(style);


const $=id=>root.getElementById(id);
const drafts={},kind={value:'home'},area={value:''},first=$('first'),second=$('second'),sheet=$('sheet');
const start=new URLSearchParams(location.search).get('for')||location.hash.slice(1);
if(Object.hasOwn(types,start))kind.value=start;

let active,edition,here;
const third=$('third');
let collection=null;
function collectionDates(key){
 if(!key.startsWith('home')||!collection||collection.arran!==key.endsWith('-arran'))return [];
 const order=collection.arran?['Blue','Grey']:binColours;
 return order.map(colour=>collection.days.find(d=>d.colour===colour)).map(day=>day?binDate(day.date):'');
}
function setDays(days){
 localDates=days;
 if(active==="home")update();
}
function setCollection(round){
 collection=round;
 if(round && active==='home')selectArea(round.arran);
 if(active==='home')update();
}
const tabs=[...root.querySelectorAll('[role=tab]')];
const editorTabs={};
const reader=$('reader');
const stepButtons=[...root.querySelectorAll('[data-step]')];
const stepPanes={1:$('step1'),2:$('editor'),3:$('step3'),4:$('downloads')};
let currentStep=1;
const stepCopy={
 1:['Pick your one page guide','Tap the sheet you want. Watch the preview update as you go.'],
 2:['Add your details','Type anything you want printed on the sheet, or skip ahead to write by hand later.'],
 3:['Add your logo and QR code','Optional. Add your logo or make the scan code open your own link, phone or email.'],
 4:['Save, print or share','Your sheet is ready. Pick how you want to keep or send it below.'],
};
function stepOrder(){
 return active==='home'?[1,2,4]:[1,2,3,4];
}
function goStep(step,scrollTop=true){
 const order=stepOrder();
 if(!order.includes(step))step=order[0];
 currentStep=step;
 const pos=order.indexOf(step);
 const total=order.length;
 const displayNum=pos+1;
 const isHome=active==='home';
 $('stepNav3').hidden=isHome;
 $('stepSep3').hidden=isHome;
 $('stepNumDownload').textContent=String(total);
 for(const [key,pane] of Object.entries(stepPanes)){
  pane.hidden=Number(key)!==step;
 }
 for(const btn of stepButtons){
  const num=Number(btn.dataset.step);
  const idx=order.indexOf(num);
  const isCurrent=num===step;
  const isDone=idx!==-1&&idx<pos;
  if(isCurrent)btn.setAttribute('aria-current','step');
  else btn.removeAttribute('aria-current');
  btn.dataset.done=isDone?'true':'false';
 }
 const activeBtn=stepButtons.find(b=>Number(b.dataset.step)===step);
 activeBtn?.scrollIntoView({block:'nearest',inline:'center',behavior:'auto'});
 const [title,desc]=stepCopy[step];
 $('stepCounter').textContent='Step '+displayNum+' of '+total;
 $('stepTitle').textContent=title;
 $('stepDesc').textContent=desc;
 $('skipSteps').hidden=step===4;
 $('stepBack').hidden=pos===0;
 const nextBtn=$('stepNext');
 if(pos<total-1){
  const nextStep=order[pos+1];
  const labels={2:'Next: Add your details →',3:'Next: Logo & QR →',4:'Next: Save or print →'};
  nextBtn.textContent=labels[nextStep];
  nextBtn.classList.add('primary');
 }else{
  nextBtn.textContent='Make another guide';
  nextBtn.classList.remove('primary');
 }
 if(step===4&&active!=='home'&&!codeNow){
  feedback('Go back to Step 3 to fix your QR code before downloading.',true);
 }
 if(scrollTop)$('tools').scrollTop=0;
}
for(const btn of stepButtons){
 btn.onclick=()=>goStep(Number(btn.dataset.step));
}
$('skipSteps').onclick=()=>goStep(4);
$('stepBack').onclick=()=>{
 const order=stepOrder(),pos=order.indexOf(currentStep);
 if(pos>0)goStep(order[pos-1]);
};
$('stepNext').onclick=()=>{
 const order=stepOrder(),pos=order.indexOf(currentStep);
 if(pos<order.length-1)goStep(order[pos+1]);
 else goStep(1);
};
if(regional){
 sheet.hidden=true;
 const enlarged=document.createElement('div');
 enlarged.id='localReadout'; reader.append(enlarged);
}
let panelKey='', frame=0, revision=0, cachedPage, cachedBackground;

function guideBackground(key){
 if(key!==cachedPage){
  cachedPage=key;
  cachedBackground=loadedImage(content[key].phone).catch(error=>{
   if(cachedPage===key)cachedPage=null;
   throw error;
  });
 }
 return cachedBackground;
}
function renderPreview(){
 const id=++revision;
 cancelAnimationFrame(frame);
 frame=requestAnimationFrame(async()=>{
  const host=$('paperPreview'), status=$('previewStatus');
  if(!host||!active||!drafts[edition])return;
  if(host.dataset.page!==edition){
   if (!regional && !host.childElementCount) {
    const poster=document.createElement('img');
    poster.alt='';poster.src=content[edition].phone;poster.decoding='async';
    host.append(poster);
   }
   host.dataset.page=edition;
   status.textContent='Preparing your preview…';
  }
  if(active!=='home'&&!codeNow){
   status.textContent='Check your QR details to update the preview.';
   return;
  }
  try{
   const canvas=await phoneImage(edition,drafts[edition],currentLogo(),codeNow);
   if(id!==revision)return;
   canvas.setAttribute('aria-hidden','true');
   host.replaceChildren(canvas);
   host.dataset.ready="true";
   if(regional){
    const copy=$('localReadout');
    const full=canvas.cloneNode();
    full.getContext('2d').drawImage(canvas,0,0);
    full.setAttribute('aria-hidden','true');
    copy.replaceChildren(full);
    const plan=layout(slug,edition,localDates);
    const words=document.createElement('div'); words.className='reading-text';
    for(const part of plan.parts){
      if(part.kind!=='text')continue;
      const row=document.createElement(part.url?'a':'span');
      if(part.url)row.href=part.url;
      row.textContent=part.text;words.append(row,' ');
    }
    for(const field of drafts[edition].slice(0,3))if(field)words.append(field,' ');
    copy.append(words);
    const action=document.createElement('a');
    action.textContent=codeNow?.label||here.caption;action.href=codeNow?.url||here.url;
    action.target='_blank';action.rel='noreferrer';copy.append(action);
   }
   status.textContent='';
  }catch(error){
   if(id!==revision)return;
   status.textContent=error.message||'Open the guide to see it in full.';
  }
 });
}
function selectTab(id){
 editorTabs[active]=id;
 for(const tab of tabs){
  const panel=tab.getAttribute('aria-controls');
  const selected=panel===id;
  tab.setAttribute('aria-selected',String(selected));
  tab.tabIndex=selected?0:-1;
  $(panel).hidden=!selected;
 }
 $('tools').scrollTop=0;
}
for(const tab of tabs){
 tab.onclick=()=>selectTab(tab.getAttribute('aria-controls'));
 tab.onkeydown=event=>{
  const offset={ArrowLeft:-1,ArrowRight:1}[event.key];
  if(!offset&&!['Home','End'].includes(event.key))return;
  event.preventDefault();
  const next=tabs[event.key==='Home'?0:event.key==='End'?tabs.length-1:(tabs.indexOf(tab)+offset+tabs.length)%tabs.length];
  next.click();
  next.focus();
 };
}
function setGuideControls(){
 const home=active==='home';
 $('tablist').hidden=home;
 for(const b of root.querySelectorAll('[data-area]'))b.setAttribute('aria-pressed',String(b.dataset.area===area.value));
 if(panelKey!==active){
  panelKey=active;
  if(!home)selectTab(editorTabs[active]||'branding');
 }
 goStep(currentStep,false);
}
function selectArea(arran){
 const value=arran?'-arran':'';
 if(!regional && area.value!==value){area.value=value;display()}
}
for(const b of root.querySelectorAll('[data-area]')){
 b.onclick=()=>{
  const arran=b.dataset.area==='-arran';
  if(area.value===b.dataset.area)return;
  collection=null;onRegionChange();selectArea(arran);
 };
}
const openReader=()=>{reader.showModal();reader.scrollTop=0};
$('enlarge').onclick=openReader;
$('enlargeBtn').onclick=openReader;
$('closeReader').onclick=()=>reader.close();
reader.onclick=e=>{if(e.target===reader)reader.close()};
function disposePreview(){
 revision++;cancelAnimationFrame(frame);
 if(reader.open)reader.close();
}

// Keep each audience's code separate. Mainland and Arran copies share the same organisation.
const qrDrafts={},colours={'Navy':'#082958','Teal':'#00534e','Plum':'#482368','Black':'#101419'};
const presets={charity:['Our website','a referral form'],work:['Book leave','your leave booking page'],family:['School website','your school or absence page'],housing:['Report a repair','your repairs page']};
const qrDefaults={web:['Web address','example.org/book','url'],tel:['Phone number','01234 567890','tel'],mail:['Email address','hello@example.org','email']};
let codeNow=null;
const target=$('target'),caption=$('caption');
function qrData(value,mode){
 const raw=value.trim();
 if(mode==='tel'){
  const number=raw.replace(/[ ().-]/g,'');
  if(!/^\+?\d{5,15}$/.test(number))throw Error('Enter a phone number with its area code.');
  return 'tel:'+number;
 }
 if(mode==='mail'){
  if(!/^[\w.+-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(raw))throw Error('Enter one email address.');
  return 'mailto:'+raw;
 }
 let u;
 try{u=new URL(/^[a-z][a-z0-9+.-]*:/i.test(raw)?raw:'https://'+raw)}catch{}
 if(!u||!['https:','http:'].includes(u.protocol)||u.username||u.password||
    !/^[\w-]+(?:\.[\w-]+)+$/.test(u.hostname)||/[\s\\]/.test(raw))
  throw Error('Enter a web address such as example.org/book.');
 if(u.href.length>180)throw Error('Use a shorter link so the printed code scans easily (180 characters or fewer).');
 return u.href;
}
function matrixFor(url){
 const code=qrcode(0,'M');code.addData(url);code.make();
 const n=code.getModuleCount(),runs=[];
 // Four clear modules around the symbol, including in image downloads.
 for(let row=0;row<n;row++){
  for(let col=0;col<n;){
   if(!code.isDark(row,col)){col++;continue}
   const start=col++;while(col<n&&code.isDark(row,col))col++;
   runs.push([start+4,row+4,col-start]);
  }
 }
 return {size:n+8,runs};
}
function svgCode(code){
 const {size,runs,colour}=code;
 return '<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 '+size+' '+size+'" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path fill="'+colour+'" d="'+runs.map(([x,y,w])=>'M'+x+' '+y+'h'+w+'v1h-'+w+'z').join('')+'"/></svg>';
}
function codeCanvas(code){
 const step=Math.ceil(1200/code.size),can=document.createElement('canvas');
 can.width=can.height=code.size*step;
 const g=can.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,can.width,can.height);
 g.fillStyle=code.colour;for(const [x,y,w] of code.runs)g.fillRect(x*step,y*step,w*step,step);
 return can;
}
function pdfSafe(s){
 return !/[^\u0020-\u007e\u00a0-\u00ff£€’‘“”–—]/.test(s);
}
function toggleExports(){
 renderPreview();
 const disabled=active!=='home'&&(loadingLogo||!codeNow);
 for(const id of ['save','print','share','picture'])$(id).disabled=disabled;
}
function loadCode(){

 codeNow=null;
 if(active==='home'){toggleExports();return}
 const d=qrDrafts[active]??={mode:'web',colour:colours.Navy};
 const [label,example,inputmode]=qrDefaults[d.mode];
 $('qrHelp').textContent='Swap the phone scan code to open '+presets[active][1]+', call your number or send an email. Leave blank to keep “'+here.caption+'”.';
 $('targetLabel').textContent=label;target.inputMode=inputmode;target.placeholder=example;
 target.value=d[d.mode]?.value||'';caption.value=d[d.mode]?.caption||'';
 caption.placeholder=d.mode==='web'?presets[active][0]:d.mode==='tel'?'Call us':'Email us';
 for(const b of $('qrTypes').children)b.setAttribute('aria-pressed',b.dataset.kind===d.mode);
 refreshCode();
}
function refreshCode(){
 const d=qrDrafts[active],custom=!!target.value.trim(),link=sheet.querySelector('.hero .qr');
 d[d.mode]={value:target.value,caption:caption.value};
 const label=custom?caption.value.trim()||caption.placeholder:here.caption;
 const colour=custom?d.colour:colours.Black;
 $('qrError').textContent='';$('qrCustom').hidden=!custom;$('resetCode').hidden=!target.value;
 $('qrImage').hidden=$('qrName').hidden=$('testQR').hidden=true;
 $('pngCode').disabled=$('svgCode').disabled=true;
 target.setAttribute('aria-invalid','false');caption.setAttribute('aria-invalid','false');
 for(const b of $('qrPalette').children)b.setAttribute('aria-pressed',b.dataset.ink===colour);
 codeNow=null;feedback();
 try{
  const url=custom?qrData(target.value,d.mode):here.url;
  if(!pdfSafe(label)||measureText(label,11.25)>106){
   caption.setAttribute('aria-invalid','true');throw Error('Use a shorter label without emoji.');
  }
  codeNow={url,label,colour,custom,...matrixFor(url)};
  const src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svgCode(codeNow));
  link.href=url;link.removeAttribute('aria-disabled');
  link.querySelector('img').src=src;link.querySelector('img').alt='';link.querySelector('span').textContent=label;
  if(custom){
   $('qrImage').src=src;$('qrName').textContent=label;
   $('testQR').href=url;$('testQR').textContent=url.replace(/^(mailto:|tel:)/,'');
   $('qrImage').hidden=$('qrName').hidden=$('testQR').hidden=false;
   $('pngCode').disabled=$('svgCode').disabled=false;
  }
 }catch(e){
  if(caption.getAttribute('aria-invalid')!=='true')target.setAttribute('aria-invalid','true');
  $('qrError').textContent=e.message||'Check the destination.';
  link.removeAttribute('href');link.setAttribute('aria-disabled','true');
  link.querySelector('img').removeAttribute('src');link.querySelector('img').alt='';
  link.querySelector('span').textContent='Check QR details';
 }
 toggleExports();
}
for(const [name,ink] of Object.entries(colours)){
 const b=document.createElement('button');b.type='button';b.dataset.ink=ink;b.title=name;
 b.setAttribute('aria-label',name);b.style.setProperty('--ink',ink);
 b.onclick=()=>{qrDrafts[active].colour=ink;refreshCode()};$('qrPalette').append(b);
}
for(const b of $('qrTypes').children)b.onclick=()=>{qrDrafts[active].mode=b.dataset.kind;loadCode();target.focus()};
target.oninput=caption.oninput=refreshCode;
$('resetCode').onclick=()=>{delete qrDrafts[active];loadCode();target.focus()};
$('pngCode').onclick=()=>downloadImage(codeCanvas(codeNow),fileBase()+'-qr.png');
$('svgCode').onclick=()=>saveBlob(new Blob([svgCode(codeNow)],{type:'image/svg+xml'}),fileBase()+'-qr.svg');
function measureText(value,size){
 const ctx=document.createElement('canvas').getContext('2d');ctx.font='bold '+size+'px Arial,sans-serif';return ctx.measureText(value).width;
}

// One logo for this session's organisation guides. Never include it on household copies.
let organisationLogo=null, loadingLogo=false;
function currentLogo(){
 return active==='home'||!organisationLogo ? null : organisationLogo[$('darkLogo').checked?'dark':'light'];
}
function showLogo(){
 const logo=currentLogo(),header=sheet.querySelector('header');

 $('logoTools').hidden=!logo;
 $('logoAction').textContent=logo?'Change logo':'Upload logo from your device';
 $('logoSample').hidden=!logo;
 if(logo)$('logoSample').src=logo;else $('logoSample').removeAttribute('src');
 logoSubmit.textContent=loadingLogo?'Looking…':'Find logo';
 logoSubmit.disabled=loadingLogo;
 header.querySelector('.partner')?.remove();
 header.classList.toggle('branded',!!logo);
 if(logo){
  const box=document.createElement('div'),image=new Image();
  box.className='partner';image.alt='Your organisation’s logo';image.src=logo;
  box.append(image);header.querySelector('.brand').after(box);
 }
 toggleExports();
 $('darkLogo').disabled=loadingLogo;
}
async function prepareLogo(file){
 if(file.size>10000000)throw new Error('Choose a logo under 10 MB.');
 if(!['image/png','image/jpeg','image/webp','image/svg+xml'].includes(file.type))throw new Error('Choose a PNG, JPG, WebP or SVG file.');
 const url=URL.createObjectURL(file),image=new Image();
 try{
  image.src=url;
  try{await image.decode()}catch{throw new Error('We couldn’t read this image. Try another logo.')}
  const w=image.naturalWidth,h=image.naturalHeight;
  if(!w||!h||w*h>40000000)throw new Error('Please choose a smaller image.');
  // Rasterise locally, preserving proportions and transparency. The PDF only receives pixels.
  const scale=Math.min(960/w,230/h,file.type==='image/svg+xml'?Infinity:1);
  const canvas=document.createElement('canvas');
  canvas.width=Math.max(1,Math.round(w*scale));canvas.height=Math.max(1,Math.round(h*scale));
  const ctx=canvas.getContext('2d');
  ctx.imageSmoothingQuality='high';ctx.drawImage(image,0,0,canvas.width,canvas.height);
  const pixels=ctx.getImageData(0,0,canvas.width,canvas.height).data;
  let visible=0,ink=0;
  for(let i=0;i<pixels.length;i+=4){
   if(pixels[i+3]<32)continue;
   visible++;
   if(Math.min(pixels[i],pixels[i+1],pixels[i+2])<210)ink++;
  }
  if(!visible)throw new Error('This logo is blank. Choose a different image.');
  const light=canvas.toDataURL('image/png');
  ctx.globalCompositeOperation='destination-over';ctx.fillStyle='#092850';
  ctx.fillRect(0,0,canvas.width,canvas.height);
  return {light,dark:canvas.toDataURL('image/png'),preferDark:ink<visible*.03&&visible<canvas.width*canvas.height*.95};
 }finally{URL.revokeObjectURL(url)}
}

const logoInput=$('logoAddress'), logoMessage=$('logoStatus'), logoSubmit=$('findLogo');

let logoMode='web', logoAttempt=0, lookupController;
const modes={web:'yourorganisation.org.uk',facebook:'@page or Facebook link',instagram:'@handle or Instagram link'};
function logoModeSet(mode){
 logoMode=mode;
 for(const btn of $('logoModes').children)btn.setAttribute('aria-pressed',String(btn.dataset.source===mode));
 logoInput.placeholder=modes[mode];
 $('logoPrivacy').textContent='We check the public page for a logo. Uploaded files and pasted pictures stay on your device.';
}
function showLogoMessage(text,warning=false){
 logoMessage.className=warning?'warn':'';
 logoMessage.textContent=text;
}
function cancelLookup(){
 logoAttempt++;
 lookupController?.abort();
 loadingLogo=false;showLogo();showLogoMessage('');
}
for(const btn of $('logoModes').children)btn.onclick=()=>{
 cancelLookup();
 logoModeSet(btn.dataset.source);logoInput.focus();logoInput.select();
};
function logoAddress(){
 const raw=logoInput.value.trim();
 if(!raw)throw Error('Paste a public link or choose Facebook or Instagram and enter your handle.');
 return logoSource(raw,logoMode);
}
async function importLogoImage(info,signal){
 const res=await fetch('/api/guide-logo',{method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({source:info.source,input:info.url}),signal,credentials:'omit'});
 if(!res.ok)throw Error('No public logo found. Try your website or paste the picture itself.');
 const {type,bytes,kind}=await res.json();
 return {image:new Blob([Uint8Array.from(atob(bytes),x=>x.charCodeAt(0))],{type}),kind};
}
async function insertLogo(file){
 if(active==='home')return;
 cancelLookup();feedback();
 const attempt=logoAttempt;
 const controller=lookupController=new AbortController();
 const timer=setTimeout(()=>controller.abort(),15000);
 try{
  const info=file?null:logoAddress();
  if(info)logoModeSet(info.source);
  loadingLogo=true;showLogo();
  showLogoMessage(file?'Preparing your logo…':'Looking for your public logo…');
  const {image,kind}=file?{image:file,kind:'logo'}:await importLogoImage(info,controller.signal);
  if(attempt!==logoAttempt)return;
  const prepared=await prepareLogo(image);
  if(attempt!==logoAttempt)return;
  organisationLogo=prepared;
  $('darkLogo').checked=prepared.preferDark;
  if(file)logoInput.value='';
  const source=info?(info.source==='web'?info.id:info.source==='facebook'?'Facebook':'Instagram'):'';
  showLogoMessage(info?'Added '+(kind==='icon'?'the site icon':kind==='preview'?'a preview image':'the logo')+' from '+source+'. Check it looks right.':'Logo added to all four organisation guides.');
 }catch(err){
  if(attempt!==logoAttempt)return;
  const message=err.name==='AbortError'?'That took too long. Try again or paste the picture.':err instanceof TypeError?'Couldn’t reach the logo service. Try again or paste the picture.':err.message;
  showLogoMessage(message+(organisationLogo?' Your previous logo is still in place.':''),true);
 }finally{
  clearTimeout(timer);
  if(attempt===logoAttempt){loadingLogo=false;showLogo()}
 }
}
$('logoSearch').onsubmit=e=>{e.preventDefault();insertLogo()};
logoInput.oninput=()=>{cancelLookup();feedback()};
logoInput.onpaste=e=>{
 if([...e.clipboardData.files].some(f=>f.type.startsWith('image/')))return;
 const pasted=e.clipboardData.getData('text/plain').trim();
 if(!pasted)return;
 e.preventDefault();
 logoInput.value=pasted;cancelLookup();
 // A pasted URL identifies the network. Bare handles need the user's network choice.
 if(logoMode==='web'&&(!pasted.includes('.')||pasted.startsWith('@'))){
  showLogoMessage('Choose Facebook or Instagram, then select Find logo.');
  return;
 }
 insertLogo();
};
root.querySelector('.wrap').addEventListener('paste',e=>{
 if(active==='home'||(e.target.matches('input,textarea,[contenteditable]')&&e.target!==logoInput))return;
 const image=Array.from(e.clipboardData.files).find(f=>f.type.startsWith('image/'));
 if(image){e.preventDefault();insertLogo(image)}
});
$('logoFile').onchange=e=>{
 const file=e.target.files[0];e.target.value='';if(file)insertLogo(file);
};
$('darkLogo').onchange=()=>{feedback();showLogo()};
$('removeLogo').onclick=()=>{
 cancelLookup();organisationLogo=null;logoInput.value='';$('darkLogo').checked=false;
 feedback();showLogo();logoInput.focus();
};
logoModeSet('web');

function feedback(msg='',warn=false){$('feedback').className=warn?'warn':'';$('feedback').textContent=msg}
function update(){
 const dates=collectionDates(edition);
 if(active==='home'){
  const day=dates.length?collection.days[0]:null;
  first.value=regional?(localDates[0]?binDate(localDates[0].date):''):(day?day.colour+' · '+binDate(day.date):'');
  sheet.querySelectorAll('.bins>div').forEach((line,i)=>{
   line.querySelector('time')?.remove();
   if(!dates[i])return;
   const stamp=document.createElement('time');stamp.textContent=dates[i];line.append(stamp);
  });
 }
 const vals=[first.value.trim(),second.value.trim(),third.value.trim(),...dates];drafts[edition]=vals;feedback();renderPreview();
 const extra=sheet.querySelector('.three');
 if(extra)extra.textContent=vals[2];
 const number=sheet.querySelector('.repairNumber');
 if(number){
  number.textContent=vals[2]||'Call your landlord';
  if(vals[2]){
   try{
    const a=document.createElement('a');a.href=qrData(vals[2],'tel');a.textContent=vals[2];number.replaceChildren(a);
   }catch{feedback('Enter a repairs phone number with its area code.',true)}
  }
 }
 sheet.querySelector('.one').textContent=vals[0];sheet.querySelector('.two').textContent=vals[1];
}
function display(){
 if(loadingLogo)cancelLookup();
 active=kind.value;edition=active+(active==='charity'?'':area.value);here=content[edition];const t=types[active];
 $('firstRow').hidden=active==='home';
 onHome(active==='home');
 if(active==='home'){
  if(collection)area.value=collection.arran?'-arran':'';
  edition=active+area.value;here=content[edition];
 }
 $('areaLabel').hidden=regional||active==='charity';sheet.className='paper '+edition;sheet.innerHTML=here.html;
 showLogo();
 if(!regional&&active==='home'&&matchMedia('(max-width:610px)').matches){
  const note=sheet.querySelector('.lead>div');
  note.innerHTML=note.innerHTML.replace('Scan for your street’s dates.','Tap below for your street’s dates.');
 }
 $('label1').textContent=t[2];$('label2').textContent=t[3];first.placeholder=t[4];second.placeholder=t[5];
 $('thirdRow').hidden=!t[6];$('label3').textContent=t[6]||'';third.placeholder=t[7]||'';
 third.inputMode=active==='housing'?'tel':'text';
 [first.value,second.value,third.value]=drafts[edition]||['','',''];loadCode();
 $('guideHeading').textContent=t[0];$('guideSummary').textContent=t[1];
 for(const b of root.querySelectorAll('[data-guide]'))b.setAttribute('aria-pressed',String(b.dataset.guide===active));
 setGuideControls();

 $('sources').innerHTML=sources[active];
 update()
}
[first,second,third].forEach(x=>x.addEventListener('input',update));
for(const button of root.querySelectorAll('[data-guide]')){
 button.onclick=()=>{
  if(kind.value===button.dataset.guide)return;
  kind.value=button.dataset.guide;
  const page=new URL(location.href);
  page.searchParams.set('for',kind.value);
  history.replaceState(history.state,'',page.pathname+page.search);
  display();
 };
}
function fileBase(){return slug+'-'+({home:'household-planner',charity:'community-advice',work:'staff-leave-2027',family:'school-breaks-2027',housing:'tenant-guide'}[active])+(edition.endsWith('-arran')?'-arran':'')}
function saveBlob(blob,name,guide=active,branded=!!currentLogo()){
 const a=document.createElement('a');
 a.download=name;a.href=URL.createObjectURL(blob);document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(a.href),60000);
 const format=name.endsWith('.pdf')?'pdf':name.endsWith('.ics')?'calendar':name.includes('-qr.')?'qr':'image';
 onDownload(format,guide,branded && (format==='pdf'||format==='image'));
}
// One layout in A4 points, measured from the top, for both download formats.
function decorations(key,values,logo,code,measure){
 const name=key.split('-')[0],items=[];
 const fields=values.map(x=>x.trim());
 if(logo&&name!=='home')items.push({kind:'logo',src:logo});
 if(code)items.push({kind:'qr',code});
 if(name==='housing'){
  const number=fields[2]||'Call your landlord';
  const url=fields[2]?qrData(number,'tel'):null;
  items.push({kind:'text',text:number,x:48,top:160,size:19.5,white:true,url});
 }
 // The A4 bin rows start at 231pt and repeat every 32.3pt.
 if(name==='home')fields.slice(3).forEach((text,i)=>{
  if(text)items.push({kind:'text',text,x:561-measure(text,11.5),top:231.5+32.3*i,size:11.5});
 });
 const columns=name==='home'||name==='work'?3:2;
 fields.slice(0,columns).forEach((text,i)=>{
  if(!text)return;
  const max=columns===3?157:246;
  if(!pdfSafe(text)||measure(text,11)>max)throw Error('Shorten “'+types[name][2+(i===2?4:i)]+'” or remove any emoji.');
  const size=Math.min(13,11*max/measure(text,11));
  const url=/^https?:\/\//i.test(text)?qrData(text,'web'):null;
  items.push({kind:'text',text,x:39.4+i*537/columns,top:776,size,url});
 });
 return items;
}
function selectedCode(key){
 if(key.startsWith('home'))return null;
 if(!codeNow)throw Error('Check your QR code before you save.');
 return codeNow;
}
function defaultCode(key){
 const item=content[key];return {url:item.url,label:item.caption,colour:'#101419',...matrixFor(item.url)};
}
async function makePdf(key,fields,logo,code){
 const item=content[key],hasChanges=code?.custom||key.startsWith('housing')&&fields[2];
 let bytes;
 if(regional){
  const plan=layout(slug,key,localDates);
  const {renderGuide}=await import('@/lib/guides/pdf');
  const mark=await fetch(logoPath);
  if(!mark.ok)throw Error('Could not load our logo.');
  bytes=await renderGuide(plan,new Uint8Array(await mark.arrayBuffer()),false);
 }else{
  const response=await fetch(hasChanges?item.base:item.pdf);
  if(!response.ok)throw Error('Could not load the guide. Please try again.');
  bytes=new Uint8Array(await response.arrayBuffer());
  if(!hasChanges&&!fields.some(Boolean)&&!logo)return bytes;
 }
 const {PDFDocument,PDFHexString,StandardFonts,rgb}=await import('pdf-lib');
 const doc=await PDFDocument.load(bytes),page=doc.getPages()[0],font=await doc.embedFont(StandardFonts.HelveticaBold);
 const H=page.getHeight(),measure=(v,n)=>font.widthOfTextAtSize(v,n);
 function annotate(url,x,top,w,h){
  const hex=Array.from(url,c=>c.charCodeAt(0).toString(16).padStart(2,'0')).join('');
  page.node.addAnnot(doc.context.register(doc.context.obj({Type:'Annot',Subtype:'Link',Rect:[x,H-top-h,x+w,H-top],Border:[0,0,0],A:{Type:'Action',S:'URI',URI:PDFHexString.of(hex)}})));
 }
 for(const d of decorations(key,fields,logo,(regional||hasChanges)?code||defaultCode(key):null,measure)){
  if(d.kind==='logo'){
   const image=await doc.embedPng(d.src),{width,height}=image.scaleToFit(145,34.5);
   page.drawLine({start:{x:175,y:H-55.5},end:{x:175,y:H-24},thickness:.75,color:rgb(.72,.79,.88)});
   page.drawImage(image,{x:189,y:H-39.75-height/2,width,height});
  }else if(d.kind==='qr'){
   const {size,runs,url,colour,label}=d.code;
   const step=84/size,ink=rgb(...colour.slice(1).match(/../g).map(c=>parseInt(c,16)/255));
   for(const [x,y,n] of runs)page.drawRectangle({x:451.5+x*step,y:H-84.75-(y+1)*step,width:n*step,height:step+.02,color:ink});
   const w=measure(label,11.25);
   if(w>109)throw Error('Please shorten the words below your code.');
   page.drawText(label,{font,size:11.25,x:493.5-w/2,y:H-182.5,color:ink});
   annotate(url,435,81,117,110);
  }else{
   page.drawText(d.text,{font,size:d.size,x:d.x,y:H-d.top,color:d.white?rgb(1,1,1):rgb(.035,.14,.31)});
   if(d.url)annotate(d.url,d.x,d.top-d.size,measure(d.text,d.size),d.size+4);
  }
 }
 return doc.save();
}
async function loadedImage(src){
 const img=new Image();img.src=src;await img.decode();return img;
}
function phoneLayer(g,d){
 if(d.kind==='qr'){
  const code=d.code,qr=codeCanvas(code);
  g.imageSmoothingEnabled=false;g.drawImage(qr,451.5,84.75,84,84);g.imageSmoothingEnabled=true;
  g.fillStyle=code.colour;g.font='bold 11.25px Arial,sans-serif';g.textAlign='center';g.fillText(code.label,493.5,182.5,108);g.textAlign='left';
 }else if(d.kind==='text'){
  g.fillStyle=d.white?'#fff':'#092850';g.font='bold '+d.size+'px Arial,sans-serif';g.fillText(d.text,d.x,d.top);
 }
}
async function phoneImage(key,fields,logo,code){
 const bg=regional ? await logoImage : await guideBackground(key);
 const canvas=document.createElement('canvas');canvas.width=regional?1488:bg.naturalWidth;canvas.height=regional?2105:bg.naturalHeight;
 const g=canvas.getContext('2d');
 if(!regional)g.drawImage(bg,0,0);
 g.scale(canvas.width/595.2756,canvas.height/841.89);
 if(regional){
   g.fillStyle='#fff';g.fillRect(0,0,596,843);g.drawImage(bg,30,28,140,24);
   for(const p of layout(slug,key,localDates).parts){
     g.fillStyle=p.colour;
     if(p.kind==='path'){g.save();g.globalAlpha=p.opacity;g.fill(new Path2D(p.path));g.restore()}
     else if(p.kind==='box')g.fillRect(p.x,p.y,p.w,p.h);
     else {g.font=(p.bold?'bold ':'')+p.size+'px Arial,sans-serif';g.fillText(p.text,p.x,p.y,p.max)}
   }
 }
 for(const d of decorations(key,fields,logo,code||defaultCode(key),measureText)){
  if(d.kind==='logo'){
   const img=await loadedImage(d.src),scale=Math.min(145/img.width,34.5/img.height);
   g.fillStyle='#b9cbe0';g.fillRect(175,24,.75,31.5);
   g.drawImage(img,189,39.75-img.height*scale/2,img.width*scale,img.height*scale);
  }else phoneLayer(g,d);
 }
 return canvas;
}
function downloadImage(canvas,name,guide=active,branded=!!currentLogo()){
 return new Promise((resolve,reject)=>canvas.toBlob(blob=>{
  if(!blob){reject(Error('Please try saving the image again.'));return}
  saveBlob(blob,name,guide,branded);resolve();
 },'image/png'));
}
$('picture').onclick=async()=>{
 const key=edition,name=fileBase(),fields=drafts[key],logo=currentLogo();
 try{
  const code=selectedCode(key),canvas=await phoneImage(key,fields,logo,code);
  if(key!==edition||fields!==drafts[key]||logo!==currentLogo()||code!==selectedCode(key))return;
  await downloadImage(canvas,name+'.png');feedback('Saved! Check your Photos or Downloads folder to share it on WhatsApp or Facebook.');
 }catch(e){feedback(e.message,true)}
};

async function exportPdf(action){
 const key=edition,guide=active,filename=fileBase()+'.pdf',vals=drafts[edition],logo=currentLogo();
 try{
 const code=selectedCode(key),bytes=await makePdf(key,vals,logo,code);
 if(key!==edition||logo!==currentLogo()||code!==selectedCode(key)||vals!==drafts[key])return;
 const file=new File([bytes],filename,{type:'application/pdf'});
 if(action==='print'){
  const a=document.createElement('a');a.href=URL.createObjectURL(file);a.target='_blank';a.rel='noopener';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),120000);
  onDownload('print',guide,!!logo);
  feedback('Opened in a new tab. Choose Print there to print your sheet.');return
 }
 if(action==='share'&&navigator.canShare?.({files:[file]})){
  await navigator.share({files:[file],title:types[guide][1]});
  onDownload('share',guide,!!logo);return
 }
 saveBlob(file,filename);feedback(action==='share'?'Saved as a PDF so you can attach it to an email or message.':'Saved! Check your Downloads folder for the printable PDF.');
 }catch(err){if(err.name!=='AbortError')feedback(err.message||'Could not save the guide. Please try again.',true)}
}
$('save').onclick=()=>exportPdf('save');$('print').onclick=()=>exportPdf('print');$('share').onclick=()=>exportPdf('share');
display();
return {selectArea,setCollection,setDays,destroy(){logoAttempt++;lookupController?.abort();disposePreview();root.replaceChildren()}};

}
