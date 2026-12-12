const input=document.getElementById("medicineSearch");
const results=document.getElementById("searchResults");
function sendEnquiry(){const name=input.value.trim();if(!name){results.textContent="Please enter a medicine or product name.";input.focus();return;}const message="Hello Arun Medicals, I would like to check the availability of "+name+". Please let me know.";window.open("https://wa.me/917607790469?text="+encodeURIComponent(message),"_blank","noopener");}
document.getElementById("searchButton").addEventListener("click",sendEnquiry);
input.addEventListener("keydown",event=>{if(event.key==="Enter")sendEnquiry();});
document.getElementById("year").textContent=new Date().getFullYear();
const menu=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.textContent=open?"×":"☰";});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.textContent="☰";}));
