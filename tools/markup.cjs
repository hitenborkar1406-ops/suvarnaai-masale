// Emit readable English HTML and carry both translations with each text node.
function escape(value){
  return String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
}
function tr(en,hi,mr){
  if(!en||!hi||!mr)throw Error('Missing translation for '+en);
  return `<span data-hi="${escape(hi)}" data-mr="${escape(mr)}">${escape(en)}</span>`;
}
const link=(href,labels,cls='textLink')=>`<a href="${escape(href)}" class="${cls}">${tr(...labels)}</a>`;
const heading=(...labels)=>'<h2>'+tr(...labels)+'</h2>';
const para=(...labels)=>'<p>'+tr(...labels)+'</p>';
const field=(name,labels,attrs='',tag='input')=>`<label for="${name}">${tr(...labels)}<${tag} name="${name}" id="${name}" ${attrs}>${tag==='input'?'':'</'+tag+'>'}</label>`;
const select=(name,labels,choices)=>`<label for="${name}">${tr(...labels)}<select id="${name}" name="${name}">${choices.map(([key,en,hi,mr])=>`<option value="${escape(key)}" data-hi="${escape(hi)}" data-mr="${escape(mr)}">${escape(en)}</option>`).join('')}</select></label>`;
const icon=path=>`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
const chatIcon=icon('M21 11.5a9 9 0 0 1-13 8L3 21l1.5-5A9 9 0 1 1 21 11.5ZM8 7q1 7 8 9l1-2-3-1-1 1q-2-1-3-3l1-1-1-3Z');
module.exports={escape,tr,link,heading,para,field,select,icon,chatIcon};
