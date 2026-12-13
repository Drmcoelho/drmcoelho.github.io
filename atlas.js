const $=s=>document.querySelector(s),norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const layers={canonical:'Canônica',advanced:'Aprofundada',applied:'Aplicada',illustrated:'Prancha ilustrada'};
let modules=[],items=[],filtered=[],page=0,current=0;const size=24;
function render(reset=true){
 if(reset)page=0;
 const module=$('#module').value;
 const sys=$('#system').value,layer=$('#layer').value,term=norm($('#search').value);
 filtered=items.filter(a=>(!module||(a.modules||[]).includes(module))&&(!sys||(sys==='transversal'?!a.systems.length:a.systems.includes(sys)))&&(!layer||a.layer===layer)&&norm([a.id,a.title,a.alt,...a.consumers].join(' ')).includes(term));
 const params=new URLSearchParams();if(module)params.set('modulo',module);if(sys)params.set('sistema',sys);if(layer)params.set('camada',layer);if(term)params.set('busca',$('#search').value);
 history.replaceState(null,'',location.pathname+(params.size?'?'+params:''));
 $('#count').textContent=filtered.length+' de '+items.length+' pranchas';$('#grid').replaceChildren();
 filtered.slice(page*size,(page+1)*size).forEach((a,i)=>{
 const b=document.createElement('button');b.className='card';const img=document.createElement('img');img.src=a.src;img.alt=a.alt||a.title;img.loading='lazy';
 const span=document.createElement('span');span.textContent=a.title;const small=document.createElement('small');small.textContent=a.id+' · '+(layers[a.layer]||a.layer);span.append(small);b.append(img,span);b.onclick=()=>openImage(page*size+i);$('#grid').append(b);
 });
 if(module){const m=modules.find(m=>m.id===module);if(m){const a=document.createElement('a');a.href=m.url;a.textContent='Estudar este módulo ↗';$('#count').append(' · ',a)}}
 if(!filtered.length)$('#grid').textContent='Nenhuma prancha encontrada. Experimente outro termo ou sistema.';
 $('#page').textContent='Página '+(page+1)+' de '+Math.max(1,Math.ceil(filtered.length/size));$('#prev').disabled=page===0;$('#next').disabled=(page+1)*size>=filtered.length;
}
function openImage(index){current=index;const a=filtered[index];if(!a)return;$('#title').textContent=a.title;$('#full').src=a.src;$('#full').alt=a.alt||a.title;$('#caption').textContent=a.alt||'';$('#review').textContent=a.id+' · '+(layers[a.layer]||a.layer)+' · '+(Object.values(a.review).includes('pending')?'Revisões pendentes no catálogo de origem.':'Consulte o estado editorial nos metadados de origem.');$('#original').href=a.src;$('#source').href=a.source;$('#back').disabled=index===0;$('#forward').disabled=index===filtered.length-1;let links=$('#module-links');if(!links){links=document.createElement('p');links.id='module-links';$('dialog').append(links)}links.replaceChildren();(a.modules||[]).forEach(id=>{const m=modules.find(m=>m.id===id);if(m){const link=document.createElement('a');link.href=m.url;link.textContent=m.title+' ↗';link.style.display='block';links.append(link)}});if(!$('dialog').open)$('dialog').showModal()}
$('#close').onclick=()=>$('dialog').close();$('#back').onclick=()=>openImage(current-1);$('#forward').onclick=()=>openImage(current+1);
$('dialog').addEventListener('keydown',e=>{if(e.key==='ArrowLeft'&&current>0)openImage(current-1);if(e.key==='ArrowRight'&&current<filtered.length-1)openImage(current+1)});
$('#prev').onclick=()=>{page--;render(false)};$('#next').onclick=()=>{page++;render(false)};
['#search','#system','#layer','#module'].forEach(s=>$(s).addEventListener(s==='#search'?'input':'change',()=>render()));
fetch('atlas-data.json').then(r=>{if(!r.ok)throw Error();return r.json()}).then(d=>{modules=d.modules||[];modules.forEach(m=>{const o=document.createElement('option');o.value=m.id;o.textContent=m.repo+' · '+m.title;$('#module').append(o)});items=d.items.sort((a,b)=>(b.layer==='illustrated')-(a.layer==='illustrated')||Number(a.id.split('-').pop())-Number(b.id.split('-').pop()));const p=new URLSearchParams(location.search);$('#module').value=p.get('modulo')||'';$('#system').value=p.get('sistema')||'';$('#layer').value=p.get('camada')||'';$('#search').value=p.get('busca')||'';render()}).catch(()=>{$('#count').textContent='Não foi possível carregar o acervo. Atualize a página para tentar novamente.'});
