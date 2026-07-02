document.addEventListener("DOMContentLoaded",()=>{

const intro=document.getElementById("intro");
const invitation=document.getElementById("invitation");
const openBtn=document.getElementById("openInvitation");

if(invitation) invitation.style.display="none";

openBtn?.addEventListener("click",()=>{
  intro.style.transition="opacity .9s ease";
  intro.style.opacity="0";
  setTimeout(()=>{
    intro.style.display="none";
    invitation.style.display="block";
    invitation.animate(
      [{opacity:0,transform:"translateY(25px)"},{opacity:1,transform:"translateY(0)"}],
      {duration:900,easing:"ease-out",fill:"forwards"}
    );
  },900);
});

const target=new Date("2026-08-29T21:00:00");

function updateCountdown(){
  const now=new Date();
  let diff=target-now;
  if(diff<0) diff=0;
  const d=Math.floor(diff/86400000);
  const h=Math.floor(diff%86400000/3600000);
  const m=Math.floor(diff%3600000/60000);
  const s=Math.floor(diff%60000/1000);

  [["days",d],["hours",h],["minutes",m],["seconds",s]].forEach(([id,v])=>{
    const el=document.getElementById(id);
    if(el) el.textContent=String(v).padStart(2,"0");
  });
}
updateCountdown();
setInterval(updateCountdown,1000);

document.getElementById("copyAlias")?.addEventListener("click",async()=>{
  const txt=document.getElementById("aliasText").textContent.trim();
  try{
    await navigator.clipboard.writeText(txt);
    alert("Alias copiado.");
  }catch{
    alert("No se pudo copiar el alias.");
  }
});

document.getElementById("calendarButton")?.addEventListener("click",()=>{
const ics=`BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
SUMMARY:Mis XV - Nina
DTSTART:20260830T000000Z
DTEND:20260830T050000Z
LOCATION:Salón La Magnolia
DESCRIPTION:Mis XV de Nina
END:VEVENT
END:VCALENDAR`;
const blob=new Blob([ics],{type:"text/calendar"});
const a=document.createElement("a");
a.href=URL.createObjectURL(blob);
a.download="Nina-XV.ics";
a.click();
URL.revokeObjectURL(a.href);
});

});