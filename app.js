"use strict";

const englishMessages = {
  "无法给图案着色，已保留原图。": "The image could not be recolored. The original is still shown.",
  "已复制图片生成指令，请在 Gemini 粘贴并生成图片。": "Image prompt copied. Paste it into Gemini to generate the image.",
  "请选择 15 MB 以内的 PNG、JPG 或 WebP 模板图案。": "Choose a PNG, JPG, or WebP template image up to 15 MB.",
  "无法读取这张模板图案，请换一张图片再试。": "Could not open this template image. Try a different one.",
  "模板图案太大，请缩小图片后重试。": "The template image is too large. Resize it and try again.",
  "模板图案已移除。保存后会更新本机样式。": "Template image removed. Save to update your local style.",
  "模板图案格式无效或体积过大。": "The template image format is unsupported or the image is too large.",
  "请选择 1 MB 以内的样式文件。": "Choose a style file up to 1 MB.",
  "请下载这个样式文件，并在 GitHub 帖子中附上文件，以便保留模板图案。": "Download the style file and attach it to the GitHub issue to include the template image.",
  "投稿草稿已生成。请下载样式文件并添加到 GitHub 草稿，再确认提交。": "Submission draft created. Download the style file and attach it to the GitHub draft before submitting.",
  "已填入标题和正文。请检查卡片预览。": "Headline and story filled in. Check the card preview.",
  "未能识别标题和正文。请复制包含「标题：」和「正文：」的完整回复。": "Could not identify the headline and story. Copy the complete reply with “Headline:” and “Story:” labels.",
  "这段回复里没有可用的样式字段。请复制 AI 返回的完整 JSON。": "This reply has no usable style fields. Copy the full JSON returned by the AI.",
  "请手动复制弹窗里的指令。": "Copy the prompt from the dialog.",
  "已复制写作指令，请在打开的 AI 页面直接粘贴": "Writing prompt copied. Paste it into the AI chat that just opened.",
  "已复制样式生成指令，请在打开的 AI 页面粘贴。": "Style prompt copied. Paste it into the AI chat that just opened.",
  "已复制，请在 AI 页面粘贴。": "Copied. Paste it into the AI chat.",
  "文字已全选，请按 Ctrl+C、⌘C 或使用设备的复制菜单。": "Text selected. Press Ctrl+C or ⌘C, or use your device’s Copy menu.",
  "推广链接无效": "Invalid share link",
  "暂无推广链接": "No share link",
  "请输入以 https:// 或 http:// 开头的有效链接。": "Enter a valid link starting with https:// or http://.",
  "链接为空，卡片将显示文字提示。": "The link is empty. Your card will show a text notice.",
  "访问链接": "Visit link",
  "二维码库未加载，卡片将显示文字链接。": "The QR code library did not load. Your card will show a text link.",
  "扫码访问": "Scan to visit",
  "无法生成清晰二维码，卡片将显示文字链接。可尝试使用短链。": "The QR code would be too dense. Your card will show a text link. Try a shorter link.",
  "模板版本或基础版式无效。": "Unsupported style version or base.",
  "颜色须为六位十六进制值，例如 #773b28。": "Enter a color as a six-digit hex code, like #773b28.",
  "模板边框样式无效。": "This border style is unavailable.",
  "这个样式的排版或字体无法使用。": "This layout or typeface is unavailable.",
  "请填写模板名称（最多 40 字）和报纸名称（最多 32 字）。": "Enter a style name (up to 40 characters) and a newspaper name (up to 32 characters).",
  "请粘贴完整的样式回复，或选择一个样式文件。": "Paste the full style reply or choose a style file.",
  "我的新样式": "My new style",
  "当前导入模板": "Imported style",
  "（已导入）": " (imported)",
  "未能读取本机保存的模板。": "Could not read your saved styles.",
  "无法保存到本机，可以用「下载样式文件」保留。": "Could not save on this device. Use “Download style file” to keep a copy.",
  "已保存到我的模板。": "Saved to My Styles.",
  "已更新同名模板。": "Updated the style with that name.",
  "样式文件已生成，可以发给其他人使用。": "Your style file is ready to share.",
  "请选择样式文件或粘贴样式代码。": "Choose a style file or paste the style code.",
  "样式代码太长。": "The style code is too long.",
  "已应用这个样式，点击「存到我的样式」可在本机保留。": "Style applied. Select “Save to My Styles” to keep it on this device.",
  "无法打开这个样式，请检查文件或复制的内容是否完整。": "Could not open this style. Check that the file or pasted text is complete.",
  "模板投稿：": "Style submission: ",
  "请将以下 CardStudio 模板加入模板库。": "Please add the following style to the CardStudio library.",
  "投稿草稿已生成，请在 GitHub 确认提交。": "Submission draft created. Confirm it in GitHub.",
  "未配置投稿仓库，已复制模板投稿文本。": "No submission repository is set. The submission text was copied.",
  "未配置投稿仓库且无法自动复制，请手动复制下方文本。": "No submission repository is set and automatic copying failed. Copy the text below.",
  "一张卡片最多放 10 张贴纸，请先移除一张。": "A card can hold up to 10 stickers. Remove one first.",
  "已加到卡片，可调整位置、大小和角度。": "Sticker added. You can move, resize, or rotate it.",
  "请选择 2 MB 以内的 PNG、JPG 或 WebP 图片。": "Choose a PNG, JPG, or WebP image up to 2 MB.",
  "这张图片打不开，请换一张再试。": "Could not open this image. Try a different one.",
  "图片仅在本机读取。": "Your photo stays on this device.",
  "正在读取图片…": "Reading your photo…",
  "配图已更新。": "Photo updated.",
  "无法读取这张图片，请选择其他图片。": "Could not read this photo. Please choose another.",
  "正在生成 PNG…": "Creating the image…",
  "PNG 已生成。": "Your image is ready.",
  "导出失败，请检查网络后重试。": "Download failed. Check your connection and try again.",
  "先写几个字，再添加文字贴纸。": "Type a few words before adding a text sticker.",
  "已移除贴纸。": "Sticker removed.",
  "独家": "Exclusive",
  "好消息": "Good news",
};

