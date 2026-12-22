import"./modulepreload-polyfill-B5Qt9EMX.js";/* empty css             */const A=["*"],T={status:"active",mode:"disclaimer",version:"1.0.0",disclaimer:{enabled:!0,title:"ข้อชี้แจงสำคัญก่อนเข้าใช้งาน",message:`แอปพลิเคชัน เจ๊ฟองเบียร์งวดนี้ (Jeh Fongbeer Huay) พัฒนาขึ้นโดยนักพัฒนาอิสระ ไม่ได้เป็นแอปพลิเคชันทางการของรัฐบาล และไม่มีส่วนเกี่ยวข้องหรือได้รับการรับรองจากสำนักงานสลากกินแบ่งรัฐบาล (GLO)

ข้อมูลผลสลากกินแบ่งรัฐบาลอ้างอิงจากแหล่งข้อมูลสาธารณะของสำนักงานสลากกินแบ่งรัฐบาล (www.glo.or.th) กรุณาตรวจสอบผลรางวัลกับประกาศทางการอีกครั้งก่อนดำเนินการขึ้นเงินรางวัล

กิจกรรมมินิเกมสุ่มตัวเลข (หมุนวงล้อ ขูดแผ่นทอง จุดธูป) และแต้มสะสมในแอปจัดทำขึ้นเพื่อความบันเทิงเท่านั้น ไม่มีการพนันหรือซื้อขายเงินจริง และไม่สามารถรับประกันผลการออกรางวัลใดๆ ได้`,buttonText:"รับทราบและเข้าใช้งาน",sourceUrl:"https://www.glo.or.th",privacyUrl:"https://xn--72cb9csrg0e6czee0i6a.com/app/privacy.html",termsUrl:"https://xn--72cb9csrg0e6czee0i6a.com/app/terms.html"},webview:{url:"https://xn--72cb9csrg0e6czee0i6a.com/app",allowedDomains:[...A],fallbackToHome:!0},updatedAt:"2026-12-11T04:00:00Z",updatedBy:"system"};function k(t){return t.trim().toLowerCase().replace(/^https?:\/\//,"").replace(/\/.*$/,"").replace(/:\d+$/,"")}function E(t,a){if(typeof t!="string"||!t.trim())return{valid:!1,reason:"กรุณาระบุ Website URL"};let n;try{n=new URL(t.trim())}catch{return{valid:!1,reason:"รูปแบบ URL ไม่ถูกต้อง"}}const d=n.hostname.toLowerCase(),o=a.map(k).filter(Boolean),c=d==="localhost"||d==="127.0.0.1";return n.protocol!=="https:"&&!(c&&n.protocol==="http:")?{valid:!1,reason:"WebView Mode รองรับเฉพาะ URL แบบ HTTPS เท่านั้น"}:!(o.length===0||o.includes("*"))&&!o.some(v=>d===v||d.endsWith(`.${v}`))?{valid:!1,reason:`โดเมน "${d}" ไม่อยู่ใน Domain Allowlist ที่อนุญาต`}:{valid:!0,normalizedUrl:n.toString()}}const g="jeh_fongbeer_admin_token",w="jeh_fongbeer_admin_user",e={token:sessionStorage.getItem(g),username:sessionStorage.getItem(w)||"admin",draft:structuredClone(T),history:[],summaryNote:"",error:null,success:null,saving:!1},$=document.getElementById("admin-root");function s(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function I(t){const a=Date.parse(t);return Number.isFinite(a)?new Intl.DateTimeFormat("th-TH",{dateStyle:"medium",timeStyle:"short"}).format(new Date(a)):t}function S(t){const a=t.split(".").map(n=>Number(n));return a.length===3&&a.every(n=>Number.isFinite(n))?`${a[0]}.${a[1]+1}.0`:"1.1.0"}async function L(){if(!e.token){l();return}try{const[t,a]=await Promise.all([fetch("/api/v1/app-config"),fetch("/api/v1/admin/app-config/history",{headers:{Authorization:`Bearer ${e.token}`}})]);if(a.status===401){f();return}if(t.ok&&(e.draft=await t.json()),a.ok){const n=await a.json();e.history=n.history||[]}}catch{e.error="ไม่สามารถโหลดข้อมูลจากเซิร์ฟเวอร์ได้"}l()}function f(){e.token=null,sessionStorage.removeItem(g),sessionStorage.removeItem(w),l()}function U(){return`
    <div class="admin-shell">
      <header class="admin-topbar">
        <a class="brand-link" href="./index.html">
          <img class="brand-avatar" src="./images/mascot.webp" alt="เจ๊ฟองเบียร์งวดนี้" width="40" height="40" />
          <div>
            <div class="brand-name" style="font-size:18px;">เจ๊ฟองเบียร์งวดนี้ Admin</div>
            <div class="brand-tagline">Remote App Configuration</div>
          </div>
        </a>
        <a class="btn-outline-gold" href="./index.html">กลับหน้าเว็บไซต์</a>
      </header>

      <main class="admin-main">
        <div class="login-wrap">
          <div class="login-head">
            <img src="./images/mascot.webp" alt="เจ๊ฟองเบียร์งวดนี้" />
            <h1>เข้าสู่ระบบผู้ดูแล (Admin)</h1>
            <p>จำกัดสิทธิ์การแก้ไข App Configuration เฉพาะผู้ดูแลระบบ</p>
          </div>
          ${e.error?`<div class="alert-error">${s(e.error)}</div>`:""}
          <form id="admin-login-form">
            <div class="form-group">
              <label for="admin-user">ชื่อผู้ใช้ (Username)</label>
              <input id="admin-user" class="form-control" type="text" value="admin" required />
            </div>
            <div class="form-group">
              <label for="admin-pass">รหัสผ่าน (Password)</label>
              <input id="admin-pass" class="form-control" type="password" placeholder="กรอกรหัสผ่านผู้ดูแล" required />
            </div>
            <button class="btn-gold" type="submit" style="width:100%;margin-top:6px;">
              เข้าสู่ระบบจัดการ API
            </button>
          </form>
        </div>
      </main>
    </div>
  `}function D(){const t=e.draft;if(t.mode==="webview"){const a=E(t.webview.url,t.webview.allowedDomains);return`
      <div class="preview-phone">
        <div class="preview-screen" style="justify-content:flex-start;">
          <div class="preview-webview-bar">
            <span>เจ๊ฟองเบียร์งวดนี้</span>
            <span style="display:flex;gap:6px;">
              <span style="padding:2px 6px;border-radius:6px;background:rgba(255,210,90,0.18);">ข้อชี้แจง</span>
              <span style="padding:2px 6px;border-radius:6px;background:rgba(255,255,255,0.1);">หน้าแรก</span>
            </span>
          </div>
          <div class="preview-webview-body">
            <div style="font-family:'Kanit',sans-serif;font-size:15px;color:var(--gold);">WebView Mode</div>
            <div style="font-size:11.5px;color:${a.valid?"#8bf5c5":"#fecaca"};word-break:break-all;">
              ${s(t.webview.url||"(ยังไม่ระบุ URL)")}
            </div>
            <div style="font-size:10.5px;color:var(--muted);">
              ${a.valid?"HTTPS & Allowlist ผ่านเกณฑ์ พร้อมแสดงผล":s(a.reason||"URL ไม่ผ่านเงื่อนไขความปลอดภัย")}
            </div>
            ${t.webview.fallbackToHome?'<div style="font-size:10px;color:var(--muted-dim);margin-top:8px;">Auto-Fallback: หากโหลดไม่สำเร็จ จะกลับสู่หน้าแรกปกติของแอป</div>':""}
          </div>
        </div>
      </div>
    `}return`
    <div class="preview-phone">
      <div class="preview-screen">
        <div class="preview-modal">
          <img src="./images/mascot.webp" alt="Mascot" style="width:44px;height:44px;border-radius:50%;border:2px solid var(--gold);margin:0 auto;" />
          <h3>${s(t.disclaimer.title||"ข้อชี้แจง")}</h3>
          <div style="text-align:center;font-size:10px;color:var(--muted);">เวอร์ชัน ${s(t.version)}</div>
          <p>${s(t.disclaimer.message)}</p>
          <div style="font-size:10px;color:var(--gold-light);text-decoration:underline;display:flex;gap:8px;flex-wrap:wrap;">
            <span>แหล่งข้อมูลทางการ (GLO)</span>
            <span>นโยบายความเป็นส่วนตัว</span>
          </div>
          <div class="preview-btn">${s(t.disclaimer.buttonText||"รับทราบ")}</div>
        </div>
      </div>
    </div>
  `}function B(){const t=e.draft,a=`${window.location.origin}/api/v1/app-config`,n=JSON.stringify(t,null,2),d=E(t.webview.url,t.webview.allowedDomains);return`
    <div class="admin-shell">
      <header class="admin-topbar">
        <div style="display:flex;align-items:center;gap:14px;">
          <a class="brand-link" href="./index.html">
            <img class="brand-avatar" src="./images/mascot.webp" alt="เจ๊ฟองเบียร์งวดนี้" width="40" height="40" />
            <div>
              <div class="brand-name" style="font-size:18px;">App Configuration</div>
              <div class="brand-tagline">ระบบจัดการหลังบ้าน เจ๊ฟองเบียร์งวดนี้</div>
            </div>
          </a>
          <span class="admin-status-pill"><span class="status-dot"></span> สถานะ API: Active</span>
        </div>

        <div style="display:flex;align-items:center;gap:10px;">
          <span style="font-size:12.5px;color:var(--muted);">ผู้ดูแล: <strong style="color:var(--gold-light);">${s(e.username)}</strong></span>
          <a class="btn-outline-gold" href="./index.html">ดูเว็บไซต์</a>
          <button class="btn-outline-gold" id="admin-logout-btn" type="button">ออกจากระบบ</button>
        </div>
      </header>

      <main class="admin-main">
        <div class="admin-header-row">
          <div>
            <h1>Disclaimer API &amp; App Configuration</h1>
            <p style="font-size:14px;color:var(--muted);">จัดการรูปแบบการแสดงผลเมื่อเปิดแอป บันทึกลง Database และติดตามประวัติการแก้ไข</p>
          </div>
          <div class="endpoint-bar">
            <code>GET /api/v1/app-config</code>
            <button class="btn-outline-gold" id="copy-endpoint-btn" type="button" data-copy="${s(a)}">
              คัดลอก API Endpoint
            </button>
          </div>
        </div>

        ${e.error?`<div class="alert-error">${s(e.error)}</div>`:""}
        ${e.success?`<div class="alert-success">${s(e.success)}</div>`:""}

        <div class="admin-grid">
          <!-- Left Column: Editor -->
          <div>
            <section class="admin-card">
              <h2>1. เลือกรูปแบบการแสดงผลเมื่อเปิดแอป</h2>
              <div class="mode-selector">
                <button class="mode-card ${t.mode==="disclaimer"?"active":""}" id="mode-v1-btn" type="button">
                  <div class="mode-card-title">Version 1 — Disclaimer Mode</div>
                  <div class="mode-card-desc">แสดงข้อความชี้แจงก่อนเข้าสู่หน้าแรกของแอปตามปกติ</div>
                </button>
                <button class="mode-card ${t.mode==="webview"?"active":""}" id="mode-v2-btn" type="button">
                  <div class="mode-card-title">Version 2 — WebView Mode</div>
                  <div class="mode-card-desc">แสดงเว็บไซต์ตาม URL ที่กำหนด (HTTPS + Allowlist) เป็นหน้าแรก</div>
                </button>
              </div>

              <div class="form-row-2">
                <div class="form-group">
                  <label for="cfg-version">เวอร์ชัน Configuration</label>
                  <div style="display:flex;gap:8px;">
                    <input id="cfg-version" class="form-control" type="text" value="${s(t.version)}" />
                    <button class="btn-outline-gold" id="bump-ver-btn" type="button" style="white-space:nowrap;">+ เพิ่มเวอร์ชัน</button>
                  </div>
                </div>
                <div class="form-group">
                  <label for="cfg-note">หมายเหตุการแก้ไข (บันทึกในประวัติ)</label>
                  <input id="cfg-note" class="form-control" type="text" placeholder="เช่น อัปเดตข้อความชี้แจงรอบใหม่" value="${s(e.summaryNote)}" />
                </div>
              </div>
            </section>

            ${t.mode==="webview"?`
                  <section class="admin-card">
                    <h2>2. ตั้งค่า Version 2 — WebView Mode</h2>
                    <div class="notice-box" style="margin-bottom:16px;font-size:13px;">
                      <strong>ข้อกำหนด Store Compliance:</strong> การเปลี่ยนหน้าแรกต้องไม่ใช้เพื่อซ่อนฟังก์ชันจากผู้ตรวจสอบ Google Play / Apple App Store
                      และปุ่มอ่านข้อชี้แจง ("ไม่ใช่แอปทางการของรัฐบาล...") จะยังแสดงให้ผู้ใช้งานเข้าถึงได้เสมอในโหมด WebView
                    </div>

                    <div class="form-group">
                      <label for="wv-url">Website URL (รองรับทุกลิงก์แบบ HTTPS)</label>
                      <input id="wv-url" class="form-control" type="url" value="${s(t.webview.url)}" placeholder="https://..." />
                      <div style="font-size:12px;margin-top:4px;color:${d.valid?"#8bf5c5":"#fecaca"};">
                        ${d.valid?"URL ถูกต้อง พร้อมใช้งานใน WebView Mode":s(d.reason||"")}
                      </div>
                    </div>

                    <label class="checkbox-row">
                      <input id="wv-allow-all" type="checkbox" ${t.webview.allowedDomains.length===0||t.webview.allowedDomains.includes("*")?"checked":""} />
                      <span>อนุญาตทุกลิงก์ HTTPS (ไม่จำกัด Domain Allowlist)</span>
                    </label>

                    <div class="form-group" style="${t.webview.allowedDomains.length===0||t.webview.allowedDomains.includes("*")?"opacity:0.55;":""}">
                      <label>Domain Allowlist (เลือกกำหนดเฉพาะโดเมนหากต้องการจำกัดสิทธิ์)</label>
                      <div class="domain-chips">
                        ${t.webview.allowedDomains.filter(o=>o!=="*").map(o=>`
                              <span class="domain-chip">
                                ${s(o)}
                                <button type="button" data-remove-domain="${s(o)}" aria-label="ลบโดเมน">&times;</button>
                              </span>
                            `).join("")}
                      </div>
                      <div class="domain-add-row">
                        <input id="new-domain-input" class="form-control" type="text" placeholder="เพิ่มโดเมน เช่น jehfongbeerhuay.app" />
                        <button class="btn-outline-gold" id="add-domain-btn" type="button" style="white-space:nowrap;">+ เพิ่มโดเมน</button>
                      </div>
                    </div>

                    <label class="checkbox-row">
                      <input id="wv-fallback" type="checkbox" ${t.webview.fallbackToHome?"checked":""} />
                      <span>หากเว็บไซต์ไม่สามารถโหลดได้ ให้กลับสู่หน้าแรกปกติของแอปอัตโนมัติ</span>
                    </label>
                  </section>
                `:""}

            <section class="admin-card">
              <h2>${t.mode==="webview"?"3. ข้อความชี้แจง (เข้าถึงได้ตลอดในทั้งสองโหมด)":"2. ตั้งค่า Version 1 — Disclaimer Mode"}</h2>

              <label class="checkbox-row">
                <input id="disc-enabled" type="checkbox" ${t.disclaimer.enabled?"checked":""} />
                <span>เปิดใช้งานการแสดง Disclaimer Popup เมื่อเปิดแอป</span>
              </label>

              <div class="form-group">
                <label for="disc-title">หัวข้อข้อชี้แจง</label>
                <input id="disc-title" class="form-control" type="text" value="${s(t.disclaimer.title)}" />
              </div>

              <div class="form-group">
                <label for="disc-message">ข้อความชี้แจง</label>
                <textarea id="disc-message" class="form-control" rows="6">${s(t.disclaimer.message)}</textarea>
              </div>

              <div class="form-row-2">
                <div class="form-group">
                  <label for="disc-btn">ข้อความปุ่มรับทราบ</label>
                  <input id="disc-btn" class="form-control" type="text" value="${s(t.disclaimer.buttonText)}" />
                </div>
                <div class="form-group">
                  <label for="disc-source">URL แหล่งข้อมูลทางการ</label>
                  <input id="disc-source" class="form-control" type="url" value="${s(t.disclaimer.sourceUrl)}" />
                </div>
              </div>

              <div class="form-row-2">
                <div class="form-group">
                  <label for="disc-privacy">URL นโยบายความเป็นส่วนตัว</label>
                  <input id="disc-privacy" class="form-control" type="url" value="${s(t.disclaimer.privacyUrl)}" />
                </div>
                <div class="form-group">
                  <label for="disc-terms">URL ข้อกำหนดการใช้งาน</label>
                  <input id="disc-terms" class="form-control" type="url" value="${s(t.disclaimer.termsUrl)}" />
                </div>
              </div>

              <div style="display:flex;gap:10px;margin-top:8px;">
                <button class="btn-gold" id="save-config-btn" type="button" ${e.saving?"disabled":""}>
                  ${e.saving?"กำลังบันทึก...":"บันทึกการตั้งค่าลง Database"}
                </button>
              </div>
            </section>
          </div>

          <!-- Right Column: Live Preview & JSON -->
          <div>
            <section class="admin-card">
              <h2>Preview ก่อนบันทึก (${t.mode==="webview"?"Version 2 — WebView":"Version 1 — Disclaimer"})</h2>
              <div id="live-preview-slot">${D()}</div>
            </section>

            <section class="admin-card">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px;">
                <h2 style="margin-bottom:0;">ตัวอย่าง JSON Response</h2>
                <button class="btn-outline-gold" id="copy-json-btn" type="button">คัดลอก JSON Configuration</button>
              </div>
              <pre class="json-box" id="live-json-slot">${s(n)}</pre>
            </section>
          </div>
        </div>

        <!-- Audit Log History -->
        <section class="admin-card">
          <h2>ประวัติการแก้ไข (Audit History)</h2>
          <div class="audit-table-wrap">
            <table class="audit-table">
              <thead>
                <tr>
                  <th>วันเวลา</th>
                  <th>ผู้แก้ไข</th>
                  <th>รูปแบบ</th>
                  <th>เวอร์ชัน</th>
                  <th>รายละเอียด</th>
                </tr>
              </thead>
              <tbody>
                ${e.history.length>0?e.history.map(o=>`
                            <tr>
                              <td>${I(o.updatedAt)}</td>
                              <td><strong style="color:var(--gold-light);">${s(o.updatedBy)}</strong></td>
                              <td>${o.mode==="webview"?"Version 2 — WebView":"Version 1 — Disclaimer"}</td>
                              <td>v${s(o.version)}</td>
                              <td>${s(o.summary)}</td>
                            </tr>
                          `).join(""):'<tr><td colspan="5" style="text-align:center;">ยังไม่มีประวัติการแก้ไข</td></tr>'}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  `}function b(){const t=document.getElementById("live-preview-slot"),a=document.getElementById("live-json-slot");t&&(t.innerHTML=D()),a&&(a.textContent=JSON.stringify(e.draft,null,2))}function l(){if(!e.token){$.innerHTML=U(),P();return}$.innerHTML=B(),V()}function P(){const t=document.getElementById("admin-login-form");t==null||t.addEventListener("submit",async a=>{a.preventDefault();const n=document.getElementById("admin-user").value.trim(),d=document.getElementById("admin-pass").value;e.error=null;try{const o=await fetch("/api/v1/admin/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username:n,password:d})}),c=await o.json();if(!o.ok||!c.token){e.error=c.error||"เข้าสู่ระบบไม่สำเร็จ",l();return}e.token=c.token,e.username=c.username||n,sessionStorage.setItem(g,c.token),sessionStorage.setItem(w,e.username),await L()}catch{e.error="ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้",l()}})}function V(){var a,n,d,o,c,p,u,v,y,h,x;(a=document.getElementById("admin-logout-btn"))==null||a.addEventListener("click",f),(n=document.getElementById("mode-v1-btn"))==null||n.addEventListener("click",()=>{e.draft.mode="disclaimer",e.error=null,e.success=null,l()}),(d=document.getElementById("mode-v2-btn"))==null||d.addEventListener("click",()=>{e.draft.mode="webview",e.error=null,e.success=null,l()}),(o=document.getElementById("bump-ver-btn"))==null||o.addEventListener("click",()=>{e.draft.version=S(e.draft.version),l()});const t=(i,r)=>{const m=document.getElementById(i);m==null||m.addEventListener("input",()=>{r(m.value),b()})};t("cfg-version",i=>{e.draft.version=i}),t("cfg-note",i=>{e.summaryNote=i}),t("disc-title",i=>{e.draft.disclaimer.title=i}),t("disc-message",i=>{e.draft.disclaimer.message=i}),t("disc-btn",i=>{e.draft.disclaimer.buttonText=i}),t("disc-source",i=>{e.draft.disclaimer.sourceUrl=i}),t("disc-privacy",i=>{e.draft.disclaimer.privacyUrl=i}),t("disc-terms",i=>{e.draft.disclaimer.termsUrl=i}),t("wv-url",i=>{e.draft.webview.url=i}),(c=document.getElementById("disc-enabled"))==null||c.addEventListener("change",i=>{e.draft.disclaimer.enabled=i.target.checked,b()}),(p=document.getElementById("wv-allow-all"))==null||p.addEventListener("change",i=>{i.target.checked?e.draft.webview.allowedDomains=["*"]:e.draft.webview.allowedDomains=["jehfongbeerhuay.app","www.glo.or.th"],l()}),(u=document.getElementById("wv-fallback"))==null||u.addEventListener("change",i=>{e.draft.webview.fallbackToHome=i.target.checked,b()}),(v=document.getElementById("add-domain-btn"))==null||v.addEventListener("click",()=>{const i=document.getElementById("new-domain-input"),r=k((i==null?void 0:i.value)||"");r&&(e.draft.webview.allowedDomains=e.draft.webview.allowedDomains.filter(m=>m!=="*"),e.draft.webview.allowedDomains.includes(r)||e.draft.webview.allowedDomains.push(r),l())}),document.querySelectorAll("[data-remove-domain]").forEach(i=>{i.addEventListener("click",()=>{const r=i.dataset.removeDomain;e.draft.webview.allowedDomains=e.draft.webview.allowedDomains.filter(m=>m!==r),l()})}),(y=document.getElementById("copy-endpoint-btn"))==null||y.addEventListener("click",async i=>{const r=i.currentTarget.dataset.copy||"/api/v1/app-config";try{await navigator.clipboard.writeText(r),e.success=`คัดลอก API Endpoint (${r}) แล้ว`,e.error=null,l()}catch{e.error="ไม่สามารถคัดลอกไปยังคลิปบอร์ดได้",l()}}),(h=document.getElementById("copy-json-btn"))==null||h.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(JSON.stringify(e.draft,null,2)),e.success="คัดลอก JSON Configuration เรียบร้อยแล้ว",e.error=null,l()}catch{e.error="ไม่สามารถคัดลอก JSON ได้",l()}}),(x=document.getElementById("save-config-btn"))==null||x.addEventListener("click",async()=>{e.error=null,e.success=null,e.saving=!0,l();try{const i=await fetch("/api/v1/admin/app-config",{method:"PUT",headers:{"Content-Type":"application/json",Authorization:`Bearer ${e.token}`},body:JSON.stringify({config:e.draft,summary:e.summaryNote.trim()||void 0})}),r=await i.json();if(i.status===401){f();return}!i.ok||!r.config?e.error=r.error||"บันทึกการตั้งค่าไม่สำเร็จ":(e.draft=r.config,e.history=r.history||e.history,e.summaryNote="",e.success=`บันทึกการตั้งค่าลง Database เรียบร้อย (${r.config.mode==="webview"?"Version 2 — WebView":"Version 1 — Disclaimer"} • v${r.config.version})`)}catch{e.error="เกิดข้อผิดพลาดในการเชื่อมต่อเซิร์ฟเวอร์"}finally{e.saving=!1,l()}})}L();
