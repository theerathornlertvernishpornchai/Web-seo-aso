/* empty css             */const m=[{key:"home",label:"หน้าแรก",href:"./index.html"},{key:"about",label:"เกี่ยวกับเรา",href:"./about.html"},{key:"privacy",label:"ความเป็นส่วนตัว",href:"./privacy.html"},{key:"terms",label:"ข้อกำหนดการใช้งาน",href:"./terms.html"},{key:"contact",label:"ติดต่อ & ช่วยเหลือ",href:"./contact.html"}],s={menu:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',close:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6l-12 12"/></svg>'};function v(t){return`
    <header class="site-header">
      <div class="container header-inner">
        <a class="brand-link" href="./index.html">
          <img class="brand-avatar" src="./images/mascot.webp" alt="โลโก้แอป เจ๊ฟองเบียร์งวดนี้" width="44" height="44" />
          <div>
            <div class="brand-name">เจ๊ฟองเบียร์งวดนี้</div>
            <div class="brand-tagline">Jeh Fongbeer Huay Official</div>
          </div>
        </a>

        <nav class="nav-links" aria-label="เมนูหลัก">
          ${m.map(e=>`<a class="nav-link ${e.key===t?"active":""}" href="${e.href}">${e.label}</a>`).join("")}
        </nav>

        <a class="header-cta" href="./index.html#download">ดาวน์โหลดแอป</a>

        <button class="menu-toggle" id="menu-toggle" aria-label="เปิดเมนู" aria-expanded="false" type="button">
          ${s.menu}
        </button>
      </div>
      <div class="mobile-drawer" id="mobile-drawer">
        ${m.map(e=>`<a class="nav-link ${e.key===t?"active":""}" href="${e.href}">${e.label}</a>`).join("")}
      </div>
    </header>
  `}function p(){return`
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-col">
            <a class="brand-link" href="./index.html" style="margin-bottom:12px;">
              <img class="brand-avatar" src="./images/mascot.webp" alt="เจ๊ฟองเบียร์งวดนี้" width="44" height="44" loading="lazy" />
              <div>
                <div class="brand-name">เจ๊ฟองเบียร์งวดนี้</div>
                <div class="brand-tagline">ตรวจผลสลาก • กิจกรรม • ข่าวสาร</div>
              </div>
            </a>
            <p style="font-size:13.5px;color:var(--muted);max-width:340px;">
              แอปพลิเคชันสำหรับตรวจผลสลากกินแบ่งรัฐบาล ข่าวสาร และมินิเกมสุ่มตัวเลขเพื่อความบันเทิง ออกแบบให้ใช้งานง่าย รวดเร็ว และเคารพความเป็นส่วนตัวของผู้ใช้งาน
            </p>
          </div>

          <div class="footer-col">
            <h4>เมนูเว็บไซต์</h4>
            <ul>
              <li><a href="./index.html">หน้าแรก</a></li>
              <li><a href="./index.html#features">ฟีเจอร์หลัก</a></li>
              <li><a href="./index.html#showcase">ตัวอย่างหน้าจอแอป</a></li>
              <li><a href="./index.html#faq">คำถามที่พบบ่อย (FAQ)</a></li>
              <li><a href="./about.html">เกี่ยวกับเรา (About Us)</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>ข้อมูลทางกฎหมาย & ช่วยเหลือ</h4>
            <ul>
              <li><a href="./privacy.html">นโยบายความเป็นส่วนตัว (Privacy Policy)</a></li>
              <li><a href="./terms.html">ข้อกำหนดและเงื่อนไข (Terms &amp; Conditions)</a></li>
              <li><a href="./contact.html">ติดต่อผู้พัฒนา &amp; แจ้งปัญหา (Support)</a></li>
              <li><a href="https://www.glo.or.th" target="_blank" rel="noopener noreferrer">สำนักงานสลากกินแบ่งรัฐบาล (GLO)</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-disclaimer">
          <strong>ข้อจำกัดความรับผิดชอบ:</strong> แอปพลิเคชัน <strong>เจ๊ฟองเบียร์งวดนี้ (Jeh Fongbeer Huay)</strong> พัฒนาขึ้นโดยอิสระ
          <strong>ไม่ได้เป็นแอปพลิเคชันของหน่วยงานรัฐบาล และไม่มีส่วนเกี่ยวข้องหรือได้รับการรับรองจากสำนักงานสลากกินแบ่งรัฐบาล (GLO)</strong>
          ข้อมูลผลสลากอ้างอิงจากแหล่งข้อมูลสาธารณะของสำนักงานสลากกินแบ่งรัฐบาล (<a href="https://www.glo.or.th" target="_blank" rel="noopener noreferrer" style="color:var(--gold);text-decoration:underline;">www.glo.or.th</a>)
          ทั้งนี้ แอปไม่มีบริการซื้อ-ขายสลาก ไม่มีการพนันด้วยเงินจริง และกิจกรรมมินิเกมสุ่มตัวเลขจัดทำขึ้นเพื่อความบันเทิงเท่านั้น ไม่สามารถรับประกันผลการออกรางวัลใดๆ ได้
        </div>

        <div class="footer-bottom">
          <span>&copy; ${new Date().getFullYear()} Jeh Fongbeer Huay. All rights reserved.</span>
          <span>Apple Inc. และ Google LLC ไม่มีส่วนเกี่ยวข้องหรือเป็นผู้สนับสนุนกิจกรรมภายในแอป</span>
        </div>
      </div>
    </footer>
  `}function b(t){const e=document.getElementById("site-header-slot"),a=document.getElementById("site-footer-slot");e&&(e.innerHTML=v(t)),a&&(a.innerHTML=p());const o=document.getElementById("menu-toggle"),n=document.getElementById("mobile-drawer");o&&n&&o.addEventListener("click",()=>{const r=n.classList.toggle("open");o.setAttribute("aria-expanded",String(r)),o.innerHTML=r?s.close:s.menu})}function y(){const t=document.querySelectorAll(".reveal");if(!("IntersectionObserver"in window)){t.forEach(a=>a.classList.add("is-visible"));return}const e=new IntersectionObserver(a=>{a.forEach(o=>{o.isIntersecting&&(o.target.classList.add("is-visible"),e.unobserve(o.target))})},{threshold:.12});t.forEach(a=>e.observe(a))}const w=document.body.dataset.page||"home";b(w);y();const i=document.getElementById("hero-mockup-img"),l=document.querySelectorAll("[data-mockup-src]");i&&l.length>0&&l.forEach(t=>{t.addEventListener("click",()=>{l.forEach(o=>o.classList.remove("active")),t.classList.add("active");const e=t.dataset.mockupSrc,a=t.dataset.mockupAlt;e&&(i.src=e),a&&(i.alt=a)})});document.querySelectorAll(".faq-trigger").forEach(t=>{t.addEventListener("click",()=>{const e=t.closest(".faq-item");if(!e)return;const a=e.classList.toggle("open");t.setAttribute("aria-expanded",String(a))})});const u=document.getElementById("support-form");u&&u.addEventListener("submit",t=>{var c,d,h;t.preventDefault();const e=((c=document.getElementById("contact-topic"))==null?void 0:c.value)||"สอบถามทั่วไป",a=((d=document.getElementById("contact-name"))==null?void 0:d.value.trim())||"",o=((h=document.getElementById("contact-message"))==null?void 0:h.value.trim())||"",n=document.getElementById("contact-status");if(!o){n&&(n.textContent="กรุณากรอกรายละเอียดข้อความก่อนส่งครับ");return}const r=e.includes("ข้อมูลส่วนบุคคล")?"privacy@jehfongbeerhuay.app":"support@jehfongbeerhuay.app",g=encodeURIComponent(`[เจ๊ฟองเบียร์งวดนี้] ${e}${a?` - ${a}`:""}`),f=encodeURIComponent(`ชื่อผู้ติดต่อ: ${a||"-"}
หัวข้อ: ${e}

รายละเอียด:
${o}`);window.location.href=`mailto:${r}?subject=${g}&body=${f}`,n&&(n.textContent=`เปิดแอปอีเมลเพื่อส่งข้อความไปยัง ${r} เรียบร้อยแล้วครับ`)});