const card = document.querySelector("#card");
const form = document.querySelector("#editor-form");
const imageInput = document.querySelector("#image-input");
const cardImage = document.querySelector("#card-image");
const photoFrame = cardImage.closest(".photo");
const placeholder = document.querySelector("#photo-placeholder");
const imageStatus = document.querySelector("#image-status");
const exportButton = document.querySelector("#export-button");
const exportStatus = document.querySelector("#export-status");
const promotionUrl = document.querySelector("#promotion-url");
const promotionEnabled = document.querySelector("#promotion-enabled");
const promotionStatus = document.querySelector("#promotion-status");
const cardPromotion = document.querySelector("#card-promotion");
const promotionQr = document.querySelector("#promotion-qr");
const promotionCaption = document.querySelector("#promotion-caption");
const promotionLink = document.querySelector("#promotion-link");
const resetPhoto = document.querySelector("#reset-photo");
const themeInput = document.querySelector("#theme-input");
const builtInOptions = document.querySelector("#built-in-templates");
const savedOptions = document.querySelector("#saved-templates");
const templateStatus = document.querySelector("#template-status");
const templateFile = document.querySelector("#template-file");
const patternFile = document.querySelector("#template-pattern-file");
const cardPattern = document.querySelector("#card-template-pattern");
const removePattern = document.querySelector("#remove-template-pattern");
const patternTint = document.querySelector("#template-pattern-tint");
const patternTintControl = document.querySelector("#pattern-tint-control");
const patternLimit = 600_000;
const styleFileLimit = 1_000_000;
const patternDataUrl = /^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/;
let templatePattern = "";
let lastTint = "";
let patternWork;
let decodedPattern;
const templateJson = document.querySelector("#template-json");
const issueLink = document.querySelector("#issue-link");
const submissionText = document.querySelector("#submission-text");
const masthead = card.querySelector(".masthead");
const templateFields = Object.fromEntries(
  ["name", "accent", "paper", "ink", "border", "masthead", "layout", "typeface"].map((field) => [
    field, document.querySelector("#template-" + field),
  ]),
);
const builtInTemplates = {
  classic: { name: "1900 年代 · 古典铅印", accent: "#44372a", paper: "#efe8d7", ink: "#211d18", border: "double", masthead: "THE DAILY CHRONICLE", layout: "photo-top" },
  breaking: { name: "1940 年代 · 晚间号外", accent: "#431f19", paper: "#f1dfba", ink: "#211b14", border: "none", masthead: "THE EVENING GAZETTE", layout: "photo-right" },
  film: { name: "1870 年代 · 西部周报", accent: "#56341e", paper: "#efddbb", ink: "#292015", border: "double", masthead: "THE WEEKLY CHRONICLER", layout: "story-top" },
  modern: { name: "1950 年代 · 都市快报", accent: "#a12f2e", paper: "#e9e8e0", ink: "#202222", border: "none", masthead: "THE METRO EXPRESS", layout: "photo-left" },
};
const englishTemplateNames = {
  classic: "1900s · Classic Letterpress",
  breaking: "1940s · Evening Extra",
  film: "1870s · Western Weekly",
  modern: "1950s · Metro Express",
};
const layouts = ["photo-top", "story-top", "photo-left", "photo-right"];
const typefaces = ["original", "serif", "sans", "newsprint", "rounded", "mono", "brush", "condensed"];
const borders = ["none", "solid", "double", "dashed"];
const hexColor = /^#[0-9a-f]{6}$/i;
const promptDialog = document.querySelector("#prompt-dialog");
const promptDialogText = document.querySelector("#prompt-dialog-text");
const aiWritingStatus = document.querySelector("#ai-writing-status");
const aiWritingReply = document.querySelector("#ai-writing-reply");
const aiReplyStatus = document.querySelector("#ai-reply-status");
const templateAiStatus = document.querySelector("#template-ai-status");
const promptCopyStatus = document.querySelector("#prompt-copy-status");
const languageButtons = document.querySelectorAll("[data-language]");
const languageKey = "cardstudio.language";
let language = "zh";
const localizedText = Array.from(document.querySelectorAll("[data-en]"), (element) => ({
  element, zh: element.textContent, en: element.dataset.en,
}));
const localizedAttributes = ["aria-label", "label", "placeholder", "alt"].flatMap((attribute) =>
  Array.from(document.querySelectorAll(`[data-en-${attribute}]`), (element) => ({
    element, attribute, zh: element.getAttribute(attribute), en: element.getAttribute("data-en-" + attribute),
  })),
);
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
const stickerLayer = document.querySelector("#card-stickers");
const previewRemoveSticker = document.querySelector("#preview-remove-sticker");
const stickerControls = document.querySelector("#sticker-controls");
const stickerSelect = document.querySelector("#sticker-select");
const stickerText = document.querySelector("#sticker-text");
const stickerImage = document.querySelector("#sticker-image");
const stickerStatus = document.querySelector("#sticker-status");
const stickerSliders = Object.fromEntries(["x", "y", "size", "angle"].map((key) => [
  key, document.querySelector("#sticker-" + key),
]));
const stickers = [];
const photoFraming = { x: 0, y: 0, size: 1, angle: 0 };
const photoOffsetRange = { min: -100, max: 100 };
const photoRanges = { x: photoOffsetRange, y: photoOffsetRange, size: { min: 0.5, max: 2.5 } };
const canvasPointers = new Map();
let canvasGesture;

function updatePreview() {
  for (const [input, output] of textFields) {
    output.textContent = input.value;
  }
}

function translate(message) {
  return language === "en" && Object.hasOwn(englishMessages, message) ? englishMessages[message] : message;
}

function templateName(base) {
  return language === "en" ? englishTemplateNames[base] : builtInTemplates[base].name;
}

function preferredLanguage() {
  try {
    const preference = localStorage.getItem(languageKey);
    if (preference === "zh" || preference === "en") return preference;
  } catch {
    // The editor still works when browser storage is unavailable.
  }
  return /^zh\b/i.test(navigator.language) ? "zh" : "en";
}

