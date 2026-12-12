const catalogue = [
  {name:"Paracetamol 650 mg",category:"Pain relief"},
  {name:"Cetirizine 10 mg",category:"Allergy care"},
  {name:"ORS Sachet",category:"Hydration"},
  {name:"Antiseptic Liquid",category:"First aid"},
  {name:"Vitamin C Tablets",category:"Wellness"},
  {name:"Digital Thermometer",category:"Healthcare device"}
];
const searchInput=document.getElementById("medicineSearch");
const results=document.getElementById("searchResults");
function searchMedicines(){
  const q=searchInput.value.trim().toLowerCase();
  if(!q){results.innerHTML='<div class="result-item"><span>Please enter a medicine or product name.</span></div>';return;}
  const matches=catalogue.filter(item=>item.name.toLowerCase().includes(q)||item.category.toLowerCase().includes(q));
  if(!matches.length){results.innerHTML='<div class="result-item"><span>No sample match found. Ask the pharmacy directly.</span><a href="https://wa.me/917607790469?text='+encodeURIComponent('Hello Arun Medicals, please help me check availability of: '+searchInput.value.trim())+'" target="_blank" rel="noopener">Enquire ↗</a></div>';return;}
  results.innerHTML=matches.map(item=>'<div class="result-item"><span><b>'+item.name+'</b><br><small>'+item.category+' · Sample catalogue item</small></span><a href="https://wa.me/917607790469?text='+encodeURIComponent('Hello Arun Medicals, is '+item.name+' available?')+'" target="_blank" rel="noopener">Check availability ↗</a></div>').join('');
}
document.getElementById("searchButton").addEventListener("click",searchMedicines);
searchInput.addEventListener("keydown",e=>{if(e.key==="Enter")searchMedicines();});
document.getElementById("year").textContent=new Date().getFullYear();
const toggle=document.querySelector(".menu-toggle");
const nav=document.querySelector(".site-header nav");
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"×":"☰";});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.textContent="☰";}));