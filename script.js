const clubs=["Робот клуб","Англи хэлний клуб","Шатрын клуб","Програмчлалын клуб","Сайн дурын клуб"];
const S={
 role:null,user:null,view:"login",stack:[],filter:"Бүгд",q:"",
 users:{student:{code:"B250000001",name:"Б.Болд",email:"b250000001@university.edu.mn"},org:{name:"Н.Хулан",club:"Програмчлалын клуб"},staff:{name:"Д.Сараа"},admin:{name:"Оюутны алба"}},
 events:[
  {id:1,title:"Hackathon 2026",club:"Програмчлалын клуб",type:"Тэмцээн",date:"2026-12-05",time:"10:00",place:"МХТС, 401 танхим",seats:40,taken:31,deadline:"2026-12-03",icon:"💻",color:"rgba(184,208,222,.14)",desc:"24 цагийн хакатон. 3–5 хүний баг бүрдүүлж оролцоно.",status:"Нийтлэгдсэн"},
  {id:2,title:"Speaking Club Night",club:"Англи хэлний клуб",type:"Уулзалт",date:"2026-11-28",time:"18:00",place:"Номын сан, 2 давхар",seats:20,taken:20,deadline:"2026-11-27",icon:"🗣",color:"rgba(184,208,222,.14)",desc:"Англи хэлээр чөлөөтэй ярилцах орой.",status:"Нийтлэгдсэн"},
  {id:3,title:"Arduino сургалт",club:"Робот клуб",type:"Сургалт",date:"2026-12-10",time:"14:00",place:"Лаб 205",seats:25,taken:12,deadline:"2026-12-08",icon:"🤖",color:"rgba(184,208,222,.14)",desc:"Анхан шатны Arduino сургалт. Төхөөрөмжийг клуб гаргана.",status:"Нийтлэгдсэн"},
  {id:4,title:"Шатрын аварга",club:"Шатрын клуб",type:"Тэмцээн",date:"2026-11-30",time:"11:00",place:"Спорт заал",seats:32,taken:18,deadline:"2026-11-25",icon:"♟",color:"rgba(184,208,222,.14)",desc:"Улирлын шатрын аварга шалгаруулах тэмцээн.",status:"Нийтлэгдсэн"},
  {id:5,title:"Цэвэрлэгээний өдөрлөг",club:"Сайн дурын клуб",type:"Өдөрлөг",date:"2026-12-14",time:"09:00",place:"Хотхоны талбай",seats:60,taken:22,deadline:"2026-12-12",icon:"🌱",color:"rgba(184,208,222,.14)",desc:"Сургуулийн орчмын цэвэрлэгээ.",status:"Нийтлэгдсэн"}
 ],
 regs:[{code:"TK-7Q2M9X",ev:1,stu:"B250000001",name:"Б.Болд",used:null,cancel:false},{code:"TK-C55PL1",ev:1,stu:"B250000005",name:"О.Анар",used:null,cancel:true},{code:"TK-R0B0T3",ev:3,stu:"B250000006",name:"Э.Мөнх",used:null,cancel:false}],
 staffAssign:{1:["Д.Сараа"]},
 clubOrg:{"Програмчлалын клуб":"Н.Хулан"},clubOff:{},
 people:[["B250000004","С.Тэмүүлэн"],["B250000006","Э.Мөнх"],["B250000007","Т.Ану"]],
 attendees:{1:[["B250000002","Д.Сараа","TK-A81KQ2",true],["B250000003","Г.Номин","TK-B19ZP4",false],["B250000004","С.Тэмүүлэн","TK-C55WE7",true],["B250000005","О.Анар","TK-D73LM1",false]]}
};
const TODAY="2026-11-26";
const $=id=>document.getElementById(id);
function toast(msg,type="ok"){const t=$("toast");t.textContent=msg;t.className="toast "+type;t.style.display="block";clearTimeout(t._t);t._t=setTimeout(()=>t.style.display="none",2600)}
function rnd(){const c="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let s="TK-";for(let i=0;i<6;i++)s+=c[Math.floor(Math.random()*c.length)];return s}
function qr(text,size=180){let h=0;for(const ch of text)h=(h*31+ch.charCodeAt(0))>>>0;const n=25,c=size/n;let r=`<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><rect width="100%" height="100%" fill="#fff"/>`;
 const fin=(x,y)=>`<rect x="${x*c}" y="${y*c}" width="${7*c}" height="${7*c}" fill="#000"/><rect x="${(x+1)*c}" y="${(y+1)*c}" width="${5*c}" height="${5*c}" fill="#fff"/><rect x="${(x+2)*c}" y="${(y+2)*c}" width="${3*c}" height="${3*c}" fill="#000"/>`;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){if((x<8&&y<8)||(x>16&&y<8)||(x<8&&y>16))continue;h=(h*1103515245+12345)>>>0;if((h>>16)&1)r+=`<rect x="${x*c}" y="${y*c}" width="${c}" height="${c}" fill="#000"/>`}
 return r+fin(0,0)+fin(18,0)+fin(0,18)+"</svg>"}
