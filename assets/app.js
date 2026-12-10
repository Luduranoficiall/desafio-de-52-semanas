"use strict";
const C=window.Desafio52,KEY="luduran.desafio52.v1",$=id=>document.getElementById(id);
const today=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");};
const brl=c=>new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"}).format(c/100);
const date=s=>new Intl.DateTimeFormat("pt-BR",{timeZone:"UTC"}).format(new Date(s+"T00:00:00Z"));
let state=null;try{state=C.cleanState(JSON.parse(localStorage.getItem(KEY)));}catch(e){state=null;}
if(!state)state={version:1,config:{start:today(),mode:"crescente",baseCents:500,incrementCents:500,goal:""},entries:{}};
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));return true;}catch(e){$("message").textContent="Eu não consegui salvar neste navegador. Exporte o CSV e libere espaço.";return false;}}
function el(tag,text,cls){const x=document.createElement(tag);if(text!==undefined)x.textContent=text;if(cls)x.className=cls;return x;}
function fill(){const c=state.config;$("goal").value=c.goal;$("start").value=c.start;$("mode").value=c.mode;$("base").value=C.decimal(c.baseCents);$("increment").value=C.decimal(c.incrementCents||500);$("incWrap").hidden=c.mode==="fixo";}
function render(){const s=C.summarize(state,today());$("cards").replaceChildren(...[["Total previsto",brl(s.plannedCents)],["Real guardado",brl(s.savedCents)],["Falta para o previsto",brl(s.remainingCents)],["Semanas guardadas",s.doneWeeks+" de 52 ("+s.weekPercent.toLocaleString("pt-BR")+"%)"],["Semana atual",s.currentWeek||"Fora do período"],["Fim da semana 52",date(s.endDate)]].map(([a,b])=>{const d=el("div",undefined,"card");d.append(el("span",a),el("b",String(b)));return d;}));
$("progress").value=s.moneyPercent;$("progress").setAttribute("aria-label","Progresso de "+s.moneyPercent+" por cento");
$("alerts").textContent=s.lateWeeks.length?"Semanas atrasadas sem marcação: "+s.lateWeeks.join(", ")+".":"Nenhuma semana vencida está sem marcação.";
$("weeks").replaceChildren(...s.rows.map(r=>{const a=el("article",undefined,"week "+r.status);a.append(el("p",r.status,"tag"),el("h3","Semana "+r.week),el("p",date(r.date)+" até "+date(r.end)),el("p","Previsto: "+brl(r.plannedCents)),el("p","Acumulado previsto: "+brl(r.plannedRunningCents)));
const lab=el("label",undefined,"check"),box=document.createElement("input");box.type="checkbox";box.checked=r.done;box.setAttribute("aria-label","Marcar semana "+r.week+" como guardada");lab.append(box,document.createTextNode("Já guardei"));a.append(lab);
const vl=el("label","Valor real guardado (R$)"),inp=document.createElement("input");inp.inputMode="decimal";inp.value=C.decimal(r.done?r.actualCents:r.plannedCents);inp.disabled=!r.done;vl.append(inp);a.append(vl);
box.addEventListener("change",()=>{if(box.checked)state.entries[r.week]={done:true,actualCents:r.plannedCents};else delete state.entries[r.week];save();render();});
inp.addEventListener("change",()=>{const v=C.moneyToCents(inp.value);if(!Number.isSafeInteger(v)||v<0||v>C.MAX_CENTS){$("message").textContent="Digite um valor real válido, sem sinal e com até dois centavos.";render();return;}state.entries[r.week]={done:true,actualCents:v};save();render();});return a;}));}
$("mode").addEventListener("change",()=>$("incWrap").hidden=$("mode").value==="fixo");
$("configForm").addEventListener("submit",e=>{e.preventDefault();const mode=$("mode").value,c={start:$("start").value,mode,baseCents:C.moneyToCents($("base").value),incrementCents:mode==="fixo"?0:C.moneyToCents($("increment").value),goal:$("goal").value.trim()};const errs=C.validateConfig(c);if(errs.length){$("message").textContent=errs.join(" ");return;}state.config=c;if(save())$("message").textContent="Configuração salva neste aparelho.";render();});
$("csv").addEventListener("click",()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([C.toCSV(state,today())],{type:"text/csv;charset=utf-8"}));a.download="desafio-de-52-semanas.csv";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),0);});
$("print").addEventListener("click",()=>window.print());
$("reset").addEventListener("click",()=>{if(!confirm("Reiniciar apaga a configuração e todas as marcações deste navegador. Continuar?"))return;localStorage.removeItem(KEY);state={version:1,config:{start:today(),mode:"crescente",baseCents:500,incrementCents:500,goal:""},entries:{}};fill();save();render();$("message").textContent="Desafio reiniciado.";});
fill();render();
