document.addEventListener("DOMContentLoaded",()=>{
const links=document.querySelectorAll("nav a");
const allSections=document.querySelectorAll("section");

links.forEach(link=>{
  link.addEventListener("click",(e)=>{
    e.preventDefault();
    const targetId=link.getAttribute("href").slice(1);

    if(targetId==="Login"){
      allSections.forEach(sec=>{
        sec.style.display=(sec.id==="Login") ? "block":"none";
      });
    }else{
      allSections.forEach(sec=>{
        sec.style.display=(sec.id==="Login")? "none":"flex";
      });
      const target=document.getElementById(targetId);
      if(target) target.scrollIntoView({behavior: "smooth"});
    }
  });
});
function observeAnimate(el,keyframesName){
  if(!el) return;

  el.style.opacity="0";
  el.style.animation="none";

  const io=new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
      if(entry.isIntersecting){
        entry.target.style.animation="none";
        entry.target.offsetWidth;
        entry.target.style.animation=`${keyframesName} 4s ease-out forwards`;
      }else{
        entry.target.style.animation="none";
        entry.target.style.opacity="0";
      }
    });
  },{threshold: 0.2});
  io.observe(el);
}
observeAnimate(document.querySelector(".center_div"), "slideLeft");
observeAnimate(document.querySelector(".Right_section"),"slideRight");

})


function showSection(id){
    const sections=document.querySelectorAll("section");
    const target=document.getElementById(id);
    if(!target) return;
    sections.forEach(sec=> sec.classList.remove("active"));
    target.classList.add("active");
}

let btnGM=document.querySelector(".btnGM");

btnGM.addEventListener("click",()=>{
  alert("Please filled the form")
})