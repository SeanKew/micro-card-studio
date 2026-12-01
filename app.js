"use strict";

const card = document.querySelector("#card");
const form = document.querySelector("#editor-form");
const imageInput = document.querySelector("#image-input");
const cardImage = document.querySelector("#card-image");
const placeholder = document.querySelector("#photo-placeholder");
const imageStatus = document.querySelector("#image-status");
const exportButton = document.querySelector("#export-button");
const exportStatus = document.querySelector("#export-status");
const photoControls = document.querySelector("#photo-controls");
const zoom = document.querySelector("#photo-zoom");
const offsetX = document.querySelector("#photo-x");
const offsetY = document.querySelector("#photo-y");
const zoomValue = document.querySelector("#zoom-value");
const xValue = document.querySelector("#x-value");
const yValue = document.querySelector("#y-value");
const themeInput = document.querySelector("#theme-input");
const builtInOptions = document.querySelector("#built-in-templates");
const savedOptions = document.querySelector("#saved-templates");
const templateStatus = document.querySelector("#template-status");
const templateFile = document.querySelector("#template-file");
const templateJson = document.querySelector("#template-json");
const issueLink = document.querySelector("#issue-link");
const submissionText = document.querySelector("#submission-text");
const masthead = card.querySelector(".masthead");
const templateFields = Object.fromEntries(
  ["name", "accent", "paper", "ink", "border", "masthead"].map((field) => [
    field, document.querySelector("#template-" + field),
  ]),
);
const builtInTemplates = {
  classic: { name: "经典怀旧报刊风", accent: "#773b28", paper: "#f2e4c7", ink: "#302318", border: "none", masthead: "今日头版" },
  modern: { name: "现代极简黑金风", accent: "#e1bf76", paper: "#171917", ink: "#f8f2df", border: "none", masthead: "今日头版" },
  breaking: { name: "晚间快讯红黑报", accent: "#ab1d27", paper: "#fcf1e9", ink: "#201819", border: "solid", masthead: "晚间快讯" },
  film: { name: "胶片杂志文艺风", accent: "#526046", paper: "#eee3d5", ink: "#33372b", border: "double", masthead: "胶片纪事" },
};
const storageKey = "cardstudio.templates.v1";
const repository = document.querySelector('meta[name="cardstudio-repository"]')?.content.trim();
const importedOption = new Option("当前导入模板", "imported");
let templateBase = "classic";
let savedTemplates = [];
let importedTemplate;
const textFields = [
  ["#headline-input", "#card-headline"],
  ["#dateline-input", "#card-dateline"],
  ["#story-input", "#card-story"],
].map((pair) => pair.map((selector) => document.querySelector(selector)));

function updatePreview() {
  for (const [input, output] of textFields) {
    output.textContent = input.value;
  }
}

function showStatus(element, message, isError = false) {
  element.textContent = message;
  element.toggleAttribute("data-error", isError);
}

function updatePhotoFraming() {
  cardImage.style.transform = `translate(${offsetX.value}%, ${offsetY.value}%) scale(${zoom.value})`;
  zoomValue.value = Number(zoom.value).toFixed(1) + "×";
  xValue.value = offsetX.value + "%";
  yValue.value = offsetY.value + "%";
}

function resetPhotoFraming() {
  zoom.value = zoom.defaultValue;
  offsetX.value = offsetX.defaultValue;
  offsetY.value = offsetY.defaultValue;
  updatePhotoFraming();
}

function readTemplate() {
  const fields = Object.fromEntries(
    Object.entries(templateFields).map(([key, input]) => [key, input.value]),
  );
  return { version: 1, base: templateBase, ...fields };
}