const ev=id=>S.events.find(e=>e.id==id);
function evState(e){if(e.status=="Цуцлагдсан")return["Цуцлагдсан","bad"];if(e.deadline<TODAY)return["Бүртгэл хаагдсан","bad"];if(e.taken>=e.seats)return["Суудал дүүрсэн","warn"];return["Бүртгэл нээлттэй","ok"]}

const NAV={student:[["home","🏠","Арга хэмжээ"],["tickets","🎟","Миний тасалбар"],["profile","👤","Профайл"]],
 org:[["orgEvents","🗂","Миний арга хэмжээ"],["create","➕","Үүсгэх"],["report","📊","Тайлан"]],
 staff:[["scan","📷","QR уншуулах"],["manual","🔎","Гараар"]],
 admin:[["admin","🏛","Нэгдсэн"],["clubs","👥","Клубууд"]]};

function go(v,arg,push=true){if(push&&S.view!=v)S.stack.push([S.view,S.arg]);S.view=v;S.arg=arg;render()}
function back(){const p=S.stack.pop();if(p){S.view=p[0];S.arg=p[1];render()}}
function setRole(r){if(r=="logout"){S.role=null;S.view="login";S.stack=[];return render()}S.role=r;S.stack=[];S.view=NAV[r][0][0];render()}

