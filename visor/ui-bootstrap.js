import { interfaceLanguage, setInterfaceLanguage, ui } from "./ui-language.js";
const root = document.body;
document.documentElement.lang = interfaceLanguage;
function translate(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    if (node.parentElement?.closest("script,style,textarea,code,pre")) return;
    const text = node.data.trim();
    const translated = ui(text);
    if (text !== translated) node.data = node.data.replace(text, translated);
    return;
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return;
  for (const attr of ["title","aria-label","placeholder"]) {
    if (node.hasAttribute(attr)) node.setAttribute(attr, ui(node.getAttribute(attr)));
  }
  const nodes = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
  while (nodes.nextNode()) translate(nodes.currentNode);
  for (const el of node.querySelectorAll("[title],[aria-label],[placeholder]")) {
    for (const attr of ["title","aria-label","placeholder"]) {
      if (el.hasAttribute(attr)) {
        const text = el.getAttribute(attr);
        const label = ui(text);
        if (label !== text) el.setAttribute(attr, label);
      }
    }
  }
}
if (interfaceLanguage === "en") {
  translate(root);
  // Menus and dialogs can also insert static labels after startup.
  const observer = new MutationObserver(records => {
    for (const change of records) { if (change.type === "characterData") translate(change.target); else for (const node of change.addedNodes) translate(node); }
  });
  observer.observe(root,{childList:true,subtree:true,characterData:true});
}
const header = document.querySelector("#panel header");
if (header) {
  const nextLanguage = interfaceLanguage === "en" ? "es" : "en";
  const nextLabel = nextLanguage === "es" ? "Español" : "English";
  function makeSwitcher(label, confirmReload) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn";
    button.textContent = label;
    button.addEventListener("click", () => {
      if (!confirmReload || confirm(ui("¿Cambiar el idioma del menú y volver al título?"))) {
        setInterfaceLanguage(nextLanguage);
      }
    });
    return button;
  }
  header.append(makeSwitcher(interfaceLanguage === "en" ? "Menu language: English" : "Idioma del menú: Español", true));
  const startup = makeSwitcher(nextLabel, false);
  startup.id = "ui-language-startup";
  root.append(startup);
  const style = document.createElement("style");
  style.textContent = "#ui-language-startup{display:none;position:fixed;top:16px;right:16px;z-index:1000;padding:8px 14px} .ui-choosing-camera #ui-language-startup{display:block}";
  document.head.append(style);
}