function validateTemplate(value) {
  if (!value || value.version !== 1 || typeof value.base !== "string" ||
      !Object.hasOwn(builtInTemplates, value.base)) {
    throw new Error("模板版本或基础版式无效。");
  }
  const { base, accent, paper, ink, border } = value;
  if (![accent, paper, ink].every((color) => typeof color === "string" && /^#[0-9a-f]{6}$/i.test(color))) {
    throw new Error("颜色须为六位十六进制值，例如 #773b28。");
  }
  if (!["none", "solid", "double", "dashed"].includes(border)) {
    throw new Error("模板边框样式无效。");
  }
  const name = typeof value.name === "string" ? value.name.trim() : "";
  const label = typeof value.masthead === "string" ? value.masthead.trim() : "";
  if (!name || name.length > 40 || !label || label.length > 20 || /[\u0000-\u001f\u007f]/.test(name + label)) {
    throw new Error("请填写模板名称（最多 40 字）和版头标签（最多 20 字）。");
  }
  return { version: 1, base, name, accent, paper, ink, border, masthead: label };
}

function updateTemplatePreview() {
  const template = readTemplate();
  card.dataset.theme = template.base;
  card.dataset.border = template.border;
  card.style.setProperty("--accent", template.accent);
  card.style.setProperty("--paper", template.paper);
  card.style.setProperty("--type", template.ink);
  masthead.textContent = template.masthead;
}

function clearSubmission() {
  issueLink.hidden = true;
  submissionText.hidden = true;
  showStatus(templateStatus, "");
}

function applyTemplate(template) {
  templateBase = template.base;
  for (const [field, input] of Object.entries(templateFields)) {
    input.value = template[field];
  }
  clearSubmission();
  updateTemplatePreview();
}

function selectTemplate() {
  const value = themeInput.value;
  if (value === "imported") {
    applyTemplate(importedTemplate);
  } else if (value.startsWith("saved:")) {
    applyTemplate(savedTemplates[Number(value.slice(6))]);
  } else {
    applyTemplate({ base: value, ...builtInTemplates[value] });
  }
}

function renderSavedTemplates() {
  savedOptions.replaceChildren(...savedTemplates.map((template, index) =>
    new Option(template.name, "saved:" + index),
  ));
  savedOptions.hidden = savedTemplates.length === 0;
}

function restoreSavedTemplates() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
    savedTemplates = stored.map(validateTemplate);
    renderSavedTemplates();
  } catch {
    showStatus(templateStatus, "未能读取本机保存的模板。", true);
  }
}

function saveTemplate(template) {
  const next = [...savedTemplates];
  const existing = next.findIndex((saved) => saved.name === template.name);
  const index = existing === -1 ? next.length : existing;
  next[index] = template;
  try {
    localStorage.setItem(storageKey, JSON.stringify(next));
  } catch {
    showStatus(templateStatus, "无法写入本机存储，请使用 JSON 导出保留模板。", true);
    return;
  }
  savedTemplates = next;
  renderSavedTemplates();
  themeInput.value = "saved:" + index;
  applyTemplate(template);
  showStatus(templateStatus, existing === -1 ? "已保存到我的模板。" : "已更新同名模板。");
}

function downloadFile(url, filename) {
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
}

function exportTemplate(template) {
  const json = JSON.stringify(template, null, 2);
  downloadFile("data:application/json;charset=utf-8," + encodeURIComponent(json), "cardstudio-template.json");
  showStatus(templateStatus, "模板 JSON 已生成。");
}

async function importTemplate(file) {
  clearSubmission();
  try {
    if (file?.size > 16384) throw new Error("模板文件须小于或等于 16 KB。");
    const text = file ? await file.text() : templateJson.value;
    if (!text.trim()) throw new Error("请选择文件或粘贴模板 JSON。");
    if (text.length > 16384) throw new Error("模板 JSON 过长。");
    importedTemplate = validateTemplate(JSON.parse(text));
    importedOption.textContent = importedTemplate.name + "（已导入）";
    themeInput.append(importedOption);
    themeInput.value = importedOption.value;
    applyTemplate(importedTemplate);
    showStatus(templateStatus, "已导入并应用，点击「保存为我的模板」可在本机保留。");
  } catch (error) {
    showStatus(templateStatus, error instanceof SyntaxError ? "无法解析模板 JSON，请检查格式。" : error.message, true);
  } finally {
    templateFile.value = "";
  }
}

