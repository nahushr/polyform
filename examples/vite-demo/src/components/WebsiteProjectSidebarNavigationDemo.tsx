import { useState } from "react";
import { type WebsiteProject, WebsiteProjectEditor } from "@simplishelf/polyform";
import websiteProjectSidebarStyles from "../styles/WebsiteProjectSidebarDemo.module.scss";

const storefrontProject: WebsiteProject = {
  folders: ["assets", "components", "data", "pages", "scripts", "styles"],
  files: [
    {
      path: "index.html",
      contentEncoding: "UTF-8",
      contentType: "text/html",
      content: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="{{PRIMARY_COLOR}}" />
    <title>{{STORE_NAME}} · Outdoor essentials</title>
    <link rel="stylesheet" href="/styles/site.css" />
  </head>
  <body>
    <header class="site-header">
      <a class="brand" href="/" aria-label="{{STORE_NAME}} home"><img src="{{STORE_LOGO}}" alt="{{STORE_NAME}} logo" /></a>
      <nav aria-label="Store navigation"><a href="/products">Shop</a><a href="/pages/our-story.html">Our story</a><a href="/pages/contact.html">Contact</a></nav>
      <a class="bag" href="/cart">Bag <span>02</span></a>
    </header>
    <main>
      <section class="hero">
        <p class="eyebrow">Built for the long way round</p>
        <h1>Outside is<br /><em>always open.</em></h1>
        <p class="hero-copy">Thoughtful layers and trail-ready gear, made for whatever the day becomes.</p>
        <a class="button" href="/products">Explore the collection <span aria-hidden="true">↗</span></a>
        <div class="hero-stamp">FIELD<br />NOTES<br /><b>№ 04</b></div>
      </section>
      <section class="collection">
        <div><p class="eyebrow">A considered kit</p><h2>Go a little further.</h2></div>
        <div class="product-grid">
          <article><div class="product-art product-art-one">01</div><h3>Trail Shell Jacket</h3><p>Weather ready · $228</p></article>
          <article><div class="product-art product-art-two">02</div><h3>Ridge Hiker Pack</h3><p>Made to roam · $148</p></article>
          <article><div class="product-art product-art-three">03</div><h3>Summit Insulated Vest</h3><p>Layer lightly · $176</p></article>
        </div>
      </section>
    </main>
    <footer><span>{{STORE_NAME}}</span><span>Good gear. More outside.</span></footer>
    <script src="/scripts/site.js"></script>
  </body>
</html>`,
    },
    {
      path: "styles/site.css",
      contentEncoding: "UTF-8",
      contentType: "text/css",
      content: `:root{font-family:Inter,Arial,sans-serif;color:#1b2822;background:#f6f5f0}*{box-sizing:border-box}body{margin:0}.site-header{height:78px;display:flex;align-items:center;justify-content:space-between;padding:0 6vw;border-bottom:1px solid #dcded6;background:#f6f5f0}.brand img{width:170px;max-height:42px;object-fit:contain}.site-header nav{display:flex;gap:34px}.site-header a,footer{color:#253a30;text-decoration:none;font-size:12px;letter-spacing:.1em;text-transform:uppercase}.bag span{padding:6px 8px;border-radius:50%;background:#e5eadf}.hero{position:relative;min-height:490px;padding:70px 10vw 66px;background:linear-gradient(112deg,#dce7d6 0%,#edf0e8 52%,#d9e1d7 100%);overflow:hidden}.eyebrow{font-size:10px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:#4c6a57}.hero h1{margin:20px 0 16px;font-family:Georgia,serif;font-size:clamp(48px,7vw,88px);font-weight:400;line-height:.93;letter-spacing:-.055em}.hero h1 em{color:#496b55}.hero-copy{max-width:370px;color:#56665c;line-height:1.7}.button{display:inline-flex;margin-top:18px;padding:14px 18px;background:{{PRIMARY_COLOR}};color:white;text-decoration:none;font-size:11px;font-weight:700;letter-spacing:.08em}.button span{margin-left:28px}.hero-stamp{position:absolute;right:10vw;bottom:52px;color:#496b55;font:700 11px/1.5 Arial,sans-serif;letter-spacing:.18em;transform:rotate(-8deg)}.hero-stamp b{font-family:Georgia,serif;font-size:17px}.collection{padding:62px 8vw 70px}.collection h2{margin:10px 0 26px;font:400 clamp(32px,4vw,48px)/1 Georgia,serif;letter-spacing:-.04em}.product-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.product-art{display:grid;place-items:center;min-height:210px;color:#f2f3ed;font:italic 52px Georgia,serif}.product-art-one{background:linear-gradient(145deg,#738a72,#b7c2ae)}.product-art-two{background:linear-gradient(145deg,#777d6e,#b9a987)}.product-art-three{background:linear-gradient(145deg,#52685a,#a9b4a5)}.product-grid h3{margin:13px 0 4px;font-size:13px}.product-grid p{margin:0;color:#748078;font-size:11px}footer{display:flex;justify-content:space-between;padding:22px 8vw;border-top:1px solid #dcded6;font-size:10px}@media(max-width:620px){.site-header{padding:0 20px}.site-header nav{display:none}.hero{min-height:430px;padding:62px 24px}.hero-stamp{right:24px;bottom:26px}.collection{padding:46px 20px}.product-grid{grid-template-columns:1fr 1fr}.product-grid article:last-child{display:none}footer{padding:18px 20px;gap:16px;flex-wrap:wrap}}`,
    },
    {
      path: "scripts/site.js",
      contentEncoding: "UTF-8",
      contentType: "text/javascript",
      content: `document.querySelectorAll('a[href^="/"]').forEach(link=>link.addEventListener('click',()=>{link.dataset.navigationRequested='true'}));`,
    },
  ],
};

const storefrontPreviewValues: Record<string, string> = {
    STORE_NAME: "Northstar Outfitters",
    STORE_LOGO: "https://placehold.co/340x90/f6f5f0/253a30?text=NORTHSTAR+OUTDOOR",
    PRIMARY_COLOR: "#496b55",
  };

export function WebsiteProjectSidebarNavigationDemo() {
  const [project, setProject] = useState<WebsiteProject>(storefrontProject);
  return (
    <div className={websiteProjectSidebarStyles.sidebarPreview}>
      <WebsiteProjectEditor
        value={project}
        previewValues={storefrontPreviewValues}
        onChange={setProject}
      />
    </div>
  );
}
