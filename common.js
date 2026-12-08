// 공통: 헤더/푸터, 계산기 목록, 숫자 포맷, 콤마 입력
const SITE = "계산<span>모아</span>";
// [파일, 이름, 설명, 분류, 기호, 새로 추가 여부]
const CALCS = [
  ["yearend.html", "연말정산 계산기", "2026년 귀속 환급금 미리 계산", "money", "환급"],
  ["salary.html", "연봉 실수령액 계산기", "2026년 4대보험·소득세 반영", "money", "₩"],
  ["hourly.html", "시급·주휴수당 계산기", "2026 최저시급 10,320원", "money", "시급"],
  ["unemployment.html", "실업급여 계산기", "하루 금액·받는 기간·총액", "money", "실업", 1],
  ["parental.html", "육아휴직 급여 계산기", "2026년 달마다 받는 금액", "money", "육휴", 1],
  ["cartax.html", "자동차세 계산기", "1월 연납 할인·차령 경감", "money", "차세", 1],
  ["severance.html", "퇴직금 계산기", "평균임금 기준 법정 퇴직금", "money", "퇴직"],
  ["loan.html", "대출이자 계산기", "원리금균등·원금균등·만기일시", "money", "대출"],
  ["savings.html", "적금·예금 이자 계산기", "단리/복리, 세후 수령액", "money", "이자"],
  ["vat.html", "부가세 계산기", "공급가액 ↔ 합계금액", "money", "VAT"],
  ["broker.html", "중개수수료 계산기", "매매·전세·월세 중개보수", "home", "중개"],
  ["rent.html", "전월세 전환 계산기", "보증금 ↔ 월세 환산", "home", "전월"],
  ["area.html", "평수 계산기", "㎡ ↔ 평 변환", "home", "㎡"],
  ["holidays-2027.html", "2027년 공휴일 달력", "대체공휴일 7일·연차 꿀팁", "date", "휴일"],
  ["discharge.html", "전역일 계산기", "육군·해군·공군·사회복무 D-day", "date", "전역", 1],
  ["dday.html", "날짜·D-day 계산기", "며칠 남았는지, 며칠 후", "date", "D"],
  ["age.html", "만나이 계산기", "만나이·연나이·띠·D-day", "date", "나이"],
  ["leave.html", "연차 계산기", "입사일 기준 연차 일수", "date", "연차"],
  ["percent.html", "퍼센트 계산기", "비율·증감률·%p 계산", "life", "%"],
  ["discount.html", "할인율 계산기", "할인 가격·할인율 역산", "life", "할인"],
  ["electric.html", "전기요금 계산기", "주택용 누진제·여름철 요금", "life", "kWh", 1],
  ["bmi.html", "BMI 계산기", "체질량지수·비만도", "life", "BMI"],
  ["charcount.html", "글자수 세기", "공백 포함·제외, 바이트", "life", "가A"],
];
const GROUPS = [["money", "돈·세금"], ["home", "집·부동산"], ["date", "날짜·근무"], ["life", "생활"]];

function tileHTML(c) {
  return `<a class="tile${c[5] ? " new" : ""}" href="${c[0]}" data-q="${(c[1] + c[2]).toLowerCase()}"><span class="sym">${c[4]}</span><span><b>${c[1]}</b><small>${c[2]}</small></span></a>`;
}

