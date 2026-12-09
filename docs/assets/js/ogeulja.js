/* =====================================================================
   문제 목록 (여기만 고치면 됩니다)
   { q: "문제 글자", a: ["정답1","정답2"], hint: "힌트(선택)" }
   { gate: N }  ← 이 줄 아래 문제들은 N문제를 풀어야 열립니다
   ===================================================================== */
const LEVELS = [
  { q: "안녕이라써", a: ["안녕"] },

  { gate: 1 },

  { q: "안올라가다", a: ["내려가다", "내리다"] },
  { q: "못못못하다", a: ["못하다"]},
  { q: "안먹지않다", a: ["먹다"] },
  { q: "안안심하다", a: ["걱정하다"] },
  { q: "절부절하다", a: ["안절부절못하다"] },

  { gate: 4 },

  { q: "ㄱㅅㅎㄴㄷ", a: ["감사합니다"] },
  { q: "ㅏㅑㅓㅕ는", a: ["모음", "모음들"] },
  { q: "사라지거드", a: ["받침"] },
  { q: "비아이티이", a: ["bite"] },
  { q: "티엘알엠큐", a: ["시급"] },

  { gate: 7 },

  { q: "사백칠십이", a: ["472"] },
  { q: "육의세제곱", a: ["216"] },
  { q: "엠시엑스비", a: ["1115"]},
  { q: "사천사가사", a: ["4008"] },
  { q: "로그루트만", a: ["2"] },

  { gate: 10 },

  { q: "갑분싸의분", a: ["분위기"] },
  { q: "스쿠바의비", a: ["브리딩", "breathing"] },
  { q: "지엔유의지", a: ["지엔유", "GNU"] },
  { q: "폼페이의오", a: ["V"] },
  { q: "코르푸의오", a: ["오미크론", "omicron", "\u039F", "\u03BF"] },

  { gate: 13 },

  { q: "기역아이응", a: ["강"] },
  { q: "지피지기면", a: ["백전백승", "백전불태"] },
  { q: "닭의갈비뼈", a: ["계륵"] },
  { q: "쓸다할달올", a: ["고진감래"] },
  { q: "오얏옷소매", a: ["이도", "세종대왕", "세종"] },

  { gate: 16 },

  { q: "사람옆나무", a: ["쉴 휴", "휴"] },
  { q: "이제밑마음", a: ["생각 념", "념"] },
  { q: "네모안열십", a: ["밭 전", "전"] },
  { q: "네모안네모", a: ["돌아올 회", "회"] },
  { q: "네모오네모", a: ["몸"] },

  { gate: 19 },

  { q: "덯햏짆겋듫", a: ["ㅎ", "ㅎ 받침", "히읗", "히읗 받침"] },
  { q: "찌피찌끼면", a: ["빾쩐빾씅", "빾쩐뿔태", "빽쩐빽씅", "빽쩐뿔태"] },
  { q: "뇨량과퍄량", a: ["쵸룍", "쵸룍색"] },
  { q: "일덜할길일", a: ["살"] },
  { q: "쵮곲읪횞삾", a: ["콦낪밊"] },

  { gate: 22 },

  { q: "개발자이름", a: ["석재환", "Jaehwan Seok", "rotalsh"] },
  { q: "첫번째레벨", a: ["안녕이라써"] },
  { q: "이게임링크", a: ["https://rotalsh.github.io/games/ogeulja.html", "rotalsh.github.io/games/ogeulja.html"] },
  { q: "마지막레벨", a: ["마지막레벨"] },
];
/* ===================================================================== */