function render(){
 document.querySelectorAll(".rolebtn").forEach(b=>b.classList.toggle("on",b.dataset.role==S.role));
 const V=views[S.view];const [t,html]=V(S.arg);$("title").textContent=t;$("body").innerHTML=html;$("body").scrollTop=0;
 const isRoot=S.role&&NAV[S.role].some(n=>n[0]==S.view);$("back").style.display=(!isRoot&&S.stack.length)?"block":"none";
 $("nav").innerHTML=S.role?NAV[S.role].map(n=>`<button class="${n[0]==S.view?'on':''}" onclick="S.stack=[];go('${n[0]}',null,false)"><b>${n[1]}</b>${n[2]}</button>`).join(""):"";
 $("nav").style.display=S.role?"flex":"none";
 (after[S.view]||(()=>{}))();
}
const after={};
const views={
 login(){return["Нэвтрэх",`<div class="login"><div class="logo">ClubPass</div><p class="meta" style="text-align:center">Оюутны клубын арга хэмжээ, QR тасалбар</p>
  <label>Оюутны код / нэвтрэх нэр</label><input id="lu" value="B250000001"><label>Нууц үг</label><input id="lp" type="password" value="••••••">
  <label>Нэвтрэх эрх (прототипэд)</label><select id="lr"><option value="student">Оюутан</option><option value="org">Зохион байгуулагч</option><option value="staff">Ирц бүртгэгч</option><option value="admin">Админ</option></select>
  <div id="lerr" class="err"></div><button class="btn" onclick="login()">Нэвтрэх</button>
  <p class="meta" style="text-align:center;margin-top:14px">Бүртгэлгүй юу? <a href="#" onclick="go('signup')">Бүртгүүлэх</a> · <a href="#" onclick="go('forgot')">Нууц үгээ мартсан?</a></p></div>`]},
 signup(){return["Бүртгүүлэх",`<div class="login"><div class="logo">ClubPass</div><p class="meta" style="text-align:center">FR-01.1 · Шинэ хэрэглэгчийн бүртгэл</p>
  <label>Оюутны код *</label><input id="su_c" placeholder="B250000009"><label>Овог нэр *</label><input id="su_n" placeholder="Б.Тэмүүжин">
  <label>Имэйл *</label><input id="su_e" placeholder="b250000009@university.edu.mn"><label>Нууц үг *</label><input id="su_p" type="password">
  <div id="suerr" class="err"></div><button class="btn" onclick="doSignup()">Бүртгүүлэх</button>
  <p class="meta" style="text-align:center;margin-top:14px">Код эсвэл имэйл давхардвал бүртгэхгүй. <a href="#" onclick="back()">Нэвтрэх</a></p></div>`]},
 forgot(){return["Нууц үг сэргээх",`<div class="login"><div class="logo">ClubPass</div><p class="meta" style="text-align:center">FR-01.3 · Сэргээх холбоосыг имэйлээр илгээнэ</p>
  <label>Бүртгэлтэй имэйл</label><input id="fg_e" value="b250000001@university.edu.mn"><div id="fgerr" class="err"></div>
  <button class="btn" onclick="if(!/@/.test(fg_e.value)){fgerr.textContent='Имэйл буруу байна';return}toast('Сэргээх холбоос '+fg_e.value+' руу илгээгдлээ');back()">Холбоос илгээх</button>
  <p class="meta" style="text-align:center;margin-top:14px">5 удаа буруу оролдвол данс түр түгжигдэнэ. <a href="#" onclick="back()">‹ Нэвтрэх рүү буцах</a></p></div>`]},
 cancelConfirm(code){const r=S.regs.find(x=>x.code==code);const e=ev(r.ev);return["Цуцлах",`<div class="card"><p>Энэ бүртгэлээ цуцлах уу?</p><b>${e.title}</b><div class="meta">${e.date}, ${e.time} · ${e.place}</div>
  <div class="row"><span class="meta">Оюутан</span><b>${r.name}</b></div><div class="row"><span class="meta">Тасалбар</span><b>${r.code}</b></div></div>
  <p class="meta">Арга хэмжээ эхлэхээс өмнө л цуцлах боломжтой. Тасалбар хүчингүй болж, имэйл мэдэгдэл очно (FR-06, FR-11.3).</p>
  <button class="btn" style="background:var(--bad)" onclick="doCancel('${code}')">Цуцлах</button><button class="btn ghost" onclick="back()">Болих</button>`]},
 cancelled(code){return["Бүртгэл цуцлагдлаа",`<div class="card" style="background:var(--badb)"><b>Бүртгэл цуцлагдлаа.</b><p>Тасалбар ${code} хүчингүй боллоо. Суудал дахин нээгдэж, бусад оюутан бүртгүүлэх боломжтой.</p></div><button class="btn" onclick="S.stack=[];go('home',null,false)">Арга хэмжээ рүү</button>`]},
 staffAssign(id){const e=ev(id);const cur=S.staffAssign[id]||[];return["Ирц бүртгэгч томилох",`<p class="meta">${e.title} · томилогдсон хүн зөвхөн тасалбар шалгах, ирц тэмдэглэх эрхтэй (FR-10.3)</p>
  <div class="card"><b>Томилогдсон</b>${cur.map(n=>`<div class="row"><span>${n}</span><button class="chip" style="color:var(--bad)" onclick="unassign(${id},'${n}')">Хасах</button></div>`).join("")||'<p class="meta">Алга</p>'}</div>
  <input id="sa_q" placeholder="Оюутны код / имэйл" oninput="saSearch(${id},this.value)"><div id="sa_res" style="margin-top:10px"></div>`]},
 home(){const types=["Бүгд","Сургалт","Тэмцээн","Уулзалт","Өдөрлөг"];
  const list=S.events.filter(e=>e.status!="Ноорог"&&(S.filter=="Бүгд"||e.type==S.filter)&&(e.title+e.club).toLowerCase().includes(S.q.toLowerCase())&&(!S.dfrom||e.date>=S.dfrom)).sort((a,b)=>a.date<b.date?-1:1);
  return["Арга хэмжээнүүд",`<input id="q" placeholder="🔍 Арга хэмжээ, клуб хайх" value="${S.q}" oninput="S.q=this.value;render();q.focus();q.setSelectionRange(99,99)">
  <label>Огнооноос хойш</label><input type="date" value="${S.dfrom||''}" onchange="S.dfrom=this.value;render()">
  <div class="chips">${types.map(t=>`<button class="chip ${t==S.filter?'on':''}" onclick="S.filter='${t}';render()">${t}</button>`).join("")}</div>
  ${list.map(e=>{const[s,c]=evState(e);return`<div class="card ev" onclick="go('detail',${e.id})"><div class="img" style="background:${e.color}">${e.icon}</div><div style="flex:1"><h4>${e.title}</h4><div class="meta">${e.club}</div><div class="meta">📅 ${e.date} · ${e.time}</div><span class="tag ${c}">${s}</span><span class="tag">${e.seats-e.taken} сул суудал</span></div></div>`}).join("")||'<p class="meta">Илэрц олдсонгүй.</p>'}`]},
 detail(id){const e=ev(id);const[s,c]=evState(e);const mine=S.regs.find(r=>r.ev==id&&r.stu==S.users.student.code&&!r.cancel);
  return[e.title,`<div class="card" style="background:${e.color};text-align:center;font-size:54px">${e.icon}</div>
  <div class="card"><h3 style="margin:0 0 6px">${e.title}</h3><span class="tag">${e.club}</span><span class="tag">${e.type}</span><span class="tag ${c}">${s}</span>
  <p>${e.desc}</p><div class="row"><span class="meta">Огноо</span><b>${e.date}, ${e.time}</b></div><div class="row"><span class="meta">Байршил</span><b>${e.place}</b></div>
  <div class="row"><span class="meta">Бүртгэл дуусах</span><b>${e.deadline}</b></div><div class="row"><span class="meta">Суудал</span><b>${e.taken} / ${e.seats}</b></div><div class="bar"><i style="width:${e.taken/e.seats*100}%"></i></div></div>
  ${mine?`<div class="card" style="background:var(--okb)">✅ Та бүртгүүлсэн байна.</div><button class="btn" onclick="go('ticket','${mine.code}')">Тасалбар харах</button><button class="btn ghost" onclick="cancelReg('${mine.code}')">Бүртгэл цуцлах</button>`
  :`<button class="btn" onclick="register(${id})">Бүртгүүлэх</button>`}`]},
 confirm(id){const e=ev(id);return["Баталгаажуулах",`<div class="card"><p>Дараах арга хэмжээнд бүртгүүлэх үү?</p><b>${e.title}</b><div class="meta">${e.date}, ${e.time} · ${e.place}</div>
  <div class="row"><span class="meta">Оюутан</span><b>${S.users.student.name}</b></div><div class="row"><span class="meta">Код</span><b>${S.users.student.code}</b></div><div class="row"><span class="meta">Имэйл</span><b style="font-size:12px">${S.users.student.email}</b></div></div>
  <p class="meta">Нэр, кодыг таны бүртгэлээс автоматаар авсан. Тасалбар имэйлээр давхар очно.</p><button class="btn" onclick="doRegister(${id})">Баталгаажуулах</button><button class="btn ghost" onclick="back()">Болих</button>`]},
 tickets(){const mine=S.regs.filter(r=>r.stu==S.users.student.code);
  return["Миний тасалбар",mine.length?mine.map(r=>{const e=ev(r.ev);const st=r.cancel?["Цуцалсан","bad"]:r.used?["Ашиглагдсан","warn"]:["Хүчинтэй","ok"];
  return`<div class="card ev" onclick="go('ticket','${r.code}')"><div class="img" style="background:${e.color}">${e.icon}</div><div><h4>${e.title}</h4><div class="meta">📅 ${e.date} · ${e.time}</div><span class="tag ${st[1]}">${st[0]}</span><span class="tag">${r.code}</span></div></div>`}).join(""):'<p class="meta">Тасалбар алга.</p>']},
 ticket(code){const r=S.regs.find(x=>x.code==code);const e=ev(r.ev);
  return["QR тасалбар",`<div class="card" style="text-align:center"><b style="font-size:17px">${e.title}</b><div class="meta">${e.club}</div>
  <div class="qrbox" style="margin:14px 0;${r.cancel?'opacity:.25':''}">${qr(code,200)}</div><div style="font-family:monospace;font-size:16px;letter-spacing:2px">${code}</div>
  <div class="row"><span class="meta">Оролцогч</span><b>${S.users.student.name}</b></div><div class="row"><span class="meta">Огноо</span><b>${e.date}, ${e.time}</b></div><div class="row"><span class="meta">Байршил</span><b>${e.place}</b></div>
  <p class="meta">QR кодонд зөвхөн тасалбарын давтагдашгүй код байгаа — хувийн мэдээлэл агуулаагүй.</p><p class="meta">🔔 Арга хэмжээнээс 1 өдрийн өмнө сануулга имэйл очно (FR-11.2).</p></div>
  ${r.cancel?'<div class="card" style="background:var(--badb)">Энэ тасалбар цуцлагдсан.</div>':r.used?`<div class="card" style="background:var(--warnb)">Ирц бүртгэгдсэн: ${r.used}</div>`:`<button class="btn ghost" onclick="toast('Тасалбар ${S.users.student.email} хаяг руу дахин илгээгдлээ')">📧 Имэйлээр илгээх</button><button class="btn ghost" style="color:var(--bad);border-color:var(--bad)" onclick="cancelReg('${code}')">Бүртгэл цуцлах</button>`}`]},
 profile(){const u=S.users.student;return["Профайл",`<div class="card"><div class="row"><span class="meta">Нэр</span><b>${u.name}</b></div><div class="row"><span class="meta">Оюутны код</span><b>${u.code}</b></div><div class="row"><span class="meta">Имэйл</span><b style="font-size:12px">${u.email}</b></div></div>
  <div class="card"><b>Оролцооны түүх</b><div class="row"><span>Бүртгүүлсэн</span><b>${S.regs.filter(r=>r.stu==u.code&&!r.cancel).length}</b></div><div class="row"><span>Ирсэн</span><b>${S.regs.filter(r=>r.stu==u.code&&r.used).length}</b></div></div><button class="btn ghost" onclick="setRole('logout')">Гарах</button>`]},
 orgEvents(){const my=S.events.filter(e=>e.club==S.users.org.club);return["Миний арга хэмжээ",`<p class="meta">${S.users.org.club} · ${S.users.org.name}</p>
  ${my.map(e=>`<div class="card"><div class="ev" onclick="go('attendees',${e.id})"><div class="img" style="background:${e.color}">${e.icon}</div><div style="flex:1"><h4>${e.title}</h4><div class="meta">📅 ${e.date} · ${e.taken}/${e.seats} бүртгэлтэй</div><span class="tag ${e.status=='Цуцлагдсан'?'bad':e.status=='Ноорог'?'warn':'ok'}">${e.status}</span></div></div>
  <div style="display:flex;gap:6px;margin-top:8px">${e.status=='Ноорог'?`<button class="chip" onclick="pub(${e.id})">Нийтлэх</button>`:''}<button class="chip" onclick="go('create',${e.id})">Засах</button><button class="chip" onclick="go('staffAssign',${e.id})">👤 Ирц бүртгэгч</button>${e.status!='Цуцлагдсан'?`<button class="chip" style="color:var(--bad)" onclick="cancelEv(${e.id})">Цуцлах</button>`:''}</div></div>`).join("")}
  <button class="btn" onclick="go('create')">➕ Шинэ арга хэмжээ</button>`]},
 create(id){const e=id?ev(id):{title:"",type:"Сургалт",date:"",time:"",place:"",seats:"",deadline:"",desc:""};
  return[id?"Арга хэмжээ засах":"Шинэ арга хэмжээ",`<div class="card"><label>Нэр *</label><input id="f_title" value="${e.title}" placeholder="Жишээ: Python сургалт">
  <label>Төрөл</label><select id="f_type">${["Сургалт","Тэмцээн","Уулзалт","Өдөрлөг"].map(t=>`<option ${t==e.type?'selected':''}>${t}</option>`).join("")}</select>
  <label>Тайлбар</label><textarea id="f_desc" rows="3">${e.desc}</textarea>
  <div style="display:flex;gap:8px"><div style="flex:1"><label>Огноо *</label><input id="f_date" type="date" value="${e.date}"></div><div style="flex:1"><label>Цаг *</label><input id="f_time" type="time" value="${e.time}"></div></div>
  <label>Байршил *</label><input id="f_place" value="${e.place}"><div style="display:flex;gap:8px"><div style="flex:1"><label>Суудлын тоо *</label><input id="f_seats" type="number" min="1" value="${e.seats}"></div><div style="flex:1"><label>Бүртгэл эхлэх *</label><input id="f_op" type="date" value="${e.open||''}"></div></div>
  <label>Бүртгэл дуусах *</label><input id="f_dl" type="date" value="${e.deadline}">
  <label>Зураг</label><input type="file" accept="image/*"><div id="ferr" class="err"></div></div>
  <button class="btn" onclick="saveEv(${id||0},'Нийтлэгдсэн')">Нийтлэх</button><button class="btn ghost" onclick="saveEv(${id||0},'Ноорог')">Ноорог хадгалах</button>`]},
 attendees(id){const e=ev(id);const list=(S.attendees[id]||[]).concat(S.regs.filter(r=>r.ev==id&&!r.cancel).map(r=>[r.stu,r.name,r.code,!!r.used]));const came=list.filter(a=>a[3]).length;
  return[e.title,`<div class="stat"><div><b>${e.taken}</b><span>Бүртгүүлсэн</span></div><div><b>${came}</b><span>Ирсэн (жишээ)</span></div><div><b>${e.seats-e.taken}</b><span>Сул суудал</span></div></div>
  <div class="card" style="margin-top:10px"><b>Бүртгүүлэгчид</b><table><tr><th>Код</th><th>Нэр</th><th>Төлөв</th></tr>${list.map(a=>`<tr><td>${a[0]}</td><td>${a[1]}</td><td><span class="tag ${a[3]?'ok':''}">${a[3]?'Ирсэн':'Хүлээгдэж буй'}</span></td></tr>`).join("")}</table>
  <p class="meta">… нийт ${e.taken} оролцогч (прототипэд хэсгийг харуулав)</p></div><button class="btn ghost" onclick="csv(${id})">⬇ CSV татах</button>`]},
 report(){const my=S.events.filter(e=>e.club==S.users.org.club);const came=my.reduce((a,e)=>a+(S.attendees[e.id]||[]).filter(x=>x[3]).length+S.regs.filter(r=>r.ev==e.id&&r.used&&!r.cancel).length,0);const tk=my.reduce((a,e)=>a+e.taken,0);return["Тайлан",`<p class="meta">${S.users.org.club}</p>
  <div class="stat"><div><b>${my.length}</b><span>Арга хэмжээ</span></div><div><b>${my.reduce((a,e)=>a+e.taken,0)}</b><span>Бүртгэл</span></div><div><b>${came}</b><span>Ирсэн</span></div><div><b>${tk?Math.round(came/tk*100):0}%</b><span>Ирцийн хувь</span></div></div>
  <div class="card" style="margin-top:10px">${my.map(e=>`<div class="row"><span>${e.title}</span><b>${e.taken}/${e.seats}</b></div>`).join("")}</div><button class="btn ghost" onclick="toast('Тайлан CSV-р татагдлаа')">⬇ Тайлан татах</button>`]},
 scan(){const opts=S.events.filter(e=>e.status=="Нийтлэгдсэн");return["QR уншуулах",`<label>Арга хэмжээ</label><select id="sev" onchange="S.scanEv=+this.value">${opts.map(e=>`<option value="${e.id}" ${e.id==(S.scanEv||1)?'selected':''}>${e.title}</option>`).join("")}</select>
  <div class="scan" style="margin-top:10px"><div class="frame"></div><div class="line"></div></div>
  <p class="meta" style="text-align:center">Камераар тасалбарыг уншуулна. Прототипэд доорх жишээ кодуудаар туршина уу:</p>
  <div class="chips" style="flex-wrap:wrap">${S.regs.map(r=>`<button class="chip" onclick="check('${r.code}')">${r.code}</button>`).join("")}<button class="chip" onclick="check('TK-FAKE00')">TK-FAKE00</button></div>
  <div style="display:flex;gap:6px"><input id="mc" placeholder="Кодыг гараар оруулах"><button class="chip" onclick="check(mc.value.trim().toUpperCase())">Шалгах</button></div><div id="res"></div>`]},
 manual(){return["Гараар бүртгэх",`<p class="meta">Утасгүй эсвэл тасалбараа нээж чадаагүй оролцогчийг код, нэрээр хайж бүртгэнэ.</p><input id="ms" placeholder="Оюутны код эсвэл нэр" oninput="msearch(this.value)"><div id="mres" style="margin-top:10px"></div>`]},
 admin(){const sem=S.sem||"2026 намар";const inS=e=>sem=="2026 намар"?(e.date>="2026-09-01"&&e.date<="2026-12-31"):(e.date>="2026-01-01"&&e.date<="2026-06-30");const E=S.events.filter(inS);const tot=E.reduce((a,e)=>a+e.taken,0)||1;return["Нэгдсэн үзүүлэлт",`<div class="stat"><div><b>${clubs.length}</b><span>Клуб</span></div><div><b>${E.length}</b><span>Арга хэмжээ</span></div><div><b>${E.reduce((a,e)=>a+e.taken,0)}</b><span>Бүртгэл</span></div></div>
  <div class="card" style="margin-top:10px"><b>Клуб тус бүрийн идэвх</b>${clubs.map(c=>{const n=E.filter(e=>e.club==c).reduce((a,e)=>a+e.taken,0);return`<div style="margin-top:8px"><div class="row" style="border:0;padding:0"><span>${c}</span><b>${n}</b></div><div class="bar"><i style="width:${n/tot*100}%"></i></div></div>`}).join("")}</div>
  <label>Хугацааны интервал</label><select onchange="S.sem=this.value;render()">${["2026 намар","2026 хавар"].map(o=>`<option ${o==sem?'selected':''}>${o}</option>`).join("")}</select><button class="btn ghost" onclick="toast('Нэгдсэн тайлан татагдлаа')">⬇ Нэгдсэн тайлан</button>`]},
 clubs(){return["Клубууд",clubs.map((c,i)=>`<div class="card" style="${S.clubOff[c]?'opacity:.5':''}"><b>${c}</b>${S.clubOff[c]?' <span class="tag bad">Идэвхгүй</span>':''}<div class="meta">Зохион байгуулагч: ${S.clubOrg[c]||'—'}</div>
  <div style="display:flex;gap:6px;margin-top:8px">${S.clubOrg[c]?`<button class="chip" style="color:var(--bad)" onclick="revoke('${c}')">Эрх цуцлах</button>`:`<input id="g_${i}" placeholder="Код / нэр" style="flex:1;min-width:0"><button class="chip" onclick="grant('${c}',${i})">＋ Эрх олгох</button>`}<button class="chip" onclick="toggleClub('${c}')">${S.clubOff[c]?'Идэвхжүүлэх':'Идэвхгүй болгох'}</button></div></div>`).join("")+`<label>Шинэ клубын нэр</label><input id="newClub" placeholder="Жишээ: Гэрэл зургийн клуб"><button class="btn" onclick="addClub()">➕ Клуб нэмэх</button>`]}
};