const FAVORITES_KEY = "calculatormoa.favorites";
function setupFavorites(here) {
  const favorites = document.getElementById("favorite-calculators");
  const current = CALCS.find(calc => calc[0] === here);
  const intro = current && (document.querySelector("main .lead") || document.querySelector("main h1"));
  if (!favorites && !intro) return;

  function readFavorites() {
    try {
      const files = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
      if (Array.isArray(files)) {
        return [...new Set(files)].filter(file => CALCS.some(calc => calc[0] === file));
      }
    } catch {}
    return [];
  }

  let toggle;
  if (intro) {
    toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "favorite-toggle";
    toggle.setAttribute("aria-label", current[1] + " 즐겨찾기");
    const status = document.createElement("span");
    status.className = "favorite-status";
    status.setAttribute("role", "status");
    const controls = document.createElement("div");
    controls.className = "favorite-controls";
    controls.append(toggle, status);
    intro.after(controls);

    toggle.addEventListener("click", () => {
      const files = readFavorites();
      const saved = files.includes(here);
      try {
        const updated = saved ? files.filter(file => file !== here) : [...files, here];
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
        renderFavorites();
        status.textContent = saved ? "즐겨찾기에서 뺐어요." : "홈의 즐겨찾기에 저장했어요.";
      } catch {
        status.textContent = "이 브라우저에서 즐겨찾기를 저장할 수 없어요.";
      }
    });
  }

  function renderFavorites() {
    const files = readFavorites();
    if (toggle) {
      const saved = files.includes(here);
      toggle.setAttribute("aria-pressed", String(saved));
      toggle.textContent = saved ? "★ 즐겨찾기" : "☆ 즐겨찾기";
    }
    if (favorites) {
      favorites.querySelector(".grid").innerHTML = files.map(file =>
        tileHTML(CALCS.find(calc => calc[0] === file))
      ).join("");
      favorites.querySelector(".favorites-empty").hidden = files.length > 0;
      favorites.hidden = false;
    }
  }

  renderFavorites();
  window.addEventListener("storage", event => {
    if (event.key === FAVORITES_KEY || event.key === null) renderFavorites();
  });
  window.addEventListener("pageshow", renderFavorites);
}

document.addEventListener("DOMContentLoaded", () => {
  const here = location.pathname.split("/").pop() || "index.html";
  setupFavorites(here);
  const h = document.querySelector("header");
  if (h) h.innerHTML = `<div class="wrap top"><a class="logo" href="./">${SITE}</a>
    <nav aria-label="자주 쓰는 계산기">${CALCS.slice(0, 5).map(c => `<a href="${c[0]}"${c[0] === here ? ' aria-current="page" style="color:var(--ink)"' : ""}>${c[1].replace(" 계산기", "")}</a>`).join("")}</nav></div>`;
  const f = document.querySelector("footer");
  if (f) f.innerHTML = `<a href="about.html">서비스 소개</a> · <a href="privacy.html">개인정보처리방침</a> · <a href="contact.html">문의</a><br><a href="https://random-ppobgi.pages.dev/">랜덤뽑기</a> · <a href="https://pc-checkup.pages.dev/">PC·휴대폰 점검</a><br>계산 결과는 참고용이며 실제 금액은 금융기관·법령 기준에 따라 달라질 수 있습니다.<br>© ${new Date().getFullYear()} 계산모아`;
  const more = document.querySelector("#more");
  if (more) {
    const me = CALCS.find(c => c[0] === here);
    const same = CALCS.filter(c => c[0] !== here && me && c[3] === me[3]);
    const rest = CALCS.filter(c => c[0] !== here && !same.includes(c));
    more.innerHTML = `<h2 style="margin:0 0 12px">다른 계산기</h2><div class="grid">${[...same, ...rest].slice(0, 8).map(tileHTML).join("")}</div>
      <p style="margin:12px 0 0;font-size:14px"><a href="./">계산기 ${CALCS.length}개 전체 보기 →</a></p>`;
  }
  // 정상 금액만 쉼표를 넣고, 잘못된 입력은 검증할 수 있게 그대로 둔다.
  document.querySelectorAll("input.money").forEach(el => {
    el.setAttribute("inputmode", "numeric");
    let previous = el.value.trim();
    el.addEventListener("input", event => {
      const raw = el.value.trim();
      const digits = raw.replace(/,/g, "");
      const editingDigits = MONEY_AMOUNT.test(previous) &&
        (event.inputType?.startsWith("delete") || (event.inputType === "insertText" && /^\d$/.test(event.data ?? "")));
      if ((MONEY_AMOUNT.test(raw) || (editingDigits && /^\d+$/.test(digits))) &&
          Number.isSafeInteger(Number(digits))) {
        el.value = Number(digits).toLocaleString("ko-KR");
      }
      previous = el.value.trim();
    });
  });
});

