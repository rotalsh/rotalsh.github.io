---
layout: game
title: "오글자문제"
---
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@500;900&display=swap">
<style type="text/css">
  #ogeulja{--paper:#f4f7fb;--grid:#7f9fc9;--ink:#17203a;--soft:#5b6a8c;--ok:#2f7d5b;--bad:#c2410c;--cell:min(16vw,92px);
    box-sizing:border-box;max-width:640px;margin:0 auto;padding:28px 16px 36px;text-align:center;
    background:var(--paper);color:var(--ink);border-radius:10px;font-family:"Noto Serif KR",serif}
  @media (prefers-color-scheme: dark){
    #ogeulja{--paper:#141b2e;--grid:#4a6590;--ink:#e8eefc;--soft:#9aa9cb;--ok:#5fc59a;--bad:#ff8a5c}
  }
  #ogeulja *{box-sizing:border-box}
  #ogeulja button,#ogeulja input{font:inherit;color:inherit}
  #ogeulja button{background:none;border:2px solid var(--ink);border-radius:6px;padding:.5em 1.1em;cursor:pointer}
  #ogeulja button:hover{background:var(--ink);color:var(--paper)}
  #ogeulja button:disabled{opacity:.35;cursor:default}
  #ogeulja button:disabled:hover{background:none;color:inherit}
  #ogeulja :focus-visible{outline:3px solid var(--grid);outline-offset:2px}
  #ogeulja .row{display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin:14px 0}
  #ogeulja .cells.shake{animation:ogeulja-shake .35s}
  @keyframes ogeulja-shake{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
  @media (prefers-reduced-motion: reduce){#ogeulja .cells.shake{animation:none}#ogeulja .cells.shake .cell{color:var(--bad)}}
  #ogeulja input{width:min(88%,420px);font-size:1.5rem;text-align:center;padding:.4em;background:transparent;border:0;border-bottom:3px solid var(--ink);border-radius:0}
  #ogeulja input:focus{outline:none;border-bottom-color:var(--grid)}
  #ogeulja .hint{min-height:1.6em;margin-top:18px}
  #ogeulja .map{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:10px;margin-top:20px}
  #ogeulja .lv{height:92px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:1.5rem;font-weight:900}
  #ogeulja .lv small{font-size:.7rem;font-weight:500;color:var(--soft)}
  #ogeulja .lv.done{border-color:var(--ok);color:var(--ok)}
  #ogeulja .lv.locked{border-style:dashed;border-color:var(--grid);color:var(--soft);cursor:not-allowed}
  #ogeulja .lv.locked:hover{background:none;color:var(--soft)}
  #ogeulja .cells{flex-wrap:nowrap}
  #ogeulja .cell{flex:0 0 auto;--cell:min(92px,17cqw)}
  #ogeulja .lv small,#ogeulja .small,#ogeulja .hint{white-space:nowrap}
  #ogeulja{container-type:inline-size}
  #ogeulja .cells{margin:28px 0 24px;font-size:min(15cqw,4rem);font-weight:900;line-height:1.2;white-space:nowrap}
  #ogeulja .cells.ok{color:var(--ok)}
  #ogeulja .top{display:flex;justify-content:space-between;align-items:center}
  #ogeulja .rules{max-width:460px;margin:24px auto 8px;text-align:left;line-height:1.8}
  #ogeulja .rules h2{font-size:1.2rem;text-align:center;margin:0 0 12px}
  #ogeulja .rules ol{padding-left:1.4em;margin:0 0 16px}
  #ogeulja .rules li{margin-bottom:6px}
</style>
<div id="ogeulja"><div id="ogeulja-app"></div></div>
<script src="../assets/js/ogeulja.js"></script>