function register(id){const e=ev(id);const st=evState(e);
 if(e.status=="Цуцлагдсан")return toast("Арга хэмжээ цуцлагдсан","bad");
 if(e.deadline<TODAY)return toast("Бүртгэлийн хугацаа дууссан ("+e.deadline+")","bad");
 if(e.taken>=e.seats)return toast("Уучлаарай, суудал дүүрсэн байна","warn");
 go("confirm",id)}
function doRegister(id){const e=ev(id);const u=S.users.student;
 if(S.regs.find(r=>r.ev==id&&r.stu==u.code&&!r.cancel))return toast("Та энэ арга хэмжээнд аль хэдийн бүртгүүлсэн","warn");
 const code=rnd();S.regs.push({code,ev:id,stu:u.code,name:u.name,used:null,cancel:false});e.taken++;S.stack=[["home"]];go("ticket",code,false);toast("Бүртгэл амжилттай! Тасалбар имэйлээр илгээгдлээ")}
function cancelReg(code){const r=S.regs.find(x=>x.code==code);const e=ev(r.ev);if(e.date<=TODAY)return toast("Арга хэмжээ эхэлсэн тул цуцлах боломжгүй","bad");go("cancelConfirm",code)}
function doCancel(code){const r=S.regs.find(x=>x.code==code);r.cancel=true;ev(r.ev).taken--;S.stack=[];go("cancelled",code,false);toast("Цуцлалтын имэйл илгээгдлээ","warn")}
function login(){if(S.locked)return $("lerr").textContent="5 удаа буруу оролдсон тул данс түр түгжигдлээ";
 if(!lu.value.trim()){lerr.textContent="Оюутны кодоо оруулна уу";return}
 if(!lp.value||lp.value=="000000"){S.fail=(S.fail||0)+1;if(S.fail>=5)S.locked=true;lerr.textContent="Код эсвэл нууц үг буруу ("+S.fail+"/5)";return}
 S.fail=0;setRole(lr.value)}
