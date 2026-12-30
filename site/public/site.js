(function () {
  const promptText = String(window.HARDEN_KIT_PROMPT || "").trim() + "\n";
  const skillText = String(window.HARDEN_KIT_SKILL || "").trim() + "\n";
  const text = { prompt: promptText, skill: skillText };
  const view = document.getElementById("view");
  const toastEl = document.getElementById("toast");
  const tabs = Array.from(document.querySelectorAll(".tabs [role=tab]"));
  let toastTimer;

  function toast(message) {
    toastEl.textContent = message;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.textContent = ""; }, 2600);
  }

  function showTab(name) {
    view.textContent = text[name];
    for (const tab of tabs) tab.setAttribute("aria-selected", String(tab.dataset.tab === name));
  }

  async function copy(value, label) {
    try {
      await navigator.clipboard.writeText(value);
      toast(label + " copied.");
    } catch {
      const helper = document.createElement("textarea");
      helper.value = value;
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      const ok = document.execCommand("copy");
      helper.remove();
      toast(ok ? label + " copied." : "Copy failed. Select the text below.");
    }
  }

  function download(id, value) {
    const url = URL.createObjectURL(new Blob([value], { type: "text/markdown;charset=utf-8" }));
    document.getElementById(id).href = url;
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  }

  for (const tab of tabs) tab.addEventListener("click", () => showTab(tab.dataset.tab));
  document.getElementById("copy-prompt").addEventListener("click", () => copy(promptText, "Prompt"));
  document.getElementById("copy-skill").addEventListener("click", () => copy(skillText, "Skill"));
  download("dl-prompt", promptText);
  download("dl-skill", skillText);
  showTab("prompt");
})();
