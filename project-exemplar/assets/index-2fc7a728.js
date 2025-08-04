(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const n of r)if(n.type==="childList")for(const c of n.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&o(c)}).observe(document,{childList:!0,subtree:!0});function a(r){const n={};return r.integrity&&(n.integrity=r.integrity),r.referrerPolicy&&(n.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?n.credentials="include":r.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function o(r){if(r.ep)return;r.ep=!0;const n=a(r);fetch(r.href,n)}})();let d;const P=new Uint8Array(16);function E(){if(!d&&(d=typeof crypto<"u"&&crypto.getRandomValues&&crypto.getRandomValues.bind(crypto),!d))throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");return d(P)}const l=[];for(let e=0;e<256;++e)l.push((e+256).toString(16).slice(1));function w(e,t=0){return l[e[t+0]]+l[e[t+1]]+l[e[t+2]]+l[e[t+3]]+"-"+l[e[t+4]]+l[e[t+5]]+"-"+l[e[t+6]]+l[e[t+7]]+"-"+l[e[t+8]]+l[e[t+9]]+"-"+l[e[t+10]]+l[e[t+11]]+l[e[t+12]]+l[e[t+13]]+l[e[t+14]]+l[e[t+15]]}const C=typeof crypto<"u"&&crypto.randomUUID&&crypto.randomUUID.bind(crypto),g={randomUUID:C};function x(e,t,a){if(g.randomUUID&&!t&&!e)return g.randomUUID();e=e||{};const o=e.random||(e.rng||E)();if(o[6]=o[6]&15|64,o[8]=o[8]&63|128,t){a=a||0;for(let r=0;r<16;++r)t[a+r]=o[r];return t}return w(o)}const L=[{uuid:"5affd4e4-418d-4b62-beeb-1c0f7aaff753",title:"Marcy",colors:["#c92929","#2f5a8b","#327a5f"],temperature:"neutral"},{uuid:"32521ef4-d64c-4906-b06d-f3d0d6b16e0f",title:"Sleek and Modern",colors:["#3A5199","#2F2E33","#D5D6D2"],temperature:"cool"},{uuid:"8b144d62-faa7-4226-87e1-096d7c1bedc7",title:"Winter Reds",colors:["#A10115","#C0B2B5","#600A0A"],temperature:"warm"}],y="palettes",h=(e,t)=>{localStorage.setItem(e,JSON.stringify(t))},S=e=>{try{return JSON.parse(localStorage.getItem(e))}catch(t){return console.error(t),null}},s=()=>S(y)||[],v=e=>{h(y,e)},T=()=>{s().length||h(y,L)},D=e=>{const t=s().filter(a=>a.uuid!==e);v(t)},I=({title:e,color1:t,color2:a,color3:o,temperature:r})=>{const n={uuid:x(),title:e,colors:[t,a,o],temperature:r};v([n,...s()])},U=(e,t)=>{if(!navigator.clipboard)return alert("Your browser does not support the Clipboard API");navigator.clipboard.writeText(e).then(()=>{t.textContent="Copied hex!",setTimeout(()=>t.textContent=`Copy ${e}`,1e3)}).catch(alert)},A=()=>{const a=`
    <main>
      <h1>Palette Picker</h1>
      <form id="add-palette" aria-labelledby="form-heading">
        <h2 id="form-heading">Add a Palette</h2>
        <div>
          <label for="title">Palette Title:</label>
          <input id="title" type="text" name="title" required />
        </div>
        ${["#929292","#2F5A8B","#327A5F"].map((o,r)=>{const n=r+1;return`<div>
      <label for="color${n}">Color #${n}</label>
      <input id="color${n}" type="color" name="color${n}" value="${o}" />
    </div>`}).join("")}
        <fieldset>
          <legend>Temperature</legend>
          <input id="warm" type="radio" name="temperature" value="warm" />
          <label for="warm">Warm</label>
          <input id="neutral" type="radio" name="temperature" value="neutral" checked />
          <label for="neutral">Neutral</label>
          <input id="cool" type="radio" name="temperature" value="cool" />
          <label for="cool">Cool</label>
        </fieldset>

        <button>Create the palette</button>
      </form>
      <section aria-labelledby="palettes-heading">
        <h2 id="palettes-heading">Palettes</h2>
        <ul id="palettes"></ul>
      </section>
    </main>
  `;return document.querySelector("#app").innerHTML=a,{paletteUl:document.querySelector("#palettes"),addPaletteForm:document.querySelector("#add-palette")}},$=e=>t=>{const{title:a,colors:o,temperature:r,uuid:n}=t,c=document.createElement("li"),f=document.createElement("h3"),u=document.createElement("div"),p=document.createElement("p"),i=document.createElement("button");c.className="palette",f.textContent=a,u.className="preview-container",p.textContent=r,p.classList.add(r,"temperature"),i.textContent="Delete Palette",i.className="delete-palette",i.dataset.uuid=n,o.forEach(m=>{u.innerHTML+=`
    <div class="color-preview" style="background: ${m}">
      <p><span class="white">Text </span> <span class="black">Example</span></p>
    </div>
    <button class="copy-color" data-color=${m}> Copy ${m}</button>
    `}),c.append(f,u,i,p),e.append(c)},b=e=>{e.innerHTML="",s().forEach($(e))};const N=()=>{T();const{paletteUl:e,addPaletteForm:t}=A();b(e),t.addEventListener("submit",a=>{a.preventDefault(),I(Object.fromEntries(new FormData(a.target))),b(e),a.target.reset()}),e.addEventListener("click",a=>{const o=a.target;o.matches(".copy-color")?U(o.dataset.color,o):o.matches(".delete-palette")&&(D(o.dataset.uuid),o.closest(".palette").remove())})};N();
