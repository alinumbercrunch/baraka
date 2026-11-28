/* Baraka — the phone menu. One button opens the header links; Escape, or the button
   again, closes them. Without this script the button does nothing, so it is only
   shown where the links are hidden, and the footer carries the same links. */
(function(){
  const bar=document.querySelector(".bar");
  const menu=bar && bar.querySelector(".menu");
  if(!menu) return;
  function set(open){
    bar.toggleAttribute("data-open",open);
    menu.setAttribute("aria-expanded",String(open));
    menu.textContent=open?"とじる":"メニュー";
  }
  menu.addEventListener("click",()=>set(!bar.hasAttribute("data-open")));
  document.addEventListener("keydown",e=>{ if(e.key==="Escape") set(false) });
})();
