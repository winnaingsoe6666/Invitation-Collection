// A bare template URL is the guest-facing page.
const mode = new URLSearchParams(location.search);
if (mode.has("tile") && window.self !== window.top) {
  const css = document.createElement("style");
  css.textContent = `
 html, body {overflow:hidden;}
 main > :not(:first-child),.stage>.open,.hero>.open,.paper>.open{display:none}
 main>.stage,main>.hero{padding:0;gap:0;min-height:100svh}
 .stage{--w:80vw}
 .stage .paper:has(img[src="pocket.webp"]){width:78vw}
 .hero .card{width:88vw}
 `;
  document.head.append(css);
} else if (mode.has("preview")) {
  const back = document.createElement("a");
  back.href = "../";
  back.textContent = "All templates";
  back.lang = "en";
  back.style.cssText =
    "position:fixed;top:max(12px,env(safe-area-inset-top));left:14px;z-index:10;font:14px/1.4 Georgia,serif;background:#fffcf4f5;color:#284437;border:1px solid #b7a480;border-radius:24px;text-decoration:none;padding:10px 16px;box-shadow:0 2px 10px #25251c20";
  document.body.append(back);
}