function setLanguage(nextLanguage) {
  const selected = themeInput.value;
  const canRename = Object.hasOwn(builtInTemplates, selected) &&
    templateFields.name.value === templateName(selected);
  language = nextLanguage;
  document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  for (const item of localizedText) item.element.textContent = item[language];
  for (const item of localizedAttributes) item.element.setAttribute(item.attribute, item[language]);
  for (const element of document.querySelectorAll("[data-message]")) {
    element.textContent = translate(element.dataset.message);
  }
  for (const button of languageButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  }
  for (const option of builtInOptions.children) option.textContent = templateName(option.value);
  if (canRename) templateFields.name.value = templateName(selected);
  if (importedTemplate) importedOption.textContent = importedTemplate.name + translate("（已导入）");
}

function showStatus(element, message, isError = false) {
  element.dataset.message = message;
  element.textContent = translate(message);
  element.toggleAttribute("data-error", isError);
}

async function copyPrompt(prompt, status, successMessage) {
  try {
    await navigator.clipboard.writeText(prompt);
    showStatus(status, successMessage);
  } catch {
    showStatus(status, "请手动复制弹窗里的指令。");
    showStatus(promptCopyStatus, "");
    promptDialogText.value = prompt;
    if (!promptDialog.open) promptDialog.showModal();
    promptDialogText.focus();
    promptDialogText.select();
  }
}

function buildWritingPrompt() {
  const [headline, dateline, story] = textFields.map(([input]) => input.value.trim());
  if (language === "en") {
    return [
      "Help me write an English newspaper-style share card. Return a headline, an optional subtitle or date, and a short story that I can paste into the card.",
      "Keep the headline under 12 words and the story under 45 words. Preserve the facts below. If there is not enough information, ask me what I want to cover.",
      "Use this exact format so CardStudio can read your reply:",
      "Headline: …\nSubtitle: …\nStory: …",
      "",
      "Current headline: " + (headline || "(empty)"),
      "Current subtitle or date: " + (dateline || "(empty)"),
      "Current story draft: " + (story || "(empty)"),
    ].join("\n");
  }
  return [
    "请帮我编辑一张中文报纸风格的分享卡片。根据下面的素材，分别给出一行主标题、一行可选的副标题或日期，以及一段可直接粘贴的正文。",
    "标题尽量不超过 28 字，正文尽量不超过 80 字。语气自然、重点明确。保留已知事实，不编造日期或数字；素材不足时先问我想写什么。",
    "请按以下格式直接回复，方便 CardStudio 自动填入：",
    "标题：…\n副标题：…\n正文：…",
    "",
    "当前标题：" + (headline || "（未填写）"),
    "当前副标题或日期：" + (dateline || "（未填写）"),
    "当前正文：" + (story || "（未填写）"),
  ].join("\n");
}

function buildTemplatePrompt() {
  const example = {
    version: 1, base: "classic", name: "Vintage Front Page", masthead: "THE DAILY NEWS",
    accent: "#44372a", paper: "#efe8d7", ink: "#211d18",
    border: "double", layout: "photo-top", typeface: "serif",
  };
  const schema = "base: classic / breaking / film / modern\n" +
    "border: none / solid / double / dashed\n" +
    "layout: photo-top / story-top / photo-left / photo-right\n" +
    "typeface: " + typefaces.join(" / ");
  if (language === "en") {
    return [
      "Create a vintage newspaper style for CardStudio. Reply with ONE JSON object only. Start with { and end with }. Do not add Markdown, comments, links, or explanations.",
      "Keep all the keys below and keep version set to 1. Use a short style name (max 40 characters) and newspaper name (max 32). Use #RRGGBB colors with readable contrast.",
      "Allowed values:", schema, "", "Valid example:",
      JSON.stringify(example, null, 2),
    ].join("\n");
  }
  return [
    "请为 CardStudio 设计一款复古报纸样式。只回复一个 JSON 对象。用 { 开头、用 } 结尾。不要添加 Markdown、注释、链接或解释。",
    "保留下方全部字段名，version 固定为 1。name 写样式名称（最多 40 字），masthead 写报纸名称（最多 32 字）。三项颜色都用 #RRGGBB，保证文字清晰。",
    "以下字段只能从各行选一个值：", schema, "", "合法示例：",
    JSON.stringify(example, null, 2),
  ].join("\n");
}

function buildPatternPrompt() {
  if (language === "en") {
    return "Generate one actual portrait 3:4 image for a vintage newspaper card background. " +
      "Use warm, pale paper and a subtle decorative border near the edges. Leave the center and top light and mostly blank so I can add my own headline, photo, and story later. " +
      "Do not include words, letters, numbers, QR codes, logos, or sample photos. Return the image only, without code or a written description.";
  }
  return "请直接生成一张竖版 3:4 的复古报纸底图。用浅色暖调纸张和细腻纸纹，把装饰边框放在四周。顶部和中间保持浅色、大面积留白，方便我之后放入标题、配图和正文。" +
    "不要画文字、字母、数字、二维码、标志或示例照片。请只返回生成的图片。";
}

function unwrapAiReply(text) {
  const fenced = text.match(/(?:^|\n)[ \t]*```(?:json|text|markdown|md)?\s*([\s\S]*?)\s*```(?=\s|$)/i);
  return (fenced?.[1] ?? text).trim();
}

