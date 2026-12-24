{
const pages=[["index.html","About"],["research.html","Research"],["writing.html","Policy writing"],["rear-econ.html","REAR Econ"],["poetry.html","Poetry"],["now.html","Now"]];
const here=location.pathname.split("/").pop()||"index.html";
const root=document.documentElement;
try{const t=localStorage.getItem("theme");if(t)root.dataset.theme=t}catch(e){}
const isDark=()=>root.dataset.theme?root.dataset.theme==="dark":matchMedia("(prefers-color-scheme: dark)").matches;
document.getElementById("top").innerHTML=`<header class="site"><div class="wrap"><a class="name" href="index.html">Prajjwal Dhungana</a><nav>${pages.map(([h,l])=>`<a href="${h}"${h===here?' class="on" aria-current="page"':""}>${l}</a>`).join("")}<button id="theme" type="button"></button></nav></div></header>`;
document.getElementById("bottom").innerHTML=`<footer class="site"><div class="wrap"><span>© 2026 Prajjwal Dhungana</span><span><a href="https://github.com/prajjwaldhungana02-sketch">GitHub</a> · <a href="https://www.linkedin.com/in/pradhu99/">LinkedIn</a></span></div></footer>`;
const tb=document.getElementById("theme");
const label=()=>tb.textContent=isDark()?"Light mode":"Dark mode";label();
tb.addEventListener("click",()=>{root.dataset.theme=isDark()?"light":"dark";try{localStorage.setItem("theme",root.dataset.theme)}catch(e){}label()});
}
