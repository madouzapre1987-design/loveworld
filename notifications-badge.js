(function(){

const URL="https://eqlmdozkbzkbclxqpurg.supabase.co";
const KEY="sb_publishable_F1xhDUJ3mXr_sJlklMVItA_GJlj8C4-";

async function init(){

if(!window.supabase)return;

const db=window.supabase.createClient(URL,KEY);

const bar=document.createElement("div");
bar.style="text-align:center;padding:12px";

bar.innerHTML=`
<a href="notifications.html"
style="display:inline-block;background:#fff0f5;
color:#e91e63;padding:12px 20px;
border-radius:25px;text-decoration:none;
font-weight:bold;border:2px solid #e91e63">
🔔 Mes notifications
<span id="lw-count"
style="background:red;color:white;
border-radius:50%;padding:4px 8px;
margin-left:5px;display:none">0</span>
</a>`;

const header=document.querySelector("header");

if(!header)return;

header.insertAdjacentElement("afterend",bar);

async function actualiser(){

const {data:{user}}=await db.auth.getUser();

if(!user)return;

const {count,error}=await db
.from("notifications")
.select("id",{count:"exact",head:true})
.eq("user_id",user.id)
.eq("is_read",false);

if(error)return;

const badge=document.getElementById("lw-count");

badge.textContent=count||0;
badge.style.display=count>0?"inline-block":"none";

}

await actualiser();

setInterval(actualiser,30000);

}

if(document.readyState==="loading"){
document.addEventListener("DOMContentLoaded",init);
}else{
init();
}

})();