const MONEY_AMOUNT = /^(?:\d+|\d{1,3}(?:,\d{3})+)$/;
const num = id => {
  const el = document.getElementById(id);
  return Number(String(el.value).replace(/,/g, "")) || 0;
};
const won = n => Math.round(n).toLocaleString("ko-KR") + "원";
const kv = (k, v) => `<div class="kv"><span>${k}</span><b>${v}</b></div>`;
const EXAMPLE_CALCULATION = '<div class="hint"><strong>예시 계산</strong> · 입력칸에 처음 채워진 값으로 계산했어요.</div>';
let initialCalculationInputs = null;
function calculationInputs() {
  const fields = document.querySelectorAll('main input, main select, main .chips button[aria-pressed="true"]');
  return JSON.stringify([...fields].filter(field => !field.closest('.result')).map(field => {
    if (field.type === "checkbox" || field.type === "radio") return field.checked;
    if (field.tagName === "BUTTON") return field.dataset.v;
    return field.classList.contains("money") ? field.value.replace(/,/g, "").trim() : field.value;
  }));
}
function show(id, html) {
  const r = document.getElementById(id);
  const example = id === "out" && initialCalculationInputs !== null && initialCalculationInputs === calculationInputs();
  r.innerHTML = (example ? EXAMPLE_CALCULATION : "") + html;
  r.dataset.state = "ready"; r.setAttribute("role", "status");
  r.classList.add("show");
  if (!window.QUIET && r.getBoundingClientRect().top > innerHeight - 120) r.scrollIntoView({ behavior: "smooth", block: "start" });
}

// Never leave an old answer visible after an invalid or cleared input.
document.addEventListener("DOMContentLoaded", () => {
  if (typeof window.calc !== "function") return;
  const calculate=window.calc;
  window.calc=function(...args){
    const out=document.getElementById("out");
    const status=message=>{if(!out)return;const p=document.createElement("p");p.textContent=message;out.replaceChildren(p);out.dataset.state="invalid";out.setAttribute("role","status");out.classList.add("show");};
    const fields = [...document.querySelectorAll("main input")].filter(field =>
      !field.disabled && !["checkbox", "radio", "button", "submit"].includes(field.type) &&
      (field.getClientRects().length || field.closest("details:not([open])")?.getClientRects().length));
    for(const field of fields){
      const value = field.value.trim();
      const isMoney = field.classList.contains("money");
      if (isMoney && value && !MONEY_AMOUNT.test(value)) {
        status("입력 금액은 0 이상의 정수로 입력해 주세요.");
        return;
      }
      const raw = isMoney ? value.replace(/,/g, "") : value;
      const numeric = field.type === "number" || isMoney;
      if((field.validity?.badInput)||(raw&&numeric&&(!Number.isFinite(Number(raw))||Math.abs(Number(raw))>Number.MAX_SAFE_INTEGER))||(raw&&typeof field.checkValidity==='function'&&!field.checkValidity())){status("입력 범위를 확인해 주세요.");return;}
    }
    if(out){out.replaceChildren();out.dataset.state="pending";}
    const previousAlert=window.alert;let message='';window.alert=text=>{message=String(text);};
    try{const result=calculate.apply(this,args);if(message)status(message);else if(out&&!out.innerHTML.trim())status("계산할 값을 입력해 주세요.");else if(out&&/NaN|Infinity|∞|undefined/.test(out.textContent))status("계산할 수 있는 범위의 값을 입력해 주세요.");return result;}
    catch{status("입력값을 확인한 뒤 다시 계산해 주세요.");}
    finally{window.alert=previousAlert;}
  };
});