function readWritingReply(text) {
  const reply = unwrapAiReply(text);
  if (reply.startsWith("{")) {
    try {
      const value = JSON.parse(reply);
      return {
        headline: value.headline ?? value.title,
        dateline: value.dateline ?? value.subtitle,
        story: value.story ?? value.body ?? value.content,
      };
    } catch {
      return {};
    }
  }
  const sections = {};
  const labels = {
    headline: /^(?:主标题|标题|headline|title)$/i,
    dateline: /^(?:副标题(?:\s*[/／或]\s*日期(?:栏)?)?|日期(?:栏)?|subtitle(?:\s*(?:\/|or)\s*date)?|date|dateline)$/i,
    story: /^(?:正文(?:内容)?|内容|story|body|content)$/i,
  };
  let active;
  for (const line of reply.split(/\r?\n/)) {
    const heading = line.trim()
      .replace(/^(?:#{1,6}\s+|[-*+]\s+|\d+[.、)]\s*)/, "")
      .replace(/^(?:\*\*|__)([^*_]+?)[:：](?:\*\*|__)/, "$1：")
      .replace(/^(?:\*\*|__)([^*_]+?)(?:\*\*|__)/, "$1");
    const colon = heading.search(/[:：]/);
    const label = colon === -1 ? heading : heading.slice(0, colon);
    const field = Object.keys(labels).find((key) => labels[key].test(label.trim()));
    if (field && !Object.hasOwn(sections, field)) {
      active = field;
      sections[field] = [colon === -1 ? "" : heading.slice(colon + 1).trim()];
    } else if (active) {
      sections[active].push(line);
    }
  }
  if (!Object.keys(sections).length) {
    const markdown = reply.match(/^#\s+([^\n]+)\n(?:\s*##\s+([^\n]+)\n)?([\s\S]+)$/);
    if (markdown) return { headline: markdown[1], dateline: markdown[2], story: markdown[3] };
  }
  return Object.fromEntries(Object.entries(sections).map(([key, lines]) => [key, lines.join("\n").trim()]));
}

function applyWritingReply(text = aiWritingReply.value) {
  const { headline, dateline, story } = readWritingReply(text);
  if (typeof headline !== "string" || !headline.trim() || typeof story !== "string" || !story.trim()) {
    showStatus(aiReplyStatus, "未能识别标题和正文。请复制包含「标题：」和「正文：」的完整回复。", true);
    return;
  }
  textFields[0][0].value = headline.trim().replace(/\s*\r?\n\s*/g, " ");
  if (typeof dateline === "string") textFields[1][0].value = dateline.trim().replace(/\s*\r?\n\s*/g, " ");
  textFields[2][0].value = story.trim();
  updatePreview();
  showStatus(aiReplyStatus, "已填入标题和正文。请检查卡片预览。");
}

function parseHttpUrl(value) {
  try {
    const url = new URL(value);
    if (["http:", "https:"].includes(url.protocol) && !url.username && !url.password) {
      return url;
    }
  } catch {
    // An incomplete or empty link is common while editing.
  }
  return null;
}

function updatePromotion() {
  cardPromotion.hidden = !promotionEnabled.checked;
  promotionQr.hidden = true;
  promotionQr.removeAttribute("src");
  promotionLink.hidden = true;
  promotionLink.removeAttribute("href");
  showStatus(promotionStatus, "");
  if (cardPromotion.hidden) return;

  const value = promotionUrl.value.trim();
  const url = parseHttpUrl(value);
  if (!url) {
    showStatus(promotionCaption, value ? "推广链接无效" : "暂无推广链接");
    showStatus(promotionStatus, value ? "请输入以 https:// 或 http:// 开头的有效链接。" : "链接为空，卡片将显示文字提示。", Boolean(value));
    return;
  }

  showStatus(promotionCaption, "访问链接");
  promotionLink.href = url.href;
  promotionLink.textContent = url.href.slice(url.protocol.length + 2);
  promotionLink.title = url.href;
  promotionLink.hidden = false;

  if (typeof window.qrcode !== "function") {
    showStatus(promotionStatus, "二维码库未加载，卡片将显示文字链接。");
    return;
  }
  try {
    if (url.href.length > 350) throw new Error("Promotion URL too long");
    const qr = window.qrcode(0, "L");
    qr.addData(url.href);
    qr.make();
    // Keep modules large enough to scan even at the mobile card size.
    if (qr.getModuleCount() > 49) throw new Error("Promotion QR too dense");
    const svg = qr.createSvgTag(1, 4).replace("<svg ", '<svg shape-rendering="crispEdges" ');
    promotionQr.src = "data:image/svg+xml;base64," + btoa(svg);
    promotionQr.hidden = false;
    showStatus(promotionCaption, "扫码访问");
  } catch {
    showStatus(promotionStatus, "无法生成清晰二维码，卡片将显示文字链接。可尝试使用短链。");
  }
}

function updatePhotoFraming() {
  const { x, y, size } = photoFraming;
  cardImage.style.transform = `translate(${x}%, ${y}%) scale(${size})`;
}

function pointerGeometry() {
  const [first, second] = canvasPointers.values();
  if (!second) return { x: first.clientX, y: first.clientY, distance: 1, angle: 0 };
  const dx = second.clientX - first.clientX;
  const dy = second.clientY - first.clientY;
  return {
    x: first.clientX + dx / 2,
    y: first.clientY + dy / 2,
    distance: Math.max(1, Math.hypot(dx, dy)),
    angle: Math.atan2(dy, dx),
  };
}

function readGesture(sticker, start) {
  const frame = sticker ? stickerLayer : photoFrame;
  const rect = frame.getBoundingClientRect();
  const width = frame.clientWidth;
  const height = frame.clientHeight;
  const originX = rect.left + frame.clientLeft + (sticker ? 0 : width / 2);
  const originY = rect.top + frame.clientTop + (sticker ? 0 : height / 2);
  const state = sticker ?? photoFraming;
  return {
    sticker, width, height, originX, originY, start,
    centerX: originX + width * state.x / 100,
    centerY: originY + height * state.y / 100,
    size: state.size, angle: state.angle,
  };
}

function startCanvasGesture(event) {
  if (event.target.closest("[data-layout-handle]")) return;
  if (event.button !== 0 || canvasPointers.size >= 2 ||
      (canvasPointers.size && event.pointerType !== "touch")) return;
  let sticker = canvasGesture?.sticker;
  if (!canvasPointers.size) {
    const element = event.target.closest(".card-sticker");
    sticker = stickers.find((item) => item.element === element);
    if (!sticker && (cardImage.hidden || !photoFrame.contains(event.target))) return;
    if (sticker) selectSticker(stickers.indexOf(sticker));
  }
  event.preventDefault();
  canvasPointers.set(event.pointerId, event);
  card.setPointerCapture(event.pointerId);
  canvasGesture = readGesture(sticker, pointerGeometry());
}

function fitRange(value, range) {
  return Number(Math.min(Number(range.max), Math.max(Number(range.min), value)).toFixed(2));
}

function moveCanvasGesture(event) {
  if (!canvasPointers.has(event.pointerId)) return;
  canvasPointers.set(event.pointerId, event);
  applyCanvasTransform(canvasGesture, pointerGeometry());
}

function applyCanvasTransform(gesture, now) {
  const { sticker, start, width, height, originX, originY, centerX, centerY, size, angle } = gesture;
  if (!width || !height || (sticker ? !sticker.element.isConnected : cardImage.hidden)) return;
  const ranges = sticker ? stickerSliders : photoRanges;
  const nextSize = fitRange(size * now.distance / start.distance, ranges.size);
  const scale = nextSize / size;
  const rotation = sticker ? now.angle - start.angle : 0;
  const dx = centerX - start.x;
  const dy = centerY - start.y;
  const nextX = now.x + scale * (dx * Math.cos(rotation) - dy * Math.sin(rotation));
  const nextY = now.y + scale * (dx * Math.sin(rotation) + dy * Math.cos(rotation));
  const x = fitRange(100 * (nextX - originX) / width, ranges.x);
  const y = fitRange(100 * (nextY - originY) / height, ranges.y);

  if (sticker) {
    const degrees = angle + rotation * 180 / Math.PI;
    const nextAngle = rotation ? ((degrees + 180) % 360 + 360) % 360 - 180 : angle;
    Object.assign(sticker, { x, y, size: nextSize, angle: fitRange(nextAngle, ranges.angle) });
    positionSticker(sticker);
    if (stickers[stickerSelect.value] === sticker) syncStickerSliders();
  } else {
    Object.assign(photoFraming, { x, y, size: nextSize });
    updatePhotoFraming();
  }
}

function endCanvasGesture(event) {
  if (!canvasPointers.delete(event.pointerId)) return;
  if (canvasPointers.size) canvasGesture = readGesture(canvasGesture.sticker, pointerGeometry());
  else canvasGesture = undefined;
}

function zoomPhotoWithWheel(event) {
  if (cardImage.hidden || canvasPointers.size) return;
  const unit = event.deltaMode;
  const delta = event.deltaY * (unit === 1 ? 16 : unit === 2 ? photoFrame.clientHeight : 1);
  if (!delta) return;
  event.preventDefault();
  const start = { x: event.clientX, y: event.clientY, distance: 1 };
  const factor = Math.exp(-Math.max(-150, Math.min(150, delta)) * 0.002);
  applyCanvasTransform(readGesture(null, start), { ...start, distance: factor });
}

function resetPhotoFraming() {
  Object.assign(photoFraming, { x: 0, y: 0, size: 1 });
  updatePhotoFraming();
}

function readTemplate() {
  const fields = Object.fromEntries(
    Object.entries(templateFields).map(([key, input]) => [key, input.value]),
  );
  const template = { version: 1, base: templateBase, ...fields };
  if (templatePattern) {
    template.pattern = templatePattern;
    if (patternTint.checked) template.tintPattern = true;
  }
  return template;
}

function validateTemplate(value) {
  if (!value || value.version !== 1 || typeof value.base !== "string" ||
      !Object.hasOwn(builtInTemplates, value.base)) {
    throw new Error("模板版本或基础版式无效。");
  }
  const { base, accent, paper, ink, border, layout = builtInTemplates[value.base].layout, typeface = "original" } = value;
  if (![accent, paper, ink].every((color) => typeof color === "string" && hexColor.test(color))) {
    throw new Error("颜色须为六位十六进制值，例如 #773b28。");
  }
  if (!borders.includes(border)) {
    throw new Error("模板边框样式无效。");
  }
  if (!layouts.includes(layout) || !typefaces.includes(typeface)) {
    throw new Error("这个样式的排版或字体无法使用。");
  }
  const name = typeof value.name === "string" ? value.name.trim() : "";
  const label = typeof value.masthead === "string" ? value.masthead.trim() : "";
  if (!name || name.length > 40 || !label || label.length > 32 || /[\u0000-\u001f\u007f]/.test(name + label)) {
    throw new Error("请填写模板名称（最多 40 字）和报纸名称（最多 32 字）。");
  }
  const template = { version: 1, base, name, accent, paper, ink, border, masthead: label, layout, typeface };
  if (value.pattern !== undefined) {
    if (typeof value.pattern !== "string" || value.pattern.length > patternLimit || !patternDataUrl.test(value.pattern)) {
      throw new Error("模板图案格式无效或体积过大。");
    }
    template.pattern = value.pattern;
    if (value.tintPattern === true) template.tintPattern = true;
  }
  return template;
}

function normalizeImportedTemplate(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error("请粘贴完整的样式回复，或选择一个样式文件。");
  }
  const base = typeof value.base === "string" && Object.hasOwn(builtInTemplates, value.base)
    ? value.base : templateBase;
  const defaults = builtInTemplates[base];
  const textOrDefault = (text, limit, fallback) => {
    const clean = typeof text === "string" ? text.trim() : "";
    return clean && clean.length <= limit && !/[\u0000-\u001f\u007f]/.test(clean) ? clean : fallback;
  };
  const colorOrDefault = (color, fallback) => {
    const clean = typeof color === "string" ? color.trim() : "";
    return hexColor.test(clean) ? clean : fallback;
  };

  return validateTemplate({
    version: 1,
    base,
    name: textOrDefault(value.name, 40, translate("我的新样式")),
    masthead: textOrDefault(value.masthead, 32, defaults.masthead),
    accent: colorOrDefault(value.accent, defaults.accent),
    paper: colorOrDefault(value.paper, defaults.paper),
    ink: colorOrDefault(value.ink, defaults.ink),
    border: borders.includes(value.border) ? value.border : defaults.border,
    layout: layouts.includes(value.layout) ? value.layout : defaults.layout,
    typeface: typefaces.includes(value.typeface) ? value.typeface : "original",
    pattern: value.pattern,
    tintPattern: value.tintPattern,
  });
}

function updateTemplatePreview() {
  const template = readTemplate();
  card.dataset.theme = template.base;
  card.dataset.border = template.border;
  card.dataset.layout = template.layout;
  card.dataset.typeface = template.typeface;
  card.style.setProperty("--accent", template.accent);
  card.style.setProperty("--paper", template.paper);
  card.style.setProperty("--type", template.ink);
  masthead.textContent = template.masthead;
  renderTemplatePattern();
}

function clearSubmission() {
  issueLink.hidden = true;
  submissionText.hidden = true;
  showStatus(templateStatus, "");
}

function applyTemplate(template) {
  templateBase = template.base;
  patternTint.checked = template.tintPattern === true;
  setTemplatePattern(template.pattern ?? "");
  for (const [field, input] of Object.entries(templateFields)) {
    input.value = template[field];
  }
  clearSubmission();
  updateTemplatePreview();
}

function setTemplatePattern(pattern) {
  const changed = templatePattern !== pattern;
  if (changed) {
    lastTint = "";
    patternWork = undefined;
    decodedPattern = undefined;
  }
  templatePattern = pattern;
  card.toggleAttribute("data-pattern", Boolean(pattern));
  cardPattern.hidden = removePattern.hidden = patternTintControl.hidden = !pattern;
  if (pattern) {
    if (changed) cardPattern.src = pattern;
  } else {
    cardPattern.removeAttribute("src");
  }
}

function moveLayout(handle, direction) {
  const choices = handle.dataset.layoutHandle === "photo"
    ? { up: "photo-top", down: "story-top", left: "photo-left", right: "photo-right" }
    : { up: "story-top", down: "photo-top", left: "photo-right", right: "photo-left" };
  templateFields.layout.value = choices[direction];
  templateFields.layout.dispatchEvent(new Event("input"));
}

function bindLayoutHandle(handle) {
  let drag;
  handle.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || drag) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
    handle.setPointerCapture(event.pointerId);
  });
  handle.addEventListener("pointermove", (event) => {
    if (drag?.id !== event.pointerId) return;
    handle.style.translate = `${event.clientX - drag.x}px ${event.clientY - drag.y}px`;
  });
  function finish(event) {
    if (drag?.id !== event.pointerId) return;
    const x = event.clientX - drag.x;
    const y = event.clientY - drag.y;
    drag = undefined;
    handle.style.removeProperty("translate");
    if (event.type === "pointerup" && Math.max(Math.abs(x), Math.abs(y)) >= 18) {
      const direction = Math.abs(x) >= Math.abs(y) ? (x < 0 ? "left" : "right") : (y < 0 ? "up" : "down");
      moveLayout(handle, direction);
    }
  }
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
    handle.addEventListener(type, finish);
  }
  handle.addEventListener("keydown", (event) => {
    if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    moveLayout(handle, event.key.slice(5).toLowerCase());
  });
}

