// 공통: 헤더/푸터, 계산기 목록, 숫자 포맷, 콤마 입력
const SITE = "계산<span>모아</span>";
// [파일, 이름, 설명, 분류, 기호, 새로 추가 여부]
const CALCS = [
  ["yearend.html", "연말정산 계산기", "2026년 귀속 환급금 미리 계산", "money", "환급"],
  ["salary.html", "연봉 실수령액 계산기", "2027년 4대보험·소득세 반영", "money", "₩"],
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
  ["anniversary.html", "기념일 계산기", "100일·200일·1주년 달력", "date", "기념", 1],
  ["electric.html", "전기요금 계산기", "주택용 저압·고압, 누진제와 복지 할인", "bills", "kWh", 1],
  ["appliance.html", "가전제품 전기료 계산기", "에어컨·컴퓨터·전기장판 사용 시간별 요금", "bills", "W", 1],
  ["gas.html", "도시가스 요금 계산기", "서울·경기 난방비와 고지서 단가", "bills", "가스", 1],
  ["water.html", "수도요금 계산기", "서울·부산 상하수도와 물이용부담금", "bills", "수도", 1],
  ["management.html", "관리비 계산기", "아파트·원룸 공과금 합계와 인원별 분담", "bills", "관리", 1],
  ["budget.html", "자취 생활비 계산기", "월세·식비·통신비와 저축 후 잔액", "bills", "자취", 1],
  ["car.html", "자동차 유지비 계산기", "유류비·보험료·자동차세·정비비", "bills", "차량", 1],
  ["percent.html", "퍼센트 계산기", "비율·증감률·%p 계산", "life", "%"],
  ["discount.html", "할인율 계산기", "할인 가격·할인율 역산", "life", "할인"],
  ["bmi.html", "BMI 계산기", "체질량지수·비만도", "life", "BMI"],
  ["charcount.html", "글자수 세기", "공백 포함·제외, 바이트", "life", "가A"],
];
const GROUPS = [["money", "돈·세금"], ["home", "집·부동산"], ["date", "날짜·근무"], ["bills", "생활비·공과금"], ["life", "생활"]];