function doSignup(){const g=k=>$("su_"+k).value.trim();if(!g("c")||!g("n")||!g("e")||!g("p")){suerr.textContent="* талбаруудыг бөглөнө үү";return}
 if(!/^B\d{9}$/i.test(g("c"))){suerr.textContent="Оюутны код буруу (жишээ: B250000009)";return}
 if(g("c").toUpperCase()==S.users.student.code||g("e")==S.users.student.email){suerr.textContent="Энэ код эсвэл имэйл аль хэдийн бүртгэлтэй";return}
 toast("Бүртгэл үүслээ. Одоо нэвтэрнэ үү");back()}
function unassign(id,n){S.staffAssign[id]=(S.staffAssign[id]||[]).filter(x=>x!=n);toast(n+"-ийн эрх цуцлагдлаа","warn");render()}
function assign(id,n){(S.staffAssign[id]=S.staffAssign[id]||[]).includes(n)||S.staffAssign[id].push(n);toast(n+" ирц бүртгэгчээр томилогдлоо");render()}
function saSearch(id,q){q=q.trim().toLowerCase();if(!q)return $("sa_res").innerHTML="";const f=S.people.filter(p=>(p[0]+p[1]).toLowerCase().includes(q));
 $("sa_res").innerHTML=f.map(p=>`<div class="card row"><div><b>${p[1]}</b><div class="meta">${p[0]}</div></div><button class="chip" onclick="assign(${id},'${p[1]}')">Томилох</button></div>`).join("")||'<p class="meta">Хэрэглэгч олдсонгүй</p>'}
