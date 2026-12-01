"use strict";

const card = document.querySelector("#card");
const form = document.querySelector("#editor-form");
const imageInput = document.querySelector("#image-input");
const cardImage = document.querySelector("#card-image");
const placeholder = document.querySelector("#photo-placeholder");
const imageStatus = document.querySelector("#image-status");
const exportButton = document.querySelector("#export-button");
const exportStatus = document.querySelector("#export-status");
const textFields = [
  ["#headline-input", "#card-headline"],
  ["#dateline-input", "#card-dateline"],
  ["#story-input", "#card-story"],
].map((pair) => pair.map((selector) => document.querySelector(selector)));

function updatePreview() {
  for (const [input, output] of textFields) {
    output.textContent = input.value;
  }
  card.dataset.theme = document.querySelector("#theme-input").value;
}

function showStatus(element, message, isError = false) {
  element.textContent = message;
  element.toggleAttribute("data-error", isError);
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
    const link = document.createElement("a");
    link.href = png;
    link.download = "cardstudio-frontpage.png";
    document.body.append(link);
    link.click();
    link.remove();
    showStatus(exportStatus, "PNG 已生成。");
  } catch (error) {
    console.error("PNG export failed", error);
    showStatus(exportStatus, "导出失败，请检查网络后重试。", true);
  } finally {
    exportButton.disabled = false;
  }
}

form.addEventListener("submit", (event) => event.preventDefault());
form.addEventListener("input", updatePreview);
imageInput.addEventListener("change", updateImage);
exportButton.addEventListener("click", exportCard);
updatePreview();