(function () {
  const SAVE_KEY = "ogeulja-v1";
  const app = document.getElementById("ogeulja-app");

  // 각 문제에 need(필요 정답수)와 section(몇 번째 줄인지)을 붙입니다
  const puzzles = [];
  let need = 0, section = 0;
  for (const l of LEVELS) {
    if (l.gate !== undefined) { need = l.gate; section++; }
    else puzzles.push({ ...l, need, section });
  }

  // 정규화: 한글 조합 형태 통일(NFC) + 공백 제거 + 소문자
  const norm = s => s.normalize("NFC").replace(/\s+/g, "").toLowerCase();

  let done = new Set();
  try { done = new Set(JSON.parse(localStorage.getItem(SAVE_KEY) || "[]")); } catch (e) {}
  const save = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify([...done])); } catch (e) {} };
  const doneCount = () => puzzles.filter(p => done.has(p.q)).length;
  const isLocked = p => doneCount() < p.need;

      function showMap() {
    // section 번호별로 묶기 (한 section = 한 줄)
    const rows = [];
    puzzles.forEach((p, i) => { (rows[p.section] = rows[p.section] || []).push([p, i]); });

    // 처음으로 잠겨 있는 줄 = "다음 줄" (모두 열렸으면 마지막 줄까지 전부 표시)
    const firstLocked = rows.findIndex(r => r && isLocked(r[0][0]));
    const last = firstLocked === -1 ? rows.length - 1 : firstLocked;

    app.innerHTML = `
      <p class="small">${doneCount()} / ${puzzles.length} 해결한문제</p>
      ${rows.map((row, s) => s <= last && row ? `<div class="map">${row.map(([p, i]) => {
        const locked = isLocked(p), d = done.has(p.q);
        return `<button class="lv ${d ? "done" : ""} ${locked ? "locked" : ""}" data-i="${i}" ${locked ? "aria-disabled=true" : ""}>
          ${i + 1}<small>${locked ? `필요정답수: ${p.need}` : d ? "완료된문제" : ""}</small></button>`;
      }).join("")}</div>` : "").join("")}
      <div class="row"><button id="og-rules">플레이방법</button><button id="og-reset" class="small">기록지우기</button></div>`;

    app.querySelectorAll(".lv").forEach(b => b.onclick = () => {
      const p = puzzles[+b.dataset.i];
      if (!isLocked(p)) showLevel(+b.dataset.i);
    });
    document.getElementById("og-rules").onclick = showRules;
    document.getElementById("og-reset").onclick = () => {
      if (confirm("다지울까요?")) { done = new Set(); save(); showMap(); }
    };
  }

    function showRules() {
    app.innerHTML = `
      <p class="small top"><span></span><button id="og-back">레벨맵으로</button></p>
      <div class="rules">
        <h2>플레이방법</h2>
        <ul>
          <li>문제를읽고</li>
          <li>정답을추론</li>
          <li>다양한힌트</li>
          <li>숫자나언어</li>
          <li>문제오글자 정답길이는 모든거다됨</li>
        </ul>
      </div>`;
    document.getElementById("og-back").onclick = showMap;
  }

  function showLevel(i) {
    const p = puzzles[i];
    app.innerHTML = `
      <p class="small top"><span>${done.has(p.q) ? "완료한문제:" : ""} ${i + 1}</span><button id="og-back">레벨맵으로</button></p>
      <div class="cells" id="og-cells">${p.q}</div>
      <input id="og-ans" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="정답">
      <div class="row"><button id="og-go">정답을확인</button></div>
      <div class="hint small" id="og-hint" aria-live="polite"></div>
      <div class="row">
        <button id="og-prev" ${i > 0 ? "" : "disabled"}>이전문제로</button>
        <button id="og-next" ${i < puzzles.length - 1 && !isLocked(puzzles[i + 1]) ? "" : "disabled"}>다음문제로</button>
      </div>`;
    const input = document.getElementById("og-ans");
    const cells = document.getElementById("og-cells");
    input.focus();

    const submit = () => {
      const v = norm(input.value);
      if (!v) return;
      if (p.a.some(x => norm(x) === v)) {
        done.add(p.q); save(); cells.classList.add("ok");
        setTimeout(() => {
          const nx = puzzles[i + 1];
          nx && !isLocked(nx) ? showLevel(i + 1) : showMap();
        }, 500);
      } else {
        input.value = "";
        cells.classList.remove("shake"); void cells.offsetWidth; cells.classList.add("shake");
      }
    };
    // 한글 입력기 조합 중 Enter는 무시 (두 번 실행 방지)
    input.addEventListener("keydown", e => { if (e.key === "Enter" && !e.isComposing) submit(); });
    document.getElementById("og-go").onclick = submit;
    document.getElementById("og-back").onclick = showMap;
    document.getElementById("og-prev").onclick = () => i > 0 && showLevel(i - 1);
    document.getElementById("og-next").onclick = () => showLevel(i + 1);
  }

  showMap();
})();