function colorChannels(hex) {
  return [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16));
}

function colorizePattern(image, accent, paper) {
  const canvas = document.createElement("canvas");
  const scale = Math.min(1, 1120 / Math.max(image.naturalWidth, image.naturalHeight));
  canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
  const context = canvas.getContext("2d", { willReadFrequently: true });
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const light = (pixels.data[i] * .2126 + pixels.data[i + 1] * .7152 + pixels.data[i + 2] * .0722) / 255;
    for (let channel = 0; channel < 3; channel++) {
      pixels.data[i + channel] = accent[channel] + (paper[channel] - accent[channel]) * light;
    }
  }
  context.putImageData(pixels, 0, 0);
  return canvas.toDataURL("image/png");
}

function renderTemplatePattern() {
  if (!templatePattern) return;
  const source = templatePattern;
  const tint = patternTint.checked ? [templateFields.accent.value, templateFields.paper.value] : [];
  const key = tint.join(",");
  if (key === lastTint) return;
  lastTint = key;
  if (!key) {
    patternWork = undefined;
    cardPattern.src = source;
    return;
  }
  const isCurrent = () => source === templatePattern && key === lastTint;
  decodedPattern ??= decodeImage(source);
  patternWork = decodedPattern.then((image) => {
    if (isCurrent()) cardPattern.src = colorizePattern(image, ...tint.map(colorChannels));
  }).catch(() => {
    if (!isCurrent()) return;
    cardPattern.src = source;
    showStatus(templateStatus, "无法给图案着色，已保留原图。", true);
  });
}