function grant(c,i){const n=$("g_"+i).value.trim();if(!n)return toast("Хэрэглэгчийн нэр эсвэл кодыг оруулна уу","warn");S.clubOrg[c]=n;toast(c+": "+n+"-д зохион байгуулагчийн эрх олгогдлоо");render()}
function revoke(c){delete S.clubOrg[c];toast(c+": эрх цуцлагдлаа","warn");render()}
function toggleClub(c){S.clubOff[c]=!S.clubOff[c];toast(c+(S.clubOff[c]?" идэвхгүй боллоо (түүх хадгалагдана)":" идэвхжлээ"));render()}
function addClub(){const n=$("newClub").value.trim();if(!n)return toast("Клубын нэрийг оруулна уу","warn");if(clubs.includes(n))return toast("Ижил нэртэй клуб байна","bad");clubs.push(n);toast("Клуб нэмэгдлээ");render()}
function saveEv(id,status){const g=k=>$("f_"+k).value.trim();
 if(!g("title")||!g("date")||!g("time")||!g("place")||!g("seats")||!g("dl")||!g("op")){$("ferr").textContent="* тэмдэгтэй талбаруудыг бөглөнө үү";return}
 if(g("op")>g("dl")){$("ferr").textContent="Бүртгэл дуусах хугацаа эхлэхээс хойш байх ёстой";return}
 if(id&&+g("seats")<ev(id).taken){$("ferr").textContent="Суудлын тоог бүртгүүлсэн тооноос ("+ev(id).taken+") бага болгох боломжгүй";return}
 if(g("dl")>g("date")){$("ferr").textContent="Бүртгэл дуусах огноо арга хэмжээнээс өмнө байх ёстой";return}
 const d={title:g("title"),type:g("type"),desc:g("desc"),date:g("date"),time:g("time"),place:g("place"),seats:+g("seats"),deadline:g("dl"),open:g("op"),status};
 if(id)Object.assign(ev(id),d);else S.events.push({...d,id:Date.now(),club:S.users.org.club,taken:0,icon:"📌",color:"rgba(184,208,222,.14)"});
 S.stack=[];go("orgEvents",null,false);toast(status=="Ноорог"?"Ноорог хадгалагдлаа":"Арга хэмжээ нийтлэгдлээ")}