async function publishTemplate(template) {
  const title = "模板投稿：" + template.name;
  const body = "请将以下 CardStudio 模板加入模板库。\n\n```json\n" +
    JSON.stringify(template, null, 2) + "\n```";
  if (/^[a-z\d-]+\/[a-z\d_.-]+$/i.test(repository ?? "")) {
    const url = new URL(`https://github.com/${repository}/issues/new`);
    url.search = new URLSearchParams({ title, body });
    issueLink.href = url.href;
    issueLink.hidden = false;
    issueLink.click();
    showStatus(templateStatus, "投稿草稿已生成，请在 GitHub 确认提交。");
    return;
  }
  const text = title + "\n\n" + body;
  try {
    await navigator.clipboard.writeText(text);
    showStatus(templateStatus, "未配置投稿仓库，已复制模板投稿文本。");
  } catch {
    submissionText.value = text;
    submissionText.hidden = false;
    submissionText.select();
    showStatus(templateStatus, "未配置投稿仓库且无法自动复制，请手动复制下方文本。");
  }
}

function withCurrentTemplate(action) {
  return () => {
    clearSubmission();
    try {
      action(validateTemplate(readTemplate()));
    } catch (error) {
      showStatus(templateStatus, error.message, true);
    }
  };
}

function readImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.onabort = () => reject(new Error("Image read cancelled"));
    reader.readAsDataURL(file);
  });
}

let selection = 0;

async function updateImage() {
  const currentSelection = ++selection;
  const [file] = imageInput.files;
  cardImage.hidden = true;
  cardImage.removeAttribute("src");
  placeholder.hidden = false;
  photoControls.disabled = true;
  resetPhotoFraming();

  if (!file) {
    showStatus(imageStatus, "图片仅在本机读取。");
    return;
  }

  showStatus(imageStatus, "正在读取图片…");
  try {
    const dataUrl = await readImage(file);
    const image = new Image();
    image.src = dataUrl;
    await image.decode();
    if (currentSelection !== selection) return;
    cardImage.src = dataUrl;
    cardImage.hidden = false;
    placeholder.hidden = true;
    photoControls.disabled = false;
    showStatus(imageStatus, "配图已更新。");
  } catch {
    if (currentSelection !== selection) return;
    imageInput.value = "";
    showStatus(imageStatus, "无法读取这张图片，请选择其他图片。", true);
  }
}

async function exportCard() {
  exportButton.disabled = true;
  showStatus(exportStatus, "正在生成 PNG…");
  try {
    if (!window.htmlToImage) {
      throw new Error("Export library did not load");
    }
    const png = await window.htmlToImage.toPng(card, { pixelRatio: 2 });
    downloadFile(png, "cardstudio-frontpage.png");
    showStatus(exportStatus, "PNG 已生成。");
  } catch (error) {
    console.error("PNG export failed", error);
    showStatus(exportStatus, "导出失败，请检查网络后重试。", true);
  } finally {
    exportButton.disabled = false;
  }
}

form.addEventListener("submit", (event) => event.preventDefault());
for (const [input] of textFields) input.addEventListener("input", updatePreview);
imageInput.addEventListener("change", updateImage);
photoControls.addEventListener("input", updatePhotoFraming);
document.querySelector("#reset-photo").addEventListener("click", resetPhotoFraming);
themeInput.addEventListener("change", selectTemplate);
for (const input of Object.values(templateFields)) {
  input.addEventListener("input", () => {
    clearSubmission();
    updateTemplatePreview();
  });
}
document.querySelector("#save-template").addEventListener("click", withCurrentTemplate(saveTemplate));
document.querySelector("#export-template").addEventListener("click", withCurrentTemplate(exportTemplate));
document.querySelector("#publish-template").addEventListener("click", withCurrentTemplate(publishTemplate));
document.querySelector("#import-template").addEventListener("click", () => importTemplate());
templateFile.addEventListener("change", () => {
  if (templateFile.files.length) importTemplate(templateFile.files[0]);
});
exportButton.addEventListener("click", exportCard);
builtInOptions.replaceChildren(...Object.entries(builtInTemplates).map(([base, template]) =>
  new Option(template.name, base),
));
selectTemplate();
restoreSavedTemplates();
updatePreview();
