"use strict";const C=require("../assets/core.js"),fs=require("fs"),path=require("path");let n=0,f=0;function t(name,fn){n++;try{fn();console.log("ok",n,name)}catch(e){f++;console.error("FALHOU",n,name,e.message)}}function eq(a,b){if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify(a)+" != "+JSON.stringify(b))}
const st=(o={})=>({version:1,config:{start:"2026-12-28",mode:"crescente",baseCents:500,incrementCents:500,goal:'Reserva "família"; teste',...o},entries:{}});
t("52 semanas",()=>eq(C.plan(st(),"2026-12-28").length,52));
t("soma crescente 5",()=>eq(C.summarize(st(),"2026-12-28").plannedCents,689000));
t("primeira e última crescente",()=>{const r=C.plan(st());eq([r[0].plannedCents,r[51].plannedCents],[500,26000])});
t("base diferente do incremento",()=>eq(C.summarize(st({baseCents:1000,incrementCents:250}),"2026-12-28").plannedCents,52*1000+250*1326));
t("fixo",()=>eq(C.summarize(st({mode:"fixo",baseCents:1234,incrementCents:0}),"2026-12-28").plannedCents,64168));
t("virada de ano",()=>{const r=C.plan(st());eq([r[0].end,r[1].date],["2027-01-03","2027-01-04"])});
t("ano bissexto",()=>eq(C.addDays("2028-02-28",1),"2028-02-29"));
t("data impossível",()=>eq(C.validDate("2026-02-30"),false));
t("semana atual",()=>eq(C.summarize(st(),"2027-01-04").currentWeek,2));
t("antes e depois sem atual",()=>eq([C.summarize(st(),"2026-12-27").currentWeek,C.summarize(st(),"2030-01-01").currentWeek],[null,null]));
t("atrasadas exclui marcada",()=>{const s=st();s.entries={1:{done:true,actualCents:700}};eq(C.summarize(s,"2027-01-18").lateWeeks,[2,3])});
t("valor real e progresso",()=>{const s=st({mode:"fixo",baseCents:1000,incrementCents:0});s.entries={1:{done:true,actualCents:1300},2:{done:true,actualCents:700}};const x=C.summarize(s,"2026-12-28");eq([x.savedCents,x.doneWeeks,x.weekPercent,x.moneyPercent],[2000,2,3.8,3.8])});
t("excesso com teto visual",()=>{const s=st({mode:"fixo",baseCents:100,incrementCents:0});s.entries={1:{done:true,actualCents:99999}};eq(C.summarize(s,"2026-12-28").moneyPercent,100)});
t("persistência limpa entradas ruins",()=>{const s=st();s.entries={1:{done:true,actualCents:500},53:{done:true,actualCents:1},2:{done:true,actualCents:-1}};eq(C.cleanState(JSON.parse(JSON.stringify(s))).entries,{"1":{done:true,actualCents:500}})});
t("validação",()=>{if(!C.validateConfig({start:"x",mode:"crescente",baseCents:0,incrementCents:0,goal:""}).length)throw Error("aceitou")});
t("moeda",()=>eq([C.moneyToCents("29,90"),C.moneyToCents("5"),Number.isNaN(C.moneyToCents("1,234")),Number.isNaN(C.moneyToCents("-2"))],[2990,500,true,true]));
t("CSV escapado e 53 linhas",()=>{const s=st();s.entries={1:{done:true,actualCents:550}};const c=C.toCSV(s,"2026-12-28");eq(c.trim().split("\r\n").length,53);if(!c.includes('""família""')||!c.includes('"5,50"'))throw Error(c.slice(0,300))});
const root=path.join(__dirname,"..");function all(d){return fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?all(path.join(d,e.name)):[path.join(d,e.name)])}
const files=all(root).filter(p=>!p.endsWith("test.js")),text=files.map(p=>fs.readFileSync(p,"utf8")).join("\n");
t("preço e conversões",()=>{for(const x of["A partir de R$ 29,90","from US$ 6","desde € 5"])if(!text.includes(x))throw Error(x)});
t("WhatsApp e CNPJ",()=>{for(const x of["https://wa.me/5512996262600","65.222.435/0001-26"])if(!text.includes(x))throw Error(x)});
t("zero travessões",()=>{if(/[\u2014\u2013]/.test(text))throw Error("travessão")});
t("CSP e sem rede",()=>{const h=fs.readFileSync(path.join(root,"index.html"),"utf8");if(!h.includes("connect-src 'none'")||/fetch\(|XMLHttpRequest/.test(text))throw Error("rede")});
t("sem promessa de rendimento",()=>{if(!text.includes("não prometo rendimento"))throw Error("aviso")});
t("confirmação e localStorage",()=>{if(!text.includes("confirm(")||!text.includes("localStorage"))throw Error("fluxo")});
t("rótulos e campos sem sobreposição",()=>{const css=fs.readFileSync(path.join(root,"assets/style.css"),"utf8");for(const x of["label{display:grid;gap:6px;font-weight:650;min-width:0","input,select,button{width:100%;min-width:0;max-width:100%","minmax(min(220px,100%),1fr)"])if(!css.includes(x))throw Error(x)});
console.log(`${n-f}/${n} testes aprovados`);process.exit(f?1:0);
