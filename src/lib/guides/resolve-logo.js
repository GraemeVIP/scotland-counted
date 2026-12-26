import {get} from 'node:https';
import {lookup} from 'node:dns/promises';
import {BlockList,isIP} from 'node:net';
import logoSource from './logo-source.js';

const excluded = new BlockList();
for (const [address,bits] of [['0.0.0.0',8],['10.0.0.0',8],['100.64.0.0',10],['127.0.0.0',8],
  ['169.254.0.0',16],['172.16.0.0',12],['192.0.0.0',24],['192.0.2.0',24],['192.88.99.0',24],
  ['192.168.0.0',16],['198.18.0.0',15],['198.51.100.0',24],['203.0.113.0',24],['224.0.0.0',3]])
  excluded.addSubnet(address,bits);

/** @param {URL} url
 * @param {(hostname: string, options: {family: 4, all: true}) => Promise<Array<{address: string}>>} resolve
 */
export async function publicAddress(url,resolve=lookup) {
  if(url.protocol!=='https:' || url.port || url.username || url.password || !url.hostname.includes('.') ||
    isIP(url.hostname) || url.hostname.includes(':') || /\.(?:localhost|internal|local|lan|home|onion)\.?$/i.test(url.hostname))
    throw Error('Invalid public address');
  const addresses=await resolve(url.hostname,{family:4,all:true});
  if(!addresses.length || addresses.some(a=>isIP(a.address)!==4 || excluded.check(a.address)))throw Error('Private address');
  return addresses[0].address;
}

// Pin the checked address for each connection, including every redirect. No cookies or credentials.
async function request(url,signal,page=false,redirects=4,network='web'){
  if(network!=='web'){
    const permitted=page?(network==='facebook'?/(^|\.)facebook\.com$/:/(^|\.)instagram\.com$/):/(^|\.)(fbcdn\.net|cdninstagram\.com|instagram\.com|facebook\.com)$/;
    if(!permitted.test(url.hostname))throw Error('Unrelated destination');
  }
  const address=await publicAddress(url);
  signal.throwIfAborted();
  const r=await new Promise((yes,no)=>{
    get(url,{signal,agent:false,family:4,lookup:(_host,_opts,done)=>done(null,address,4),
      headers:{'User-Agent':'Scotland Counted logo lookup/1.0',Accept:page?'text/html':'image/png,image/jpeg,image/webp,image/svg+xml','Accept-Encoding':'identity'}},yes).once('error',no);
  });
  if([301,302,303,307,308].includes(r.statusCode)&&redirects&&r.headers.location){
    r.destroy();return request(new URL(r.headers.location,url),signal,page,redirects-1,network);
  }
  const type=r.headers['content-type']?.split(';')[0].trim().toLowerCase();
  if(r.statusCode!==200|| (page?!['text/html','application/xhtml+xml'].includes(type):!['image/png','image/jpeg','image/webp','image/svg+xml'].includes(type))){
    r.destroy();throw Error('No public preview');
  }
  const max=page?1000000:3000000,body=[];
  let size=0;
  for await(const chunk of r){
    size+=chunk.length;
    if(size>max){if(page)break;throw Error('Image too big')}
    body.push(chunk);
    if(page && chunk.includes('</body>'))break;
  }
  const data=Buffer.concat(body);
  return {url,type,data};
}
function decode(s){return s.replace(/&amp;|&#38;|&#x26;/gi,'&').replace(/&#x([a-f0-9]+);|&#(\d+);/gi,(_,x,d)=>String.fromCodePoint(Math.min(0x10ffff,parseInt(x||d,x?16:10))));}
function attrs(tag){
 const obj=Object.create(null);
 for(const m of tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g))obj[m[1].toLowerCase()]=decode(m[2]??m[3]??m[4]);
 return obj;
}
export function candidates(html,base,network){
 const found=new Map();
 const social=network!=='web';
 function add(raw,score){
  if(!raw || typeof raw!=='string'||raw.length>4096)return;
  try{
   const url=new URL(raw,base);
   if(url.protocol!=='https:'||url.username||url.password||url.port||/\.ico$|placeholder|default_avatar|anonymous_profile|\/t1\.30497-/i.test(url.pathname))return;
   if(social&&!/(^|\.)(?:fbcdn.net|cdninstagram.com|instagram.com|facebook.com)$/.test(url.hostname))return;
   found.set(url.href,Math.max(found.get(url.href)||0,score));
  }catch{}
 }
 if(!social){
  for(const m of html.matchAll(/<script\b[^>]{0,600}application\/ld\+json[^>]{0,300}>([^<]{1,60000})<\/script>/gi)){
   try{
    const data=JSON.parse(m[1]);
    for(const node of [].concat(data?.['@graph']||data)){
      const logo=node?.logo||node?.publisher?.logo;
      add(logo?.url||logo?.contentUrl||logo,95);
    }
   }catch{}
  }
 }
 for(const [tag] of html.matchAll(/<(?:img|link|meta)\b[^>]{1,12000}>/gi)){
  const a=attrs(tag);
  if(/^<meta/i.test(tag)){
    if(['og:image','og:image:secure_url','twitter:image'].includes(a.property||a.name))add(a.content,social?100:15);
  }else if(!social&&/^<link/i.test(tag)&&/\bicon\b/i.test(a.rel||''))add(a.href,/apple-touch|192|512/.test(tag)?78:35);
  else if(!social&&/^<img/i.test(tag)){
    const src=a['data-src']||a.src, hint=[a.alt,a.class,a.id,src].join(' ');
    if(/logo|wordmark|brand[\/-]|site[-_]mark/i.test(hint)&&!/partner|sponsor|footer|social-icon|trustpilot/i.test(hint))
      add(src,100-(/reverse|white|light-on-dark|mono/i.test(hint)?20:0));
  }
 }
 return [...found].sort((a,b)=>b[1]-a[1]).slice(0,4);
}
export async function resolveLogo(source,input,signal){
 const desired=logoSource(input,source);
 const page=await request(new URL(desired.url),signal,true,4,desired.source);
 if(desired.source!=='web'){
  const end=logoSource(page.url.href,desired.source);
  if(end.source!==desired.source||end.shared||(!desired.shared&&end.id.toLowerCase()!==desired.id.toLowerCase()))throw Error('Profile redirected');
 }
 const links=candidates(page.data.toString('utf8'),page.url,desired.source);
 for(const [src,score] of links){
  try{
   const image=await request(new URL(src),signal,false,3,desired.source);
   if(!image.data.length)continue;
   return {type:image.type,bytes:image.data.toString('base64'),kind:score<40?'preview':score<80?'icon':'logo'};
  }catch{signal.throwIfAborted()}
 }
 throw Error('No image found');
}
