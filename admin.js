if(sessionStorage.getItem("db24_admin")!=="yes")location.replace("login.html");
let items=JSON.parse(localStorage.getItem("db24_news")||"null")||[];
const $=s=>document.querySelector(s);const fields=["title","enTitle","category","enCategory","summary","enSummary","body","enBody","image"];
function save(){localStorage.setItem("db24_news",JSON.stringify(items));render()}
function clearForm(){$("#newsForm").reset();$("#editId").value=""}
function render(){$("#adminNews").innerHTML=items.map(n=>`<div class="admin-item"><span>${n.title}</span><span><button onclick="editNews(${n.id})">সম্পাদনা</button> <button onclick="deleteNews(${n.id})">মুছুন</button></span></div>`).join("")||"<p>এখনো কোনো সংবাদ নেই।</p>"}
window.editNews=id=>{let n=items.find(x=>x.id===id);if(!n)return;$("#editId").value=id;fields.forEach(k=>$("#"+k).value=n[k]||"");$("#featured").checked=!!n.featured;window.scrollTo({top:0,behavior:"smooth"})};
window.deleteNews=id=>{if(confirm("এই সংবাদটি মুছে ফেলবেন?")){items=items.filter(n=>n.id!==id);save()}};
$("#newsForm").addEventListener("submit",e=>{e.preventDefault();let id=Number($("#editId").value);let obj={id:id||Date.now(),date:new Date().toISOString(),featured:$("#featured").checked};fields.forEach(k=>obj[k]=$("#"+k).value.trim());if(id){let i=items.findIndex(n=>n.id===id);items[i]={...items[i],...obj}}else items.unshift(obj);save();clearForm();alert("সংবাদ সংরক্ষণ হয়েছে।")});
$("#cancelEdit").onclick=clearForm;$("#logout").onclick=()=>{sessionStorage.removeItem("db24_admin");location.href="login.html"};render();
