{
const pages=[["index.html","About"],["research.html","Research"],["writing.html","Policy writing"],["rear-econ.html","REAR Econ"],["poetry.html","Poetry"],["now.html","Now"]];
const here=location.pathname.split("/").pop()||"index.html";
const root=document.documentElement;

document.getElementById("top").innerHTML=`<header class="site"><div class="wrap"><a class="name" href="index.html">Prajjwal Dhungana</a><button id="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav">${pages.map(([h,l])=>`<a href="${h}"${h===here?' class="on" aria-current="page"':""}>${l}</a>`).join("")}</nav></div></header>`;
document.getElementById("bottom").innerHTML=`<footer class="site"><div class="wrap"><span>© 2026 Prajjwal Dhungana</span><span><a href="https://github.com/prajjwaldhungana02-sketch">GitHub</a> · <a href="https://www.linkedin.com/in/pradhu99/">LinkedIn</a></span></div></footer>`;
const mb=document.getElementById("menu"),nv=document.getElementById("nav");
mb.addEventListener("click",()=>{const o=mb.getAttribute("aria-expanded")!=="true";mb.setAttribute("aria-expanded",o);nv.classList.toggle("open",o);mb.textContent=o?"Close":"Menu"});
}
