// Only the sections following the cover receive decoration. Skip gallery thumbnails.
(() => {
  if (new URLSearchParams(location.search).has("tile")) return;
  const theme = document.currentScript.dataset.theme;
  const stylesheet = document.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.href = new URL("interiors.css", document.currentScript.src);
  document.head.append(stylesheet);

  const icon = {
    pearl: '<path d="M50 56C42 47 17 33 20 17C22 4 40 3 50 18C60 3 78 4 80 17C83 33 58 47 50 56Z"/><path d="M50 50C40 41 22 31 25 18Q30 1 50 24Q70 1 75 18C78 31 60 41 50 50Z" stroke-dasharray="1 4" stroke-width="3"/>',
    jade: '<path d="M7 55Q40 52 87 9"/>'+Array.from({length:6},(_,i)=>'<g transform="translate('+(23+i*10)+' '+(51-3*i-.7*i*i)+') rotate('+(-15-6*i)+')"><path d="M0 0Q-10 -9 -5 -20Q5 -10 0 0ZM0 0Q13 2 18 12Q5 12 0 0Z"/></g>').join(''),
    gazette: '<g transform="translate(50 31)">'+Array.from({length:12},(_,i)=>'<path transform="rotate('+30*i+')" d="M0 -7Q-10 -17 0 -29Q10 -17 0 -7Z"/>').join('')+'<circle r="5" fill="currentColor"/></g>',
    shinbyu: '<path d="M50 55Q22 35 50 3Q78 35 50 55ZM50 55Q18 53 18 13Q33 18 37 28M50 55Q82 53 82 13Q67 18 63 28M50 55Q14 62 3 30L21 36M50 55Q86 62 97 30L79 36M50 53Q39 37 50 23Q61 37 50 53Z"/>'
  }[theme];

  function ornament() {
    const el=document.createElement("div");
    el.className="crest";
    el.setAttribute("aria-hidden","true");
    el.innerHTML='<svg viewBox="0 0 100 64" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">'+icon+'</svg>';
    return el;
  }

  const observer = "IntersectionObserver" in window && new IntersectionObserver(entries => {
    for (const entry of entries) entry.target.classList.toggle("visible-art",entry.isIntersecting);
  }, {rootMargin:"60px"});

  for(const section of document.querySelectorAll("main > #cover ~ section")){
    section.dataset.decor=theme;
    const details=section.matches(".spread");
    const artwork=document.createElement("div");
    artwork.className="illumination";
    artwork.setAttribute("aria-hidden","true");
    for(let i=0;i<16;i++){
      const mote=document.createElement("i");
      mote.style.cssText="--edge:"+(1+(i*7)%16)+"%;--level:"+(5+(i*37)%88)+"%;--delay:-"+(i*1.73)+"s;--duration:"+(6+i%6)+"s;--diameter:"+(5+(i*3)%9)+"px";
      artwork.append(mote);
    }
    section.append(artwork);
    if(observer) observer.observe(section);
    const panel=section.querySelector(".inner,.arch,form");
    if(panel){
      const corners=document.createElement("div");
      corners.className="garnish";
      corners.setAttribute("aria-hidden","true");
      panel.append(corners);
    }
    for(const el of section.querySelectorAll(".orn,.lotus")) el.replaceWith(ornament());
    if(section.id==="reply")panel.prepend(ornament());
    if(section.id==="attire")section.querySelector("ul").after(ornament());
    if(details){
      const schedule=section.querySelector("ol");
      if(schedule) schedule.parentElement.prepend(ornament());
      const last=section.querySelector("details");
      if(last)last.parentElement.append(ornament());
    }
    if(section.matches(".end"))section.querySelector(".reveal").prepend(ornament());
  }
})();
