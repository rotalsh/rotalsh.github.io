/* =====================================================================
   문제 목록 (여기만 고치면 됩니다)
   { q: "문제 글자", a: ["정답1","정답2"], hint: "힌트(선택)" }
   { gate: N }  ← 이 줄 아래 문제들은 N문제를 풀어야 열립니다
   ===================================================================== */
const LEVELS = [
  { q: "안녕이라써", a: ["안녕"], hint: "글자 자체가 지시문입니다." },
  { q: "가나다라?",  a: ["마"] },
  { q: "월화수목금", a: ["토", "토요일"] },
  { q: "삼곱하기칠", a: ["21", "이십일"] },
  { q: "빨강+노랑",  a: ["주황", "주황색", "오렌지"] },

  { gate: 5 },

  { q: "ㅅㅏㄱㅗㅏ", a: ["사과"], hint: "자음과 모음을 합쳐 보세요." },
  { q: "ㄱㅅㅎㄴㄷ", a: ["감사합니다"], hint: "초성만 남았습니다." },
  { q: "tkfkd",      a: ["사랑"], hint: "한글 자판으로 치면?" },
  { q: "삼의제곱은", a: ["9", "구"] },
  { q: "밤의반대는", a: ["낮"] },
];
/* ===================================================================== */

(function () {
  const SAVE_KEY = "ogeulja-v1";
  const app = document.getElementById("ogeulja-app");

  const puzzles = [];
  let need = 0;
  for (const l of LEVELS) {
    if (l.gate !== undefined) need = l.gate;
    else puzzles.push({ ...l, need });
  }

  // 정규화: 한글 조합 형태 통일(NFC) + 공백 제거 + 소문자
  const norm = s => s.normalize("NFC").replace(/\s+/g, "").toLowerCase();

  let done = new Set();
  try { done = new Set(JSON.parse(localStorage.getItem(SAVE_KEY) || "[]")); } catch (e) {}
  const save = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify([...done])); } catch (e) {} };
  const doneCount = () => puzzles.filter(p => done.has(p.q)).length;
  const isLocked = p => doneCount() < p.need;

  function showMap() {
    app.innerHTML = `
      <p class="small">${doneCount()} / ${puzzles.length} 해결</p>
      <div class="map">${puzzles.map((p, i) => {
        const locked = isLocked(p), d = done.has(p.q);
        return `<button class="lv ${d ? "done" : ""} ${locked ? "locked" : ""}" data-i="${i}" ${locked ? "aria-disabled=true" : ""}>
          ${i + 1}<small>${locked ? `${p.need}문제 필요` : d ? "완료" : ""}</small></button>`;
      }).join("")}</div>
      <div class="row"><button id="og-reset" class="small">기록 지우기</button></div>`;
    app.querySelectorAll(".lv").forEach(b => b.onclick = () => {
      const p = puzzles[+b.dataset.i];
      if (!isLocked(p)) showLevel(+b.dataset.i);
    });
    document.getElementById("og-reset").onclick = () => {
      if (confirm("모든 기록을 지울까요?")) { done = new Set(); save(); showMap(); }
    };
  }

  function showLevel(i) {
    const p = puzzles[i];
    app.innerHTML = `
      <p class="small">${i + 1}번 문제${done.has(p.q) ? " · 완료" : ""}</p>
      <div class="cells" id="og-cells">${[...p.q].map(c => `<div class="cell"><span>${c}</span></div>`).join("")}</div>
      <input id="og-ans" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="정답">
      <div class="row"><button id="og-go">확인</button><button id="og-hintbtn" ${p.hint ? "" : "hidden"}>힌트</button><button id="og-back">목록</button></div>
      <div class="hint small" id="og-hint" aria-live="polite"></div>
      <div class="row">
        <button id="og-prev" ${i > 0 ? "" : "disabled"}>이전</button>
        <button id="og-next" ${i < puzzles.length - 1 && !isLocked(puzzles[i + 1]) ? "" : "disabled"}>다음</button>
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
    document.getElementById("og-hintbtn").onclick = () => { document.getElementById("og-hint").textContent = p.hint; };
    document.getElementById("og-back").onclick = showMap;
    document.getElementById("og-prev").onclick = () => i > 0 && showLevel(i - 1);
    document.getElementById("og-next").onclick = () => showLevel(i + 1);
  }

  showMap();
})();