// 계산기 검색: 홈 검색창과 머리글의 '계산기 찾기'가 같은 규칙을 쓴다.
const CALC_ALIASES = {
  "salary.html": ["세후 월급", "세후 연봉", "월급 실수령액", "월 실수령액", "월급 얼마"],
  "vat.html": ["부가가치세", "부가세 포함"],
  "broker.html": ["복비"],
  "rent.html": ["전세", "월세 전환", "보증금 전환"],
  "area.html": ["제곱미터", "m²", "m2", "평수 변환"],
  "dday.html": ["디데이"],
  "anniversary.html": ["연애", "커플", "사귄날", "결혼기념일", "아기 백일", "몇일째", "며칠째", "백일", "천일", "1000일"],
  "electric.html": ["전기세", "전기료", "전력량", "아파트 전기", "누진세"],
  "appliance.html": ["가전 전기세", "냉장고", "전기히터", "에어컨 전기세", "전기장판 전기료", "컴퓨터 전기세", "소비전력"],
  "gas.html": ["가스비", "가스요금", "난방비", "보일러", "도시가스비"],
  "water.html": ["수도세", "수돗물", "물세", "상수도", "하수도", "수도료"],
  "management.html": ["관리비 나누기", "공과금 합산", "공과금 계산기", "룸메이트", "관리비 정산", "아파트관리비"],
  "budget.html": ["월 생활비", "생활비 계산기", "1인 가구", "가계부", "자취비용", "저축 목표", "월예산"],
  "car.html": ["차량 유지비", "기름값", "주유비", "연비", "유류비 계산기", "차 유지비", "차량유지비"]
};
const normalizeQuery = text => text.normalize("NFKC").toLowerCase().replace(/\s+/g, "");
function findCalcs(query) {
  const search = query.normalize("NFKC").toLowerCase();
  const term = normalizeQuery(search);
  const matches = (t, [file, name, description, group]) => (group === "bills" && /^(생활비·공과금|생활비공과금|공과금)$/.test(t)) || normalizeQuery(name + description).includes(t)
    || (CALC_ALIASES[file] ?? []).some(alias => normalizeQuery(alias + " 계산기").includes(t));
  let results = CALCS.filter(calc => matches(term, calc));
  if (!results.length) {
    const hasArea = /\d\s*(?:제곱\s*미터|m2(?!\d)|평(?=$|[\s?!.,은는이가을를대형]))/.test(search);
    const withoutAmount = normalizeQuery(search.replace(/\d[\d,.]*\s*(?:만\s*원|천\s*원|원|kwh)/g, ""));
    results = CALCS.filter(calc => (hasArea && calc[0] === "area.html")
      || (withoutAmount && withoutAmount !== term && matches(withoutAmount, calc)));
  }
  return results;
}
function groupedHTML(results, current) {
  return GROUPS.map(([k, name]) => {
    const items = results.filter(c => c[3] === k);
    const anchor = k === "bills" && current === undefined ? ' id="group-bills" style="scroll-margin-top:80px"' : "";
    return items.length ? `<section class="group"${anchor}><h2>${name}</h2><div class="grid">${items.map(c => tileHTML(c, current)).join("")}</div></section>` : "";
  }).join("");
}
// 연봉 3,000만 같은 예시 페이지도 원래 계산기(salary.html)에 속한다.
const PARENT = { "holidays-2026.html": "holidays-2027.html", "card-deduction-table.html": "yearend.html", "minimum-wage-2027.html": "hourly.html" };
function calcFor(file) {
  return CALCS.find(c => c[0] === file) || CALCS.find(c => c[0] === PARENT[file]) || CALCS.find(c => c[0] === file.replace(/-[^.]*\.html$/, ".html"));
}
// 최근 쓴 계산기: 파일 이름만 이 기기에 저장한다. 입력값은 저장하지 않는다.
const RECENT_KEY = "calculatormoa.recent";
function readList(key) {
  try {
    const files = JSON.parse(localStorage.getItem(key) || "[]");
    if (Array.isArray(files)) return [...new Set(files)].filter(file => CALCS.some(calc => calc[0] === file));
  } catch {}
  return [];
}
function rememberRecent(file) {
  try { localStorage.setItem(RECENT_KEY, JSON.stringify([file, ...readList(RECENT_KEY).filter(f => f !== file)].slice(0, 8))); } catch {}
}

function tileHTML(c, current) {
  return `<a class="tile${c[5] ? " new" : ""}" href="${c[0]}"${c[0] === current ? ' aria-current="page"' : ""}><span class="sym">${c[4]}</span><span><b>${c[1]}</b><small>${c[2]}</small></span></a>`;
}

const FAVORITES_KEY = "calculatormoa.favorites";
function setupFavorites(here) {
  const favorites = document.getElementById("favorite-calculators");
  const current = CALCS.find(calc => calc[0] === here);
  const intro = current && (document.querySelector("main .lead") || document.querySelector("main h1"));
  if (!favorites && !intro) return;

  const readFavorites = () => readList(FAVORITES_KEY);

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
      const recent = readList(RECENT_KEY).filter(file => !files.includes(file));
      const chip = (file, fav) => { const c = CALCS.find(calc => calc[0] === file);
        return `<a href="${c[0]}"${fav ? ' data-fav=""' : ""}><span class="sym">${c[4]}</span>${c[1].replace(/ 계산기$/, "")}${fav ? '<span class="sr">, 즐겨찾기</span>' : ""}</a>`; };
      favorites.querySelector(".mine-list").innerHTML = [...files.map(f => chip(f, true)), ...recent.map(f => chip(f, false))].join("");
      favorites.querySelector(".mine-note").hidden = files.length > 0;
      favorites.hidden = !files.length && !recent.length;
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
  if (h) {
    h.innerHTML = `<div class="wrap top"><a class="logo" href="./">${SITE}</a>
    <nav aria-label="자주 쓰는 계산기">${CALCS.slice(0, 4).map(c => `<a href="${c[0]}"${c[0] === here ? ' aria-current="page"' : ""}>${c[1].replace(" 계산기", "")}</a>`).join("")}</nav>
    <button type="button" class="finder-open" aria-haspopup="dialog"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" stroke-width="2"/><path d="m11 11 3.5 3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>계산기 찾기<kbd aria-hidden="true">/</kbd></button></div>`;
    setupFinder(h.querySelector(".finder-open"), here);
  }
  const mine = calcFor(here);
  if (mine) {
    rememberRecent(mine[0]);
    const h1 = document.querySelector("main h1");
    if (h1 && !document.querySelector(".crumbs")) {
      const crumbs = document.createElement("nav");
      crumbs.className = "crumbs";
      crumbs.setAttribute("aria-label", "현재 위치");
      const group = GROUPS.find(g => g[0] === mine[3])[1];
      crumbs.innerHTML = mine[0] === here ? `<a href="./">계산모아</a><span>${group}</span>`
        : `<a href="./">계산모아</a><span><a href="${mine[0]}">${mine[1]}</a></span>`;
      h1.before(crumbs);
    }
  }
  setupPeek();
  const f = document.querySelector("footer");
  if (f) f.innerHTML = `<a href="about.html">서비스 소개</a> · <a href="privacy.html">개인정보처리방침</a> · <a href="contact.html">문의</a><br><a href="https://random-ppobgi.pages.dev/">랜덤뽑기</a> · <a href="https://pc-checkup.pages.dev/">PC·휴대폰 점검</a> · <a href="https://dream-studio-review.pages.dev/">DREAM STUDIO</a><br>계산 결과는 참고용이며 실제 금액은 금융기관·법령 기준에 따라 달라질 수 있습니다.<br>© ${new Date().getFullYear()} 계산모아`;
  const more = document.querySelector("#more");
  if (more) {
    const me = calcFor(here);
    const same = CALCS.filter(c => c[0] !== here && me && c[3] === me[3]);
    const rest = CALCS.filter(c => c[0] !== here && !same.includes(c));
    more.innerHTML = `<h2>${me ? "함께 쓰는 계산기" : "다른 계산기"}</h2><div class="grid">${[...same, ...rest].slice(0, 6).map(c => tileHTML(c)).join("")}</div>
      <p style="font-size:14px"><a href="./">계산기 ${CALCS.length}개 전체 보기</a></p>`;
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

// 머리글의 '계산기 찾기': 어느 페이지에서든 다른 계산기로 두 번 만에 간다.
function setupFinder(opener, here) {
  const dialog = document.createElement("dialog");
  dialog.className = "finder";
  dialog.setAttribute("aria-label", "계산기 찾기");
  dialog.innerHTML = `<div class="finder-bar"><input type="search" placeholder="예: 퇴직금, 월세, 84㎡" aria-label="계산기 이름으로 찾기" autocomplete="off" enterkeyhint="go"><button type="button" class="finder-close">닫기</button></div><div class="finder-body"></div>`;
  document.body.append(dialog);
  const input = dialog.querySelector("input"), body = dialog.querySelector(".finder-body");
  const render = () => {
    const q = input.value.trim();
    if (q) {
      const found = findCalcs(q);
      body.innerHTML = found.length ? groupedHTML(found, here)
        : `<p class="empty">'${q.replace(/[&<>"]/g, "")}'에 맞는 계산기가 없어요. <a href="contact.html">필요한 계산기를 알려 주세요</a>.</p>`;
      return;
    }
    const recent = readList(RECENT_KEY).filter(f => f !== here).slice(0, 4).map(f => CALCS.find(c => c[0] === f));
    body.innerHTML = (recent.length ? `<section class="group"><h2>최근 쓴 계산기</h2><div class="grid">${recent.map(c => tileHTML(c)).join("")}</div></section>` : "")
      + groupedHTML(CALCS, here);
  };
  const open = () => { input.value = ""; render(); dialog.showModal(); input.focus(); };
  opener.addEventListener("click", open);
  dialog.querySelector(".finder-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
  input.addEventListener("input", render);
  input.addEventListener("keydown", e => {
    if (e.key !== "Enter" || e.isComposing) return;
    const first = body.querySelector(".tile");
    if (first) { e.preventDefault(); location.href = first.getAttribute("href"); }
  });
  document.addEventListener("keydown", e => {
    if (e.key !== "/" || dialog.open || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest("input, textarea, select, [contenteditable]")) return;
    e.preventDefault(); open();
  });
}

// 결과가 화면 아래에 가려져 있으면 머리글 아래에 결과 한 줄을 띄운다.
function setupPeek() {
  const out = document.getElementById("out");
  if (!out || !out.classList.contains("result")) return;
  const peek = document.createElement("div");
  peek.className = "peek";
  peek.setAttribute("aria-hidden", "true");
  peek.innerHTML = `<b></b><button type="button" class="peek-go" tabindex="-1">결과 보기</button>`;
  document.body.append(peek);
  const text = peek.querySelector("b");
  peek.querySelector("button").addEventListener("click", () => {
    out.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  });
  // 처음 열었을 때 채워진 예시 결과로는 띄우지 않는다. 직접 값을 바꾼 뒤부터 보인다.
  let raf = 0, engaged = false;
  const engage = e => { if (e.target.closest("main") && !e.target.closest("#out")) { engaged = true; schedule(); } };
  document.addEventListener("input", engage);
  document.addEventListener("change", engage);
  document.addEventListener("click", e => { if (e.target.closest("main button")) engage(e); });
  const update = () => {
    raf = 0;
    const big = engaged && out.dataset.state === "ready" && out.querySelector(".big");
    const below = out.getBoundingClientRect().top > innerHeight - 40;
    const title = document.querySelector("main h1");
    const titleGone = !title || title.getBoundingClientRect().bottom < 70;
    const on = Boolean(big) && below && titleGone;
    if (on) text.textContent = big.textContent.trim();
    peek.classList.toggle("on", on);
  };
  const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };
  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", schedule);
  new MutationObserver(schedule).observe(out, { childList: true, subtree: true, characterData: true, attributes: true });
}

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
    if (sel.labels?.length) {
      box.setAttribute("role", "group");
      box.setAttribute("aria-label", sel.labels[0].textContent);
    }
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

// Count recognizable AI referrals only. Do not send paths, query strings or IDs.
(() => {
  if (window.__moaReferralChecked || window.top !== window ||
      !['gsh4124-cyber.github.io','bible-reader-1iz.pages.dev','pc-checkup.pages.dev','random-ppobgi.pages.dev'].includes(location.hostname) ||
      location.protocol !== 'https:' || navigator.webdriver || navigator.globalPrivacyControl ||
      /bot|crawler|spider|headless|playwright/i.test(navigator.userAgent)) return;
  window.__moaReferralChecked = true;
  try {
    const nav = performance.getEntriesByType('navigation')[0];
    if (nav && nav.type !== 'navigate') return;
    const query = new URLSearchParams(location.search);
    if (['qa','code','access_token','refresh_token'].some(key=>query.has(key))) return;
    const ref = document.referrer ? new URL(document.referrer) : null;
    if (ref && (ref.hostname === location.hostname || ref.protocol !== 'https:')) return;
    const hosts = [
      ['chatgpt','chatgpt.com','chat.openai.com'],
      ['perplexity','perplexity.ai'], ['claude','claude.ai'],
      ['gemini','gemini.google.com'], ['copilot','copilot.microsoft.com'], ['grok','grok.com']
    ];
    const tag = (query.get('utm_source') || '').trim().toLowerCase();
    const matched = hosts.find(([, ...domains])=>ref && domains.some(d=>ref.hostname===d || ref.hostname.endsWith('.'+d)))
      || (!ref && tag && hosts.find(row=>row.includes(tag)));
    if (!matched) return;
    fetch('https://afiqaibosavbjzkffggr.supabase.co/functions/v1/bible-page-view?event=ai_entry',{
      method:'POST',body:matched[0],credentials:'omit',referrerPolicy:'no-referrer',
      cache:'no-store',redirect:'error',keepalive:true
    }).catch(()=>{});
  } catch { /* A blocked counter must never interrupt a tool. */ }
})();