function pub(id){ev(id).status="Нийтлэгдсэн";toast("Нийтлэгдлээ");render()}
function cancelEv(id){ev(id).status="Цуцлагдсан";S.regs.filter(r=>r.ev==id).forEach(r=>r.cancel=true);toast("Цуцлагдлаа. Бүртгүүлэгчдэд имэйл илгээгдлээ","warn");render()}
function csv(id){const e=ev(id);const rows=[["Код","Нэр","Тасалбар","Ирсэн"]].concat((S.attendees[id]||[]).map(a=>[a[0],a[1],a[2],a[3]?"Тийм":"Үгүй"]));
 const b=new Blob(["﻿"+rows.map(r=>r.join(",")).join("\n")],{type:"text/csv"});const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=e.title+"_burtgel.csv";a.click();toast("CSV татагдлаа")}
function check(code){const evId=S.scanEv||1;const r=S.regs.find(x=>x.code==code);let cls,h,m;
 if(!r){cls="bad";h="❌ Хүчингүй тасалбар";m="Код системд бүртгэлгүй байна."}
 else if(r.ev!=evId){cls="bad";h="🚫 Өөр арга хэмжээний тасалбар";m=r.code+" · "+ev(r.ev).title+" — "+ev(evId).title+"-д хамааралгүй"}
 else if(ev(r.ev).status=="Цуцлагдсан"){cls="bad";h="❌ Арга хэмжээ цуцлагдсан";m=r.code+" хүчингүй"}
 else if(r.cancel){cls="bad";h="❌ Цуцлагдсан бүртгэл";m=r.name+" · "+r.code+" — бүртгэл цуцлагдсан тул ирц бүртгэхгүй"}
 else if(r.used){cls="warn";h="⚠ Аль хэдийн ашиглагдсан";m=r.name+" · анх уншуулсан: "+r.used}
 else{r.used=new Date().toTimeString().slice(0,5)+", "+TODAY;cls="ok";h="✅ Хүчинтэй — ирц бүртгэгдлээ";m=r.name+" ("+r.stu+")"}
 $("res").innerHTML=`<div class="result" style="background:var(--${cls}b);color:var(--${cls=='ok'?'ok':cls=='warn'?'warn':'bad'})"><h3>${h}</h3><div>${m}</div></div>`}
function msearch(q){q=q.trim().toLowerCase();if(!q)return $("mres").innerHTML="";const all=(S.attendees[1]||[]).map(a=>({stu:a[0],name:a[1],ok:a[3],a})).concat(S.regs.filter(r=>!r.cancel).map(r=>({stu:r.stu,name:r.name,ok:!!r.used,r})));
 $("mres").innerHTML=all.filter(x=>(x.stu+x.name).toLowerCase().includes(q)).map((x,i)=>`<div class="card row"><div><b>${x.name}</b><div class="meta">${x.stu}</div></div>${x.ok?'<span class="tag ok">Ирсэн</span>':`<button class="chip" onclick="this.outerHTML='<span class=&quot;tag ok&quot;>Ирсэн</span>';toast('${x.name} «гараар» тэмдэглэгээтэй бүртгэгдлээ')">Ирц тэмдэглэх</button>`}</div>`).join("")||'<p class="meta">Олдсонгүй</p>'}
$("back").onclick=back;document.querySelectorAll(".rolebtn").forEach(b=>b.onclick=()=>setRole(b.dataset.role));render();