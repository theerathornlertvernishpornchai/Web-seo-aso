import"./modulepreload-polyfill-B5Qt9EMX.js";const n=[{image:"./images/og-share.webp",badge:"อัปเดตอัตโนมัติ",title:"เจ๊ฟองเบียร์งวดนี้ — ตรวจผลสลากครบทุกรางวัล",subtitle:"รางวัลที่ 1–5 เลขหน้า/ท้าย 3 ตัว เลขท้าย 2 ตัว อ้างอิงสำนักงานสลากฯ (GLO)",href:"./index.html#features"},{image:"./images/news-featured.webp",badge:"กิจกรรมความบันเทิง",title:"3 มินิเกมสุ่มตัวเลข & เช็คอินสะสมแต้ม",subtitle:"หมุนวงล้อทองคำ ขูดแผ่นทอง และจุดธูปมงคล เล่นฟรีเพื่อความบันเทิง",href:"./index.html#showcase"},{image:"./images/about-hero.webp",badge:"ข่าวสาร 3 หมวดหมู่",title:"ข่าวหวย สถิติหวย และดวง & มงคล",subtitle:"อัปเดตหัวข้อข่าวล่าสุดทุกวัน พร้อมลิงก์อ่านข่าวต้นฉบับจากสำนักข่าว",href:"./about.html"}],h=5e3,m=100;let s=0,l=0,u=!1;const d=document.getElementById("banner-slides"),o=document.getElementById("banner-dots"),b=document.getElementById("banner-progress"),c=document.getElementById("banner-prev"),r=document.getElementById("banner-next");function v(){d.innerHTML=n.map((e,t)=>`
      <a class="carousel-slide ${t===s?"active":""}" href="${e.href}">
        <img src="${e.image}" alt="${e.title}" />
        <div class="slide-caption">
          <span class="slide-badge">${e.badge}</span>
          <div class="slide-title">${e.title}</div>
          <div class="slide-sub">${e.subtitle}</div>
        </div>
      </a>
    `).join(""),o.innerHTML=n.map((e,t)=>`
      <button
        type="button"
        class="carousel-dot ${t===s?"active":""}"
        aria-label="ภาพที่ ${t+1}"
        aria-current="${t===s?"true":"false"}"
        data-slide-idx="${t}"
      ></button>
    `).join(""),o.querySelectorAll("[data-slide-idx]").forEach(e=>{e.addEventListener("click",()=>{i(Number(e.dataset.slideIdx)||0)})})}function i(e){s=(e+n.length)%n.length,l=0,b.style.width="0%",d.querySelectorAll(".carousel-slide").forEach((t,a)=>{t.classList.toggle("active",a===s)}),o.querySelectorAll(".carousel-dot").forEach((t,a)=>{t.classList.toggle("active",a===s),t.setAttribute("aria-current",a===s?"true":"false")})}c==null||c.addEventListener("click",()=>i(s-1));r==null||r.addEventListener("click",()=>i(s+1));let f=0;d.addEventListener("touchstart",e=>{var t;u=!0,f=((t=e.touches[0])==null?void 0:t.clientX)||0},{passive:!0});d.addEventListener("touchend",e=>{var g;u=!1;const a=(((g=e.changedTouches[0])==null?void 0:g.clientX)||0)-f;Math.abs(a)>36&&i(a<0?s+1:s-1)},{passive:!0});v();window.setInterval(()=>{if(u||document.visibilityState==="hidden")return;l+=m;const e=Math.min(100,l/h*100);b.style.width=`${e}%`,l>=h&&i(s+1)},m);
