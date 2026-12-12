(()=>{
const $=s=>document.querySelector(s), R=(a,b)=>a+Math.random()*(b-a), P=a=>a[Math.floor(Math.random()*a.length)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const f=n=>{const a=Math.abs(n),s=n<0?"-":"";const t=(v,u)=>s+"R$ "+(v.toLocaleString("pt-BR",{maximumFractionDigits:2}))+" "+u;
 return a>=1e9?t(a/1e9,"bi"):a>=1e6?t(a/1e6,"mi"):a>=1e3?t(a/1e3,"mil"):s+"R$ "+Math.round(a).toLocaleString("pt-BR")};
const full=n=>"R$ "+Math.round(n).toLocaleString("pt-BR");
const KEY="stradale-life-v1";
const mkMod=()=>({stock:[],queue:[],sales:0,profit:0,volume:0,refused:0,builds:[],id:0});
let S=JSON.parse(localStorage.getItem(KEY)||"null")||{name:"",cash:500e3,pist:1500,ipva:5,super:1,hist:[500e3],tut:0,active:null,tab:"market",sub:"market",bonusAt:0,league:null,
 mods:{cars:mkMod(),realestate:mkMod(),builder:mkMod()},uid:crypto.randomUUID()};
const save=()=>{localStorage.setItem(KEY,JSON.stringify(S));};
const M=()=>MODULES[S.active], D=()=>S.mods[S.active];
const totalSales=()=>Object.values(S.mods).reduce((a,m)=>a+m.sales,0);
const level=()=>Math.min(20,1+Math.floor(Math.sqrt(totalSales())));
const assets=()=>Object.values(S.mods).reduce((a,m)=>a+m.stock.reduce((x,i)=>x+i.cost,0)+m.builds.reduce((x,b)=>x+b.cost,0),0);
const worth=()=>S.cash+assets();
const totalProfit=()=>Object.values(S.mods).reduce((a,m)=>a+m.profit,0);
const LEAGUES=[["Bronze",0],["Prata",1e6],["Ouro",1e7],["Platina",1e8],["Mestre",1e9],["Top Global",1e10]];
const league=w=>{let l=0;LEAGUES.forEach((x,i)=>{if(w>=x[1])l=i});return l};
let toastT;const toast=m=>{const t=$("#toast");t.textContent=m;t.className="on";clearTimeout(toastT);toastT=setTimeout(()=>t.className="",2200)};
const modal=h=>{$("#modal").innerHTML=h?`<div class="ov" data-act="closeM"><div class="sheet" onclick="event.stopPropagation()">${h}</div></div>`:""};

// ---------- clientes ----------
function newClient(){
 const m=M(),d=D(),rent=m.rent&&Math.random()<.35;
 const base=d.stock.length&&Math.random()<.8?P(d.stock.filter(i=>!(m.noTerr&&i.type==="Terreno")).length?d.stock.filter(i=>!(m.noTerr&&i.type==="Terreno")):d.stock):null;
 const type=base?base.type:P(m.types), ref=base?base.cost:P(m.catalog)[2];
 return {id:++d.id,name:P(FIRST)+" "+P(LAST),vip:Math.random()<.2,type:(rent||m.noTerr)&&type==="Terreno"?"Casa":type,min:ref*.7,max:ref*1.35,mult:R(.95,1.25),rent,bonus:Math.random()<.5?5:0};
}
const fill=()=>{const d=D();while(d.queue.length<6)d.queue.push(newClient())};
const matches=c=>D().stock.filter(i=>i.type===c.type&&i.cost>=c.min&&i.cost<=c.max&&!i.rented&&!(c.rent&&i.type==="Terreno"));
const portrait=n=>`<span class="av" style="background:hsl(${[...n].reduce((a,c)=>a+c.charCodeAt(0),0)%360} 45% 40%)">${esc(n[0])}</span>`;

// ---------- views ----------
function hub(){
 S.mods.builder=S.mods.builder||mkMod();const mods=Object.values(MODULES);
 return `<div class="hub"><div class="logo">◉ STRADALE<small>LIFE</small></div>
 <div class="hubcard"><span>Patrimônio total</span><b>${f(worth())}</b><em>Nível ${level()} · Liga ${LEAGUES[league(worth())][0]}</em></div>
 <h3>Escolha com o que trabalhar</h3>
 ${mods.map(m=>m.unlock&&worth()<m.unlock?`<button class="job lock"><i>${m.icon}</i><div><b>${m.title}</b><small>${m.sub}</small></div>🔒</button>`:`<button class="job" data-act="job" data-id="${m.id}"><i>${m.icon}</i><div><b>${m.title}</b><small>${m.sub}</small><em>${S.mods[m.id].sales} vendas · lucro ${f(S.mods[m.id].profit)}</em></div>›</button>`).join("")}
 <div class="row"><button class="ghost" data-act="tut">Repetir tutorial</button><button class="ghost" data-act="reset">Zerar jogo</button></div>
 <p class="muted">${cloud.state}</p></div>`;
}
const topbar=()=>`<div class="chips"><div><small>💵 Caixa</small><b>${f(S.cash)}</b></div><div><small>🔧 Pistões</small><b>${S.pist.toLocaleString("pt-BR")}</b></div></div>`;
const NAV=[["market","🏎️","Mercado"],["chat","💬","Chat"],["sales","💸","Vendas"],["pist","🔧","Pistões"],["store","🏬","Loja"],["club","◉","Club"]];
const nav=()=>`<nav>${NAV.map(n=>`<button class="${S.tab===n[0]?"on":""}" data-act="tab" data-id="${n[0]}"><i>${n[0]==="market"&&S.active==="realestate"?"🏠":n[1]}</i>${n[2]}</button>`).join("")}</nav>`;

function itemCard(i,buy){const m=M();return `<div class="item ${i.type}"><span class="tag">${esc(i.type)}</span>${i.rented?'<span class="tag rent">ALUGADO</span>':""}
 <div class="pic">${m.icon}</div><h4>${esc(i.name)}</h4>
 <div class="kv"><span>${buy?"Preço de compra":"Custo"}</span><b>${f(i.cost)}</b></div>
 ${buy?`<button class="dark" data-act="buy" data-id="${i.cid}">🛒 ${m.labels.buy}</button>`:""}</div>`}
function market(){
 const m=M(),d=D(),L=m.labels,subs=[["market","Mercado"],["stock","Estoque"]];if(m.builds)subs.push(["build","Construir"]);
 let body="";
 if(S.sub==="market"){
  const q=(S.q||"").toLowerCase(),t=S.ft||"",ord=S.ord||"asc";
  let list=m.catalog.map((c,i)=>({cid:i,name:c[0],type:c[1],cost:c[2]})).filter(i=>(!t||i.type===t)&&i.name.toLowerCase().includes(q)).sort((a,b)=>ord==="asc"?a.cost-b.cost:b.cost-a.cost);
  body=`<div class="filters"><input id="q" placeholder="Buscar ${m.labels.unit}" value="${esc(S.q||"")}"><select id="ft"><option value="">Todos os tipos</option>${m.types.map(x=>`<option ${t===x?"selected":""}>${x}</option>`).join("")}</select><select id="ord"><option value="asc" ${ord==="asc"?"selected":""}>Menor preço</option><option value="desc" ${ord==="desc"?"selected":""}>Maior preço</option></select></div>
  <p class="cnt">CATÁLOGO · ${list.length} modelos</p><div class="grid">${list.map(i=>itemCard(i,true)).join("")}</div>`;
 }else if(S.sub==="stock"){
  body=`<p class="cnt">${d.stock.length} ${m.labels.units} · Valor em estoque: <b>${f(d.stock.reduce((a,i)=>a+i.cost,0))}</b></p>
  ${d.stock.length?`<div class="grid">${d.stock.map(i=>itemCard(i,false)).join("")}</div>`:`<div class="empty">${L.stockEmpty}. Compre no Mercado.</div>`}`;
 }else{
  const terr=d.stock.filter(i=>i.type==="Terreno"&&!i.rented),lv=level();
  body=`<p class="cnt">CONSTRUTORA · nível ${lv} · terrenos livres: ${terr.length}</p>
  ${d.builds.map(b=>`<div class="build"><b>${esc(b.n)}</b><div class="bar"><i style="width:${100-b.left/b.t*100}%"></i></div><small>${b.left}s restantes</small></div>`).join("")}
  ${m.builds.map((b,i)=>`<div class="bcard ${lv<b.lvl?"lock":""}"><div><b>${b.n}</b><small>Nível ${b.lvl} · ${b.t}s · custo ${f(b.cost)}</small><small>Valor final ~ ${f(b.val)}</small></div>
   <button class="dark" ${lv<b.lvl?"disabled":""} data-act="build" data-id="${i}">${lv<b.lvl?"🔒 Nv."+b.lvl:"Construir"}</button></div>`).join("")}
  <p class="muted">Cada obra consome 1 terreno do estoque.</p>`;
 }
 return `<h6 class="kick">${L.kicker}</h6><h1>${L.market}</h1><div class="seg">${subs.map(s=>`<button class="${S.sub===s[0]?"on":""}" data-act="sub" data-id="${s[0]}">${s[1]}</button>`).join("")}</div>${body}`;
}
function chat(){
 fill();const d=D();
 return `<h1>Conversas <small>(${d.queue.length})</small></h1>${d.queue.map(c=>{const ok=matches(c).length;return `<div class="conv" data-act="tab" data-id="sales">${portrait(c.name)}<div><b>${esc(c.name)}</b><small>${c.rent?"Quer alugar":"Quer comprar"} · ${esc(c.type)} ${f(c.min)}–${f(c.max)}</small></div><span class="pill ${ok?"ok":""}">${ok?"Compatível":"Sem estoque"}</span></div>`}).join("")}`;
}
function sales(){
 fill();const d=D(),c=d.queue[0],mm=matches(c);const L=M().labels;
 return `<div class="player"><span>Nível ${level()}</span><b>${esc(S.name||"Jogador")}</b><em>Patrimônio ${f(worth())}</em></div>
 <div class="card" id="swipe"><div class="chead">${c.vip?"CLIENTE VIP":L.client}<b>${esc(c.name)}</b></div>
 <div class="req"><h5>OBRIGATÓRIO PARA NEGOCIAR</h5>
  <p>${c.rent?"📅 Quer ALUGAR":"🛒 Quer COMPRAR"}: ${esc(c.type)}</p><p>💰 Valor entre ${f(c.min)} e ${f(c.max)}</p></div>
 ${c.bonus?`<div class="bonus"><b>+${c.bonus}% na oferta</b>Bônus opcional: cliente exigente</div>`:""}
 <div class="trio"><div><small>Próximo do mercado</small>Paga perto da tabela</div><div class="g"><small>Confiável</small>${c.vip?"0%":"2%"} de calote</div><div class="r"><small>${mm.length} compatíveis</small>${mm.length?"Pronto para negociar":L.stockEmpty}</div></div></div>
 <p class="hint">← Dispensar · Arraste · Aceitar →</p>
 <div class="row"><button class="ghost" data-act="skip">✕ Dispensar</button><button class="lime" data-act="accept">Aceitar ✓</button></div>`;
}
function pist(){
 const left=Math.max(0,S.bonusAt-Date.now());
 return `<h1>Use seus Pistões</h1><p class="muted">Troque Pistões por IPVA para aumentar a chance de fechar negócio ou por Super Lucro para ganhar mais nas vendas.</p>
 <div class="wallet"><small>Seu saldo</small><b>🔧 ${S.pist.toLocaleString("pt-BR")} Pistões</b><em>${S.ipva} IPVAs · ${S.super} vendas com Super Lucro</em></div>
 <div class="two"><div class="box"><h4>🛡️ IPVA</h4><p>+15% de chance de vender. Gasta 1 por proposta, mesmo com recusa.</p><button class="dark" data-act="pbuy" data-id="ipva">Comprar 10 · 1.000</button></div>
 <div class="box"><h4>💵 Super Lucro</h4><p>Multiplica o lucro líquido por 1,5× em 1 venda.</p><button class="dark" data-act="pbuy" data-id="super">Comprar 10 · 2.000</button></div></div>
 <div class="box"><h4>🎁 Bônus de Pistões</h4><p>Resgate 500 Pistões grátis a cada 60 segundos (modo teste).</p><button class="lime" data-act="bonus" ${left?"disabled":""}>${left?"Aguarde "+Math.ceil(left/1e3)+"s":"Resgatar +500"}</button></div>
 <p class="muted">Compras com dinheiro real não estão incluídas nesta versão.</p>`;
}
let RK=[];const BOTL=()=>RK.length?RK.map(r=>({n:r.name,w:+r.net_worth,l:r.level,bot:1})):BOTS.map(b=>({n:b[0],w:b[1],l:b[2],bot:1}));
function store(){
 const h=S.hist,mx=Math.max(...h),mn=Math.min(...h),pts=h.map((v,i)=>`${i/(Math.max(1,h.length-1))*300},${70-(v-mn)/((mx-mn)||1)*60}`).join(" ");
 const d=M()?D():{sales:0,profit:0};const L=S.league??league(worth());
 const rows=[...BOTL().filter(r=>r.n!==(S.name||"Jogador")),{n:S.name||"Você",w:worth(),l:level(),me:1}].filter(r=>league(r.w)===L).sort((a,b)=>b.w-a.w);
 return `<h1>Dados da loja</h1><div class="panel"><small>PATRIMÔNIO</small><h2>${full(worth())}</h2>
 <svg viewBox="0 0 300 80" class="chart"><polyline fill="none" stroke="#0b5d45" stroke-width="2.5" points="${pts}"/></svg>
 <div class="stats"><div><small>Lucro total</small><b>${f(totalProfit())}</b></div><div class="y"><small>Vendas</small><b>${totalSales()}</b></div><div><small>Estoque</small><b>${f(assets())}</b></div></div></div>
 <h6 class="kick">COMPETITIVIDADE · LIGAS</h6><h1>Ranking por Elos</h1>
 <div class="seg small">${LEAGUES.map((l,i)=>`<button class="${L===i?"on":""}" data-act="league" data-id="${i}">${l[0]}</button>`).join("")}</div>
 ${rows.length?rows.map((r,i)=>`<div class="rank ${r.me?"me":""}"><span>${i+1}</span>${portrait(r.n)}<div><b>${esc(r.n)}</b><small>Nível ${r.l}</small></div><em>${f(r.w)}</em></div>`).join(""):`<div class="empty">Ninguém nesta liga ainda.</div>`}`;
}
function club(){
 const s=totalSales(),lv=level(),next=(lv)**2,prev=(lv-1)**2,pr=Math.min(100,(s-prev)/(next-prev)*100);
 const goals=[["Vendas concluídas",s,next],["Lucro acumulado",totalProfit(),Math.max(1e6,Math.pow(10,Math.ceil(Math.log10(Math.max(1,totalProfit()+1)))))],["Patrimônio",worth(),LEAGUES[Math.min(5,league(worth())+1)][1]]];
 return `<div class="player"><span>Nível ${lv}</span><b>${esc(S.name||"Jogador")}</b><em>Liga ${LEAGUES[league(worth())][0]}</em></div>
 <h1>Nível ${lv} · ${["Garagem","Pequeno","Regional","Elite","Mega Dealer"][Math.min(4,Math.floor(lv/4))]}</h1>
 <div class="bar big"><i style="width:${pr}%"></i></div><small class="muted">${s}/${next} vendas para o nível ${lv+1}</small>
 ${goals.map(g=>`<div class="goal"><b>${g[0]}</b><span>${g[0]==="Vendas concluídas"?g[1]+" / "+g[2]:f(g[1])+" / "+f(g[2])}</span><div class="bar"><i style="width:${Math.min(100,g[1]/g[2]*100)}%"></i></div></div>`).join("")}
 <div class="box"><h4>Nome do jogador</h4><input id="nm" value="${esc(S.name)}" maxlength="18"><button class="dark" data-act="name">Salvar nome</button></div>
 <button class="ghost wide" data-act="hub">← Trocar de profissão</button><p class="muted">${cloud.state}</p>`;
}
const VIEWS={market,chat,sales,pist,store,club};

// ---------- tutorial ----------
const TUT=[["Bem-vindo ao Stradale Life","Aqui a sua vida é o seu negócio. Escolha uma profissão e construa seu patrimônio."],["O caixa é a sua conta","O dinheiro da loja é o seu dinheiro. Cada lucro aumenta o patrimônio e sobe sua liga."],["Compre barato, venda caro","Compre no Mercado, receba clientes em Vendas e negocie. O slider define seu lucro e o risco."],["Pistões ajudam","Use IPVA para subir a chance de fechar e Super Lucro para ganhar mais."],["Evolua","Venda para subir de nível. No ramo imobiliário, níveis liberam obras maiores. Boa sorte!"]];
function tutorial(){const t=TUT[S.tut-1];modal(`<h3>${t[0]}</h3><p>${t[1]}</p><div class="row"><span class="muted">${S.tut}/${TUT.length}</span><button class="lime" data-act="tnext">${S.tut===TUT.length?"Começar":"Próximo →"}</button></div>`)}

// ---------- render ----------
function render(keep){
 const a=$("#app"),y=keep?window.scrollY:0;
 a.innerHTML=!S.active?hub():`<header>${topbar()}</header><main class="${S.tab}">${VIEWS[S.tab]()}</main>${nav()}`;
 if(S.active&&S.tab==="sales")bindSwipe();
 window.scrollTo(0,y);
}
// ---------- negociação ----------
let ng=null;
function openOffer(c,item){
 const rentBase=i=>c.rent?i.cost*.008:i.cost;
 ng=ng||{pct:10,ipva:false,sup:false,item:item};ng.c=c;
 const i=ng.item,base=rentBase(i),price=base*(1+ng.pct/100)*(1+(c.bonus?c.bonus/100:0)*(ng.pct>=0?1:0));
 const fair=base*c.mult,over=Math.max(0,price-fair);
 let ch=Math.max(.05,Math.min(.97,.95-over/(fair*.35)));if(ng.ipva)ch=Math.min(.97,ch+.15);
 ng.price=price;ng.ch=ch;
 const prof=(c.rent?price:price-i.cost)*(ng.sup?1.5:1);
 modal(`<h3>${esc(c.name)}</h3><label>${c.rent?"Imóvel para alugar":"No seu estoque"}<select id="ni">${matches(c).map(x=>`<option value="${x.uid}" ${x.uid===i.uid?"selected":""}>${esc(x.name)} · ${f(x.cost)}</option>`).join("")}</select></label>
 <div class="big">${f(price)}${c.rent?" /ciclo":""}</div><input type="range" id="np" min="-10" max="40" value="${ng.pct}"><small class="muted">${ng.pct>=0?"+":""}${ng.pct}% sobre ${c.rent?"o aluguel base":"o custo"}</small>
 <label class="tg"><input type="checkbox" id="ni1" ${ng.ipva?"checked":""} ${S.ipva?"":"disabled"}> IPVA PAGO (${S.ipva} restantes) +15% chance</label>
 <label class="tg"><input type="checkbox" id="ns" ${ng.sup?"checked":""} ${S.super?"":"disabled"}> Super Lucro (${S.super}) 1,5× lucro</label>
 <div class="chance"><div><small>CHANCE DE FECHAR</small><b>${Math.round(ch*100)}%</b></div><div class="r"><small>${prof>=0?"Lucro potencial":"Prejuízo estimado"}</small><b>${f(prof)}</b></div></div>
 <button class="lime wide" data-act="offer">Fazer proposta →</button>`);
}
function doOffer(){
 const {c,item:i,price,ch}=ng,d=D();let prof=c.rent?price:price-i.cost;
 if(ng.ipva){S.ipva--}
 const ok=Math.random()<ch;
 if(ok){
  if(ng.sup&&S.super&&prof>0){S.super--;prof*=1.5}
  if(c.rent){i.rented=true;i.rent=price;d.profit+=prof;S.cash+=prof;toast("Contrato fechado! Aluguel recorrente ativo.")}
  else{S.cash+=price;d.stock=d.stock.filter(x=>x.uid!==i.uid);d.profit+=prof;d.volume+=price;toast((prof>=0?"Vendido! Lucro ":"Vendido com prejuízo ")+f(prof))}
  d.sales++;
 }else{d.refused++;toast("Proposta recusada.")}
 d.queue.shift();ng=null;modal("");render();save();
}
// ---------- swipe ----------
function bindSwipe(){
 const el=$("#swipe");if(!el)return;let x0=null,dx=0;
 el.onpointerdown=e=>{x0=e.clientX;el.setPointerCapture(e.pointerId)};
 el.onpointermove=e=>{if(x0===null)return;dx=e.clientX-x0;el.style.transform=`translateX(${dx}px) rotate(${dx/20}deg)`};
 el.onpointerup=()=>{if(x0===null)return;x0=null;el.style.transform="";if(dx>90)act("accept");else if(dx<-90)act("skip");dx=0};
}
// ---------- ações ----------
function act(a,id){
 if(a==="job"){S.active=id;S.tab="market";S.sub="market";S.q="";render()}
 else if(a==="hub"){S.active=null;render()}
 else if(a==="tab"){S.tab=id;render()}
 else if(a==="sub"){S.sub=id;render()}
 else if(a==="closeM"){ng=null;modal("")}
 else if(a==="buy"){const m=M(),c=m.catalog[id];if(S.cash<c[2])return toast("Caixa insuficiente.");S.cash-=c[2];D().stock.push({uid:Date.now()+""+Math.random(),name:c[0],type:c[1],cost:c[2]});toast(c[0]+" adicionado ao estoque");render(true)}
 else if(a==="skip"){D().queue.shift();render()}
 else if(a==="accept"){const c=D().queue[0],mm=matches(c);if(!mm.length)return toast("Sem item compatível no estoque. Compre no Mercado.");ng=null;openOffer(c,mm[0])}
 else if(a==="offer")doOffer();
 else if(a==="pbuy"){const p=id==="ipva"?1000:2000;if(S.pist<p)return toast("Pistões insuficientes.");S.pist-=p;S[id]+=10;render(true)}
 else if(a==="bonus"){S.pist+=500;S.bonusAt=Date.now()+60000;render(true);setTimeout(()=>S.tab==="pist"&&render(true),61000)}
 else if(a==="league"){S.league=+id;render(true)}
 else if(a==="name"){S.name=$("#nm").value.trim();toast("Nome salvo");render(true)}
 else if(a==="build"){const d=D(),b=M().builds[id],t=d.stock.find(i=>i.type==="Terreno"&&!i.rented);
  if(level()<b.lvl)return;if(!t)return toast("Você precisa de um terreno no estoque.");if(S.cash<b.cost)return toast("Caixa insuficiente.");
  S.cash-=b.cost;d.stock=d.stock.filter(i=>i!==t);d.builds.push({n:b.n,type:b.type,cost:b.cost,val:b.val,t:b.t,left:b.t});toast("Obra iniciada!");render(true)}
 else if(a==="tut"){S.tut=1;tutorial()}
 else if(a==="tnext"){S.tut=S.tut>=TUT.length?0:S.tut+1;S.tut?tutorial():(modal(""),save())}
 else if(a==="reset"){if(confirm("Apagar todo o progresso?")){localStorage.removeItem(KEY);location.reload()}}
}
document.addEventListener("click",e=>{const t=e.target.closest("[data-act]");if(t)act(t.dataset.act,t.dataset.id)});
document.addEventListener("input",e=>{
 const i=e.target.id;
 if(i==="q"){S.q=e.target.value;const p=e.target.selectionStart;render(true);const q=$("#q");q.focus();q.setSelectionRange(p,p)}
 else if(i==="ft"||i==="ord"){S[i==="ft"?"ft":"ord"]=e.target.value;render(true)}
 else if(ng&&["np","ni1","ns","ni"].includes(i)){ng.pct=+$("#np").value;ng.ipva=$("#ni1").checked;ng.sup=$("#ns").checked;const it=D().stock.find(x=>x.uid===$("#ni").value);if(it)ng.item=it;openOffer(ng.c,ng.item)}
});
// ---------- loop ----------
let tick=0;
setInterval(()=>{
 tick++;let ch=0;
 for(const k in S.mods){const d=S.mods[k];
  d.builds=d.builds.filter(b=>{b.left--;if(b.left<=0){d.stock.push({uid:Date.now()+""+Math.random(),name:b.n+" (novo)",type:b.type,cost:b.val*.85});toast(b.n+" concluído!");ch=1;return false}return true});
  if(tick%10===0)d.stock.forEach(i=>{if(i.rented){S.cash+=i.rent;d.profit+=i.rent}});
 }
 if(tick%5===0){S.hist.push(worth());if(S.hist.length>60)S.hist.shift()}
 if(tick%5===0)save();
 if(S.active&&((S.tab==="market"&&S.sub==="build")||S.tab==="store")&&!$("#modal").innerHTML)render(true);
 else if(S.active&&tick%10===0&&!$("#modal").innerHTML&&S.tab!=="sales"&&!document.activeElement.matches("input,select"))render(true);
 if(tick%15===0){cloud.push();cloud.rank()}
},1000);
// ---------- Supabase (opcional) ----------
const cloud={sb:null,state:"Salvo localmente (navegador).",
 async init(){const c=window.CFG;if(!c.SUPABASE_URL||!window.supabase)return;
  try{this.sb=supabase.createClient(c.SUPABASE_URL,c.SUPABASE_ANON_KEY);
   let {data:{session}}=await this.sb.auth.getSession();if(!session){const r=await this.sb.auth.signInAnonymously();session=r.data.session}
   this.uid=session.user.id;const {data}=await this.sb.from("saves").select("state").eq("user_id",this.uid).maybeSingle();
   if(data&&data.state&&(data.state.hist||[]).length>S.hist.length){S=data.state;save()}
   this.state="☁️ Sincronizado com Supabase.";this.rank();render(true)}catch(e){this.sb=null;this.state="Supabase indisponível; salvando localmente."}},
 async rank(){if(!this.sb)return;try{const {data}=await this.sb.rpc("get_ranking");if(data&&data.length)RK=data}catch(e){}},
 async push(){if(!this.sb)return;try{await this.sb.from("saves").upsert({user_id:this.uid,name:S.name||"Jogador",net_worth:worth(),level:level(),state:S,updated_at:new Date().toISOString()})}catch(e){}}};
if(!S.tut&&!localStorage.getItem(KEY)){S.tut=1}
render();if(S.tut)tutorial();cloud.init();
})();
