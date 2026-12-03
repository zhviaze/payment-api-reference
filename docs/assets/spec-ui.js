'use strict';
const $=id=>document.getElementById(id);
const normalize=s=>String(s).normalize('NFKC').toLowerCase();
const params=new URLSearchParams(location.search);
const menu=document.querySelector('.menu-toggle');
menu?.addEventListener('click',()=>{const nav=document.querySelector('.top nav');nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(nav.classList.contains('open')));});
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{const pre=$(b.dataset.copy);try{await navigator.clipboard.writeText(pre.textContent);b.textContent='コピー済み';}catch{b.textContent='コードを選択してコピー';}}));
function apiFilter(){const q=normalize($('api-search').value),g=$('api-group').value;let n=0;document.querySelectorAll('[data-api-group]').forEach(card=>{card.hidden=!((g==='all'||g===card.dataset.apiGroup)&&normalize(card.dataset.search).includes(q));if(!card.hidden)n++;});$('api-count').textContent=n+' / 27 操作';$('api-empty').hidden=n>0;}
if($('api-search')){$('api-search').addEventListener('input',apiFilter);$('api-group').addEventListener('change',apiFilter);apiFilter();}
function groupFilter(select,attribute,count){const g=select.value;let n=0;document.querySelectorAll('['+attribute+']').forEach(el=>{el.hidden=g!=='all'&&el.getAttribute(attribute)!==g;if(!el.hidden)n++;});if(count)$(count).textContent=n+' 件のフロー';}
for(const [id,attr,count] of [['flow-group','data-flow-group','flow-count'],['matrix-group','data-matrix-group',null]]){if(!$(id))continue;if([...$(id).options].some(o=>o.value===params.get('group')))$(id).value=params.get('group');$(id).addEventListener('change',()=>groupFilter($(id),attr,count));groupFilter($(id),attr,count);}
$('category-search')?.addEventListener('input',()=>{const q=normalize($('category-search').value);document.querySelectorAll('.categories tbody tr').forEach(tr=>{tr.hidden=!normalize(tr.textContent).includes(q);});});