function selectTemplate() {
  const value = themeInput.value;
  if (value === "imported") {
    applyTemplate(importedTemplate);
  } else if (value.startsWith("saved:")) {
    applyTemplate(savedTemplates[Number(value.slice(6))]);
  } else {
    applyTemplate({ base: value, typeface: "original", ...builtInTemplates[value], name: templateName(value) });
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

function saveTemplate(template, keepExisting = false) {
  if (keepExisting) {
    const names = new Set(savedTemplates.map((saved) => saved.name));
    let name = template.name;
    for (let number = 2; names.has(name); number++) {
      const suffix = " (" + number + ")";
      name = template.name.slice(0, 40 - suffix.length) + suffix;
    }
    template = { ...template, name };
  }
  const next = [...savedTemplates];
  const existing = next.findIndex((saved) => saved.name === template.name);
  const index = existing === -1 ? next.length : existing;
  next[index] = template;
  try {
    localStorage.setItem(storageKey, JSON.stringify(next));
  } catch {
    showStatus(templateStatus, "无法保存到本机，可以用「下载样式文件」保留。", true);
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
  showStatus(templateStatus, "样式文件已生成，可以发给其他人使用。");
}

async function importTemplate(file) {
  clearSubmission();
  try {
    if (file?.size > styleFileLimit) throw new Error("请选择 1 MB 以内的样式文件。");
    const text = file ? await file.text() : templateJson.value;
    if (!text.trim()) throw new Error("请选择样式文件或粘贴样式代码。");
    if (text.length > styleFileLimit) throw new Error("样式代码太长。");
    const value = JSON.parse(unwrapAiReply(text));
    if (!value || !Object.keys(templateFields).some((key) => Object.hasOwn(value, key)) &&
        !Object.hasOwn(value, "base")) {
      throw new Error("这段回复里没有可用的样式字段。请复制 AI 返回的完整 JSON。");
    }
    const template = normalizeImportedTemplate(value);
    if (template.pattern) {
      try {
        await decodeImage(template.pattern);
      } catch {
        throw new Error("模板图案格式无效或体积过大。");
      }
    }
    activateImportedTemplate(template);
    if (file) {
      showStatus(templateStatus, "已应用这个样式，点击「存到我的样式」可在本机保留。");
    } else {
      saveTemplate(importedTemplate, true);
    }
  } catch (error) {
    showStatus(templateStatus, error instanceof SyntaxError ? "无法打开这个样式，请检查文件或复制的内容是否完整。" : error.message, true);
  } finally {
    templateFile.value = "";
  }
}

function activateImportedTemplate(template) {
  importedTemplate = template;
  importedOption.textContent = template.name + translate("（已导入）");
  themeInput.append(importedOption);
  themeInput.value = importedOption.value;
  applyTemplate(template);
}

async function importTemplatePattern() {
  const [file] = patternFile.files;
  if (!file) return;
  clearSubmission();
  patternFile.disabled = true;
  try {
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size > 15_000_000) {
      throw new Error("请选择 15 MB 以内的 PNG、JPG 或 WebP 模板图案。");
    }
    const image = await decodeImage(await readImage(file));
    const canvas = document.createElement("canvas");
    let pattern;
    for (const maxSide of [1120, 840, 560]) {
      const scale = Math.min(1, maxSide / Math.max(image.naturalWidth, image.naturalHeight));
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
      pattern = canvas.toDataURL("image/webp", 0.86);
      if (pattern.length <= patternLimit) break;
    }
    if (pattern.length > patternLimit) throw new Error("模板图案太大，请缩小图片后重试。");
    const template = normalizeImportedTemplate({
      ...readTemplate(), name: file.name.replace(/\.[^.]+$/, ""), border: "none", pattern,
    });
    activateImportedTemplate(template);
    saveTemplate(template, true);
  } catch (error) {
    const message = Object.hasOwn(englishMessages, error.message) ? error.message : "无法读取这张模板图案，请换一张图片再试。";
    showStatus(templateStatus, message, true);
  } finally {
    patternFile.value = "";
    patternFile.disabled = false;
  }
}

async function publishTemplate(template) {
  const { pattern, ...settings } = template;
  const title = translate("模板投稿：") + template.name;
  const attachment = pattern ? "\n\n" + translate("请下载这个样式文件，并在 GitHub 帖子中附上文件，以便保留模板图案。") : "";
  const body = translate("请将以下 CardStudio 模板加入模板库。") + attachment + "\n\n```json\n" +
    JSON.stringify(settings, null, 2) + "\n```";
  if (/^[a-z\d-]+\/[a-z\d_.-]+$/i.test(repository ?? "")) {
    const url = new URL(`https://github.com/${repository}/issues/new`);
    url.search = new URLSearchParams({ title, body });
    issueLink.href = url.href;
    issueLink.hidden = false;
    issueLink.click();
    showStatus(templateStatus, pattern ? "投稿草稿已生成。请下载样式文件并添加到 GitHub 草稿，再确认提交。" : "投稿草稿已生成，请在 GitHub 确认提交。");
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

async function decodeImage(dataUrl) {
  const image = new Image();
  image.src = dataUrl;
  await image.decode();
  return image;
}

async function loadImageData(file) {
  const dataUrl = await readImage(file);
  await decodeImage(dataUrl);
  return dataUrl;
}

function positionSticker(sticker) {
  const { element, x, y, size, angle, image } = sticker;
  element.style.left = x + "%";
  element.style.top = y + "%";
  element.style.setProperty("--angle", angle + "deg");
  if (image) element.style.width = size + "cqw";
  else element.style.fontSize = size / 4 + "cqw";
}

function showStickerControls(index) {
  stickerSelect.replaceChildren(...stickers.map((sticker, i) => new Option(sticker.label, i)));
  stickerControls.hidden = stickers.length === 0;
  selectSticker(index);
}

function selectSticker(index) {
  stickerSelect.value = index;
  const selected = stickers[index];
  previewRemoveSticker.hidden = !selected;
  for (const sticker of stickers) {
    sticker.outline.hidden = sticker !== selected;
    sticker.element.setAttribute("aria-pressed", String(sticker === selected));
  }
  if (selected) syncStickerSliders();
}

function syncStickerSliders() {
  const sticker = stickers[stickerSelect.value];
  for (const [key, slider] of Object.entries(stickerSliders)) slider.value = sticker[key];
}

function addSticker(label, image) {
  if (stickers.length >= 10) {
    showStatus(stickerStatus, "一张卡片最多放 10 张贴纸，请先移除一张。", true);
    return false;
  }
  const element = document.createElement("div");
  element.className = "card-sticker";
  element.tabIndex = 0;
  element.setAttribute("role", "button");
  element.setAttribute("aria-label", label);
  if (image) {
    const img = document.createElement("img");
    img.alt = "";
    img.src = image;
    img.draggable = false;
    element.append(img);
  } else {
    element.classList.add("card-sticker-text");
    element.textContent = label;
  }
  const outline = document.createElement("span");
  outline.className = "card-sticker-outline";
  outline.setAttribute("aria-hidden", "true");
  outline.setAttribute("data-editor-only", "");
  element.append(outline);
  const sticker = {
    element, outline, label, image, x: 75 - (stickers.length % 3) * 14,
    y: 42 + (stickers.length % 4) * 12, size: 16, angle: -12,
  };
  stickers.push(sticker);
  stickerLayer.append(element);
  positionSticker(sticker);
  showStickerControls(stickers.length - 1);
  showStatus(stickerStatus, "已加到卡片，可调整位置、大小和角度。");
  return true;
}

function removeSelectedSticker() {
  if (!stickerSelect.value) return;
  const index = Number(stickerSelect.value);
  const [sticker] = stickers.splice(index, 1);
  sticker.element.remove();
  showStickerControls(Math.min(index, stickers.length - 1));
  showStatus(stickerStatus, "已移除贴纸。");
}

async function addImageSticker() {
  const [file] = stickerImage.files;
  if (!file) return;
  stickerImage.disabled = true;
  try {
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size > 2 * 1024 * 1024) {
      showStatus(stickerStatus, "请选择 2 MB 以内的 PNG、JPG 或 WebP 图片。", true);
      return;
    }
    addSticker(file.name, await loadImageData(file));
  } catch {
    showStatus(stickerStatus, "这张图片打不开，请换一张再试。", true);
  } finally {
    stickerImage.value = "";
    stickerImage.disabled = false;
  }
}

let selection = 0;

async function updateImage() {
  const currentSelection = ++selection;
  const [file] = imageInput.files;
  cardImage.hidden = true;
  photoFrame.classList.remove("is-framable");
  cardImage.removeAttribute("src");
  placeholder.hidden = false;
  resetPhoto.disabled = true;
  resetPhotoFraming();

  if (!file) {
    showStatus(imageStatus, "图片仅在本机读取。");
    return;
  }

  showStatus(imageStatus, "正在读取图片…");
  try {
    const dataUrl = await loadImageData(file);
    if (currentSelection !== selection) return;
    cardImage.src = dataUrl;
    cardImage.hidden = false;
    photoFrame.classList.add("is-framable");
    placeholder.hidden = true;
    resetPhoto.disabled = false;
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
    await patternWork;
    if (!window.htmlToImage) {
      throw new Error("Export library did not load");
    }
    const png = await window.htmlToImage.toPng(card, {
      pixelRatio: 2,
      filter: (node) => !node.hidden && !node.hasAttribute?.("data-editor-only"),
    });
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
aiWritingReply.addEventListener("paste", (event) => {
  const text = event.clipboardData?.getData("text/plain");
  if (!text) return;
  event.preventDefault();
  aiWritingReply.value = text;
  applyWritingReply(text);
});
document.querySelector("#apply-ai-writing").addEventListener("click", () => applyWritingReply());
for (const link of document.querySelectorAll("#ai-writing-links a")) {
  link.addEventListener("click", () => {
    copyPrompt(buildWritingPrompt(), aiWritingStatus, "已复制写作指令，请在打开的 AI 页面直接粘贴");
  });
}
for (const link of document.querySelectorAll("[data-template-ai]")) {
  link.addEventListener("click", () => {
    copyPrompt(buildTemplatePrompt(), templateAiStatus, "已复制样式生成指令，请在打开的 AI 页面粘贴。");
  });
}
document.querySelector("#gemini-pattern-link").addEventListener("click", () => {
  copyPrompt(buildPatternPrompt(), templateAiStatus, "已复制图片生成指令，请在 Gemini 粘贴并生成图片。");
});
patternFile.addEventListener("change", importTemplatePattern);
patternTint.addEventListener("change", renderTemplatePattern);
removePattern.addEventListener("click", () => {
  clearSubmission();
  patternTint.checked = false;
  setTemplatePattern("");
  showStatus(templateStatus, "模板图案已移除。保存后会更新本机样式。");
});
for (const handle of document.querySelectorAll("[data-layout-handle]")) bindLayoutHandle(handle);
document.querySelector("#retry-prompt-copy").addEventListener("click", async () => {
  promptDialogText.focus();
  promptDialogText.select();
  try {
    await navigator.clipboard.writeText(promptDialogText.value);
    showStatus(promptCopyStatus, "已复制，请在 AI 页面粘贴。");
  } catch {
    showStatus(promptCopyStatus, "文字已全选，请按 Ctrl+C、⌘C 或使用设备的复制菜单。");
  }
});
for (const button of languageButtons) {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.language);
    try {
      localStorage.setItem(languageKey, language);
    } catch {
      // The choice still applies to this page.
    }
  });
}
document.querySelector("#sticker-presets").addEventListener("click", (event) => {
  const preset = event.target.closest("[data-sticker]");
  if (preset) addSticker(translate(preset.dataset.sticker));
});
document.querySelector("#add-text-sticker").addEventListener("click", () => {
  const label = stickerText.value.trim();
  if (!label) {
    showStatus(stickerStatus, "先写几个字，再添加文字贴纸。", true);
    stickerText.focus();
  } else if (addSticker(label)) {
    stickerText.value = "";
  }
});
stickerImage.addEventListener("change", addImageSticker);
stickerSelect.addEventListener("change", () => selectSticker(Number(stickerSelect.value)));
for (const [key, slider] of Object.entries(stickerSliders)) {
  slider.addEventListener("input", () => {
    const sticker = stickers[stickerSelect.value];
    sticker[key] = slider.valueAsNumber;
    positionSticker(sticker);
  });
}
document.querySelector("#remove-sticker").addEventListener("click", removeSelectedSticker);
previewRemoveSticker.addEventListener("click", removeSelectedSticker);
stickerLayer.addEventListener("keydown", (event) => {
  if (!["Enter", " ", "Delete"].includes(event.key)) return;
  const index = stickers.findIndex((sticker) => sticker.element === event.target);
  if (index === -1) return;
  event.preventDefault();
  selectSticker(index);
  if (event.key === "Delete") removeSelectedSticker();
});
card.addEventListener("pointerdown", startCanvasGesture);
card.addEventListener("pointermove", moveCanvasGesture);
for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
  card.addEventListener(type, endCanvasGesture);
}
imageInput.addEventListener("change", updateImage);
promotionUrl.addEventListener("input", updatePromotion);
promotionEnabled.addEventListener("change", updatePromotion);
photoFrame.addEventListener("wheel", zoomPhotoWithWheel, { passive: false });
resetPhoto.addEventListener("click", resetPhotoFraming);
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
setLanguage(preferredLanguage());
selectTemplate();
restoreSavedTemplates();
updatePreview();
promotionUrl.value = parseHttpUrl(window.location.origin)?.origin ?? "";
updatePromotion();
