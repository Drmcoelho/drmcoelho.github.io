const $=s=>document.querySelector(s),norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const layers={canonical:'Canônica',advanced:'Aprofundada',applied:'Aplicada'};
let items=[],filtered=[],page=0,current=0;const size=24;
function render(reset=true){
 if(reset)page=0;
 const sys=$('#system').value,layer=$('#layer').value,term=norm($('#search').value);
 filtered=items.filter(a=>(!sys||(sys==='transversal'?!a.systems.length:a.systems.includes(sys)))&&(!layer||a.layer===layer)&&norm([a.title,a.alt,...a.consumers].join(' ')).includes(term));
 const params=new URLSearchParams();if(sys)params.set('sistema',sys);if(layer)params.set('camada',layer);if(term)params.set('busca',$('#search').value);
 history.replaceState(null,'',location.pathname+(params.size?'?'+params:''));
 $('#count').textContent=filtered.length+' de '+items.length+' pranchas';$('#grid').replaceChildren();
 filtered.slice(page*size,(page+1)*size).forEach((a,i)=>{
 const b=document.createElement('button');b.className='card';const img=document.createElement('img');img.src=a.src;img.alt=a.alt||a.title;img.loading='lazy';
 const span=document.createElement('span');span.textContent=a.title;const small=document.createElement('small');small.textContent=a.id+' · '+(layers[a.layer]||a.layer);span.append(small);b.append(img,span);b.onclick=()=>openImage(page*size+i);$('#grid').append(b);
 });
 if(!filtered.length)$('#grid').textContent='Nenhuma prancha encontrada. Experimente outro termo ou sistema.';
 $('#page').textContent='Página '+(page+1)+' de '+Math.max(1,Math.ceil(filtered.length/size));$('#prev').disabled=page===0;$('#next').disabled=(page+1)*size>=filtered.length;
}
function openImage(index){current=index;const a=filtered[index];if(!a)return;$('#title').textContent=a.title;$('#full').src=a.src;$('#full').alt=a.alt||a.title;$('#caption').textContent=a.alt||'';$('#review').textContent=a.id+' · '+(layers[a.layer]||a.layer)+' · '+(Object.values(a.review).includes('pending')?'Revisões pendentes no catálogo de origem.':'Consulte o estado editorial nos metadados de origem.');$('#original').href=a.src;$('#source').href=a.source;$('#back').disabled=index===0;$('#forward').disabled=index===filtered.length-1;if(!$('dialog').open)$('dialog').showModal()}
$('#close').onclick=()=>$('dialog').close();$('#back').onclick=()=>openImage(current-1);$('#forward').onclick=()=>openImage(current+1);
$('dialog').addEventListener('keydown',e=>{if(e.key==='ArrowLeft'&&current>0)openImage(current-1);if(e.key==='ArrowRight'&&current<filtered.length-1)openImage(current+1)});
$('#prev').onclick=()=>{page--;render(false)};$('#next').onclick=()=>{page++;render(false)};
['#search','#system','#layer'].forEach(s=>$(s).addEventListener(s==='#search'?'input':'change',()=>render()));
fetch('atlas-data.json').then(r=>{if(!r.ok)throw Error();return r.json()}).then(d=>{items=d.items.sort((a,b)=>Number(a.id.split('-').pop())-Number(b.id.split('-').pop()));const p=new URLSearchParams(location.search);$('#system').value=p.get('sistema')||'';$('#layer').value=p.get('camada')||'';$('#search').value=p.get('busca')||'';render()}).catch(()=>{$('#count').textContent='Não foi possível carregar o acervo. Atualize a página para tentar novamente.'});
