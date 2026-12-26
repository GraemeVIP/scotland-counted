// Shared between the builder and the local preview. Only the public identifier leaves the form.
export default function logoSource(input, source) {
  const raw = input.trim();
  if (!raw || raw.length > 2048 || /[\s\\]/.test(raw)) throw Error('Paste a website or profile link, or enter a handle.');
  const link = /^(?:https?:\/\/|(?:[\w-]+\.)*(?:facebook\.com|fb\.com|instagram\.com|instagr\.am)(?:\/|$))/i.test(raw);
  const domain = /^(?:www\.|[^@]+\.(?:com|org|uk|net|scot|gov|edu|co|io)(?:[/?#]|$))/i.test(raw);
  if (!link && (raw.startsWith('@') || !raw.includes('.') || (source !== 'web' && !domain))) {
    if (source === 'web') throw Error('Choose Facebook or Instagram for a handle.');
    return social(source, raw.replace(/^@/, ''));
  }
  let url;
  try { url = new URL(/^https?:\/\//i.test(raw) ? raw : 'https://' + raw); } catch { throw Error('Check the website address.'); }
  if (url.username || url.password || url.port || !url.hostname.includes('.') || raw.includes('://') && !/^https?:\/\//i.test(raw))
    throw Error('Use a public website or profile link.');
  const host = url.hostname.toLowerCase().replace(/\.$/, '');
  const parts = url.pathname.split('/').filter(Boolean);
  if (/^(?:(?:www|m|mbasic|web)\.)?(?:facebook\.com|fb\.com)$/.test(host)) {
    if (parts.length===2 && parts[0]==='share' && /^[a-z0-9_-]{6,80}$/i.test(parts[1]))
      return {source:'facebook',id:parts[1],shared:true,url:'https://www.facebook.com/share/'+parts[1]+'/'};
    if (parts[0] === 'profile.php' && /^\d+$/.test(url.searchParams.get('id') || '')) return social('facebook',url.searchParams.get('id'));
    if (['pages','people'].includes(parts[0]) && /^\d+$/.test(parts.at(-1))) return social('facebook',parts.at(-1));
    if (parts.length !== 1 || /^(?:profile\.php|groups|reel|share|login|stories|watch|photo|events|marketplace|pages|posts)$/i.test(parts[0]))
      throw Error('Paste the link to the Facebook page itself.');
    return social('facebook',parts[0]);
  }
  if (/^(?:(?:www|m)\.)?(?:instagram\.com|instagr\.am)$/.test(host)) {
    if (parts[0] === '_u') parts.shift();
    if (parts.length!==1 || /^(?:p|reel|reels|stories|accounts|explore|direct|tv|share)$/i.test(parts[0])) throw Error('Paste the Instagram profile link, not a post.');
    return social('instagram',parts[0]);
  }
  if (!/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(host) || /\.(?:internal|local|lan|home|localhost|onion|invalid|test|example)$/.test(host)
      || /(?:^|\.)(?:facebook\.com|instagram\.com|fb\.com|instagr\.am)$/.test(host))
    throw Error('Use a public website or a direct profile link.');
  return {source:'web',id:host,url:'https://'+host+'/'};
  function social(network,id) {
    if (!['facebook','instagram'].includes(network) || !(network==='instagram'?/^[a-z0-9_][a-z0-9_.]{0,29}$/i:/^[a-z0-9][a-z0-9.]{0,74}$/i).test(id) || id.endsWith('.') || id.includes('..'))
      throw Error('Check the handle or paste the full profile link.');
    return {source:network,id,url:'https://www.'+network+'.com/'+id+'/'};
  }
}