// 계산 결과를 이름, 금액, 주소와 함께 글자로 복사한다. 입력값은 주소에 넣지 않는다.
document.addEventListener("DOMContentLoaded", () => {
  const out = document.getElementById("out");
  if (!out || !out.classList.contains("result")) return;
  const box = document.createElement("div"), button = document.createElement("button"), status = document.createElement("span");
  box.className = "result-copy";
  button.type = "button";
  button.textContent = "결과 복사";
  status.setAttribute("role", "status");
  box.append(button, status);
  out.after(box);
  button.addEventListener("click", async () => {
    const copy = out.cloneNode(true);
    copy.querySelectorAll("table, button, a, input, select, .hint, .manual-ad, ins, script").forEach(el => el.remove());
    copy.querySelectorAll(".kv > span").forEach(el => el.append(": "));
    copy.querySelectorAll("div, p, li, tr, h2, h3, br").forEach(el => el.append("\n"));
    copy.querySelectorAll("td, th").forEach(el => el.append(" "));
    const name = (CALCS.find(c => c[0] === location.pathname.split("/").pop()) || [, "계산 결과"])[1];
    const lines = copy.textContent.split("\n").map(line => line.replace(/\s+/g, " ").trim()).filter(Boolean);
    try {
      await navigator.clipboard.writeText([name, ...lines, location.origin + location.pathname].join("\n"));
      status.textContent = "복사했어요.";
    } catch {
      status.textContent = "복사하지 못했어요. 결과를 길게 눌러 복사해 주세요.";
    }
    setTimeout(() => { status.textContent = ""; }, 4000);
  });
});

// 쉬운 입력: 선택 버튼(chips)과 입력하면 바로 계산
const chip = id => { const b = document.querySelector("#" + id + " [aria-pressed=true]"); return b ? b.dataset.v : null; };
document.addEventListener("click", e => {
  const b = e.target.closest(".chips button"); if (!b) return;
  b.parentElement.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
  if (document.body.dataset.live && window.calc) { const a = window.alert; window.alert = () => {}; window.QUIET = true; try { calc(); } catch (e) {} window.QUIET = false; window.alert = a; }
});
document.addEventListener("DOMContentLoaded", () => {
  if (!document.body.dataset.live || !window.calc) return;
  document.querySelectorAll("main select").forEach(sel => {
    if (sel.options.length > 5) return;
    const box = document.createElement("div"); box.className = "chips"; box.id = sel.id + "-chips";
    [...sel.options].forEach(o => { const b = document.createElement("button"); b.type = "button"; b.dataset.v = o.value; b.textContent = o.textContent;
      b.setAttribute("aria-pressed", o.value === sel.value);
      b.addEventListener("click", () => { sel.value = o.value; sel.dispatchEvent(new Event("change")); }); box.append(b); });
    sel.hidden = true; sel.after(box);
  });
  const run = () => { const a = window.alert; window.alert = () => {}; window.QUIET = true; try { calc(); } catch (e) {} window.QUIET = false; window.alert = a; };
  document.querySelectorAll("main select").forEach(el => el.addEventListener("change", run));
  document.querySelectorAll("main input, main select").forEach(el => el.addEventListener("input", run));
  // window에는 문서의 다른 준비 작업이 모두 끝난 뒤 도착한다. 화면을 그리기 전에 예시를 채워 밀림을 줄인다.
  window.addEventListener("DOMContentLoaded", () => {
    if (document.querySelector("main[data-continued-calculation]")) return;
    initialCalculationInputs = calculationInputs();
    run();
  }, { once: true });
});

// Anonymous page and performance counts; never read form fields or storage.
(() => {
  const url = new URL(location.href);
  if (url.hostname !== "gsh4124-cyber.github.io" || navigator.webdriver || /Headless|Playwright/i.test(navigator.userAgent)
      || url.searchParams.has("qa") || url.searchParams.has("code") || url.searchParams.has("access_token")
      || /(?:access_token|refresh_token|type=recovery)=/i.test(url.hash)
      || document.querySelector("script[data-cf-beacon]")) return;
  const script = document.createElement("script");
  script.type = "module";
  script.src = "https://static.cloudflareinsights.com/beacon.min.js";
  script.dataset.cfBeacon = JSON.stringify({token: "d1433507636b435ca9e8f0270af818ef", spa: false});
  document.head.append(script);
})();
