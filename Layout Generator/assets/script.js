const imageUpload = document.getElementById('imageUpload');
const gallery = document.getElementById('gallery');
const generateBtn = document.getElementById('generateBtn');
const exportBtn = document.getElementById('exportBtn');
const exportDocxBtn = document.getElementById('exportDocxBtn');
const editPdfBtn = document.getElementById('editPdfBtn');
const borderToggleBtn = document.getElementById('borderToggleBtn');
const bwToggleBtn = document.getElementById('bwToggleBtn');
const printPreview = document.getElementById('printPreview');
const photoSizeSelect = document.getElementById('photoSize');
const paperSizeSelect = document.getElementById('paperSize');
const paperOrientationSelect = document.getElementById('paperOrientation');

const dayModeBtn = document.getElementById('dayModeBtn');
const nightModeBtn = document.getElementById('nightModeBtn');
const liquidGlassModeBtn = document.getElementById('liquidGlassModeBtn');

const openBgToolBtn = document.getElementById('openBgToolBtn');
const bgToolModal = document.getElementById('bgToolModal');
const closeBgToolBtn = document.getElementById('closeBgToolBtn');
const bgToolUpload = document.getElementById('bgToolUpload');
const bgToolList = document.getElementById('bgToolList');
const bgToolStatus = document.getElementById('bgToolStatus');
const bgToolRemoveBtn = document.getElementById('bgToolRemoveBtn');
const bgToolAddSelectedBtn = document.getElementById('bgToolAddSelectedBtn');
const bgToolAddAllBtn = document.getElementById('bgToolAddAllBtn');
const bgToolClearBtn = document.getElementById('bgToolClearBtn');
const bgModelModal = document.getElementById('bgModelModal');
const downloadBgModelBtn = document.getElementById('downloadBgModelBtn');
const cancelBgModelBtn = document.getElementById('cancelBgModelBtn');
const bgModelTitle = document.getElementById('bgModelTitle');
const bgModelPercent = document.getElementById('bgModelPercent');
const bgModelProgressFill = document.getElementById('bgModelProgressFill');
const bgModelStatus = document.getElementById('bgModelStatus');
const bgModelDetail = document.getElementById('bgModelDetail');
const bgPreviewModal = document.getElementById('bgPreviewModal');
const closeBgPreviewBtn = document.getElementById('closeBgPreviewBtn');
const bgPreviewTitle = document.getElementById('bgPreviewTitle');
const bgPreviewOriginal = document.getElementById('bgPreviewOriginal');
const bgPreviewResult = document.getElementById('bgPreviewResult');
const downloadBgPreviewBtn = document.getElementById('downloadBgPreviewBtn');
const addBgPreviewBtn = document.getElementById('addBgPreviewBtn');

const qtyModal = document.getElementById('qtyModal');
const qtyGroup1 = document.getElementById('qtyGroup1');
const qtyGroup2 = document.getElementById('qtyGroup2');
const qty1x1Input = document.getElementById('qty1x1');
const qty2x2Input = document.getElementById('qty2x2');
const descTextInput = document.getElementById('descText');
const descFontSelect = document.getElementById('descFont');
const boldBtn = document.getElementById('boldBtn');
const italicBtn = document.getElementById('italicBtn');
const saveQtyBtn = document.getElementById('saveQtyBtn');
const cancelQtyBtn = document.getElementById('cancelQtyBtn');

const alertModal = document.getElementById('alertModal');
const alertMessage = document.getElementById('alertMessage');
const closeAlertBtn = document.getElementById('closeAlertBtn');
const confirmModal = document.getElementById('confirmModal');
const confirmTitle = document.getElementById('confirmTitle');
const confirmMessage = document.getElementById('confirmMessage');
const confirmOkBtn = document.getElementById('confirmOkBtn');
const confirmSaveBtn = document.getElementById('confirmSaveBtn');
const confirmCancelBtn = document.getElementById('confirmCancelBtn');

const idModal = document.getElementById('idModal');
const customIdGroup = document.getElementById('customIdGroup');
const customIdW = document.getElementById('customIdW');
const customIdH = document.getElementById('customIdH');
const customIdUnit = document.getElementById('customIdUnit');
const saveIdBtn = document.getElementById('saveIdBtn');
const cancelIdBtn = document.getElementById('cancelIdBtn');

const pdfEditorModal = document.getElementById('pdfEditorModal');
const pdfEditorCanvas = document.getElementById('pdfEditorCanvas');
const savePdfEditBtn = document.getElementById('savePdfEditBtn');
const saveEditedPdfBtn = document.getElementById('saveEditedPdfBtn');
const closePdfEditorBtn = document.getElementById('closePdfEditorBtn');
const deleteEditorSelectionBtn = document.getElementById('deleteEditorSelectionBtn');
const editorMoveToolBtn = document.getElementById('editorMoveToolBtn');
const editorAddTextBtn = document.getElementById('editorAddTextBtn');
const editorFontSelect = document.getElementById('editorFontSelect');
const editorFontSizeInput = document.getElementById('editorFontSizeInput');
const editorTextColorInput = document.getElementById('editorTextColorInput');
const duplicateEditorSelectionBtn = document.getElementById('duplicateEditorSelectionBtn');
const bringToFrontBtn = document.getElementById('bringToFrontBtn');
const bringForwardBtn = document.getElementById('bringForwardBtn');
const sendBackwardBtn = document.getElementById('sendBackwardBtn');
const sendToBackBtn = document.getElementById('sendToBackBtn');

let uploadedImages = [];
let isBorderEnabled = false;
let isBwEnabled = false;
let currentEditId = null;
let tempIsBold = false;
let tempIsItalic = false;
let editorSelectedSlot = null;
let editorDragState = null;
let bgToolItems = [];
let bgRemovalModulePromise = null;
let bgToolIsProcessing = false;
let bgToolRenderPending = false;
let bgPreloadPromise = null;
let bgPreloadStatus = 'idle';
let bgModelProgressValue = 0;
let bgPreviewItemId = null;
let editorMode = 'move';
let editorHasUnsavedChanges = false;
let installedFontFamilies = [];

let idSettings = {
    sizeMode: 'standard',
    layoutMode: 'paper',
    customW: 3.370,
    customH: 2.126
};

const paperSpecs = {
    a4: { w: 8.27, h: 11.69 },
    short: { w: 8.5, h: 11 },
    long: { w: 8.5, h: 13 },
    photo: { w: 8.27, h: 11.69 }
};

const photoSpecs = {
    '1x1': { w: 1, h: 1 },
    '2x2': { w: 2, h: 2 },
    wallet: { w: 2, h: 3 },
    '3r': { w: 3.5, h: 5 },
    '4r': { w: 4, h: 6 }
};

const BG_REMOVAL_VERSION = '1.7.0';
const BG_REMOVAL_MODULE_URL = `https://cdn.jsdelivr.net/npm/@imgly/background-removal@${BG_REMOVAL_VERSION}/+esm`;
const BG_REMOVAL_ASSET_PATH = `https://staticimgly.com/@imgly/background-removal-data/${BG_REMOVAL_VERSION}/dist/`;
const BG_REMOVAL_TIMEOUT_MS = 180000;
const BG_SUPPORTED_IMAGE_TYPES = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp']);
const BG_PROCESSING_MODEL = 'isnet_quint8';
const BG_MODEL_READY_KEY = `layoutGenerator.bgFastModelReady.${BG_REMOVAL_VERSION}.${BG_PROCESSING_MODEL}`;
const THEME_MODE_KEY = 'layoutGenerator.themeMode';
const EDITOR_RESIZE_HANDLES = ['n', 'ne', 'e', 'se', 's', 'sw', 'w', 'nw'];
const FALLBACK_FONTS = [
    'Arial',
    'Calibri',
    'Cambria',
    'Candara',
    'Century Gothic',
    'Consolas',
    'Courier New',
    'Garamond',
    'Georgia',
    'Helvetica',
    'Impact',
    'Inter',
    'Lucida Sans',
    'Segoe UI',
    'Tahoma',
    'Times New Roman',
    'Trebuchet MS',
    'Verdana'
];

try {
    if (localStorage.getItem(BG_MODEL_READY_KEY) === 'ready') {
        bgPreloadStatus = 'ready';
    }
} catch (error) {
    console.info('Model readiness could not be read from local storage.', error);
}

const themeOptions = [
    { mode: 'day', button: dayModeBtn },
    { mode: 'night', button: nightModeBtn },
    { mode: 'glass', button: liquidGlassModeBtn }
];

function setThemeMode(mode, { persist = true } = {}) {
    const nextMode = ['day', 'night', 'glass'].includes(mode) ? mode : 'day';
    document.body.classList.toggle('dark-mode', nextMode === 'night');
    document.body.classList.toggle('liquid-glass-mode', nextMode === 'glass');

    themeOptions.forEach(({ mode: optionMode, button }) => {
        const isActive = optionMode === nextMode;
        button.classList.toggle('active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
    });

    if (persist) {
        try {
            localStorage.setItem(THEME_MODE_KEY, nextMode);
        } catch (error) {
            console.info('Theme mode could not be saved.', error);
        }
    }
}

themeOptions.forEach(({ mode, button }) => {
    button.addEventListener('click', () => setThemeMode(mode));
});

try {
    setThemeMode(localStorage.getItem(THEME_MODE_KEY) || 'day', { persist: false });
} catch (error) {
    setThemeMode('day', { persist: false });
}

function showAlert(message) {
    alertMessage.textContent = message;
    alertModal.classList.add('active');
    alertModal.setAttribute('aria-hidden', 'false');
}

closeAlertBtn.addEventListener('click', () => {
    alertModal.classList.remove('active');
    alertModal.setAttribute('aria-hidden', 'true');
});

function showConfirmModal({
    title = 'Unsaved Changes',
    message = 'You have unsaved edits. What would you like to do before closing?',
    confirmLabel = 'Discard Changes',
    saveLabel = '',
    cancelLabel = 'Continue Editing'
} = {}) {
    confirmTitle.textContent = title;
    confirmMessage.textContent = message;
    confirmOkBtn.textContent = confirmLabel;
    confirmCancelBtn.textContent = cancelLabel;

    const hasSaveAction = Boolean(saveLabel);
    confirmSaveBtn.textContent = saveLabel || 'Save & Close';
    confirmSaveBtn.hidden = !hasSaveAction;

    confirmModal.classList.add('active');
    confirmModal.setAttribute('aria-hidden', 'false');

    return new Promise(resolve => {
        const finish = value => {
            confirmModal.classList.remove('active');
            confirmModal.setAttribute('aria-hidden', 'true');
            confirmSaveBtn.hidden = true;
            confirmOkBtn.removeEventListener('click', onDiscard);
            confirmSaveBtn.removeEventListener('click', onSave);
            confirmCancelBtn.removeEventListener('click', onCancel);
            confirmModal.removeEventListener('click', onBackdrop);
            document.removeEventListener('keydown', onKeydown);
            resolve(value);
        };

        const onDiscard = () => finish('discard');
        const onSave = () => finish('save');
        const onCancel = () => finish('cancel');
        const onBackdrop = event => {
            if (event.target === confirmModal) finish('cancel');
        };
        const onKeydown = event => {
            if (event.key === 'Escape') finish('cancel');
        };

        confirmOkBtn.addEventListener('click', onDiscard);
        confirmSaveBtn.addEventListener('click', onSave);
        confirmCancelBtn.addEventListener('click', onCancel);
        confirmModal.addEventListener('click', onBackdrop);
        document.addEventListener('keydown', onKeydown);
    });
}
function setPreviewActionsVisible(isVisible) {
    const display = isVisible ? 'inline-flex' : 'none';
    exportBtn.style.display = display;
    exportDocxBtn.style.display = display;
    editPdfBtn.style.display = display;
}


function getPreviewScaleTargets() {
    return Array.from(printPreview.children).filter(child => child.classList.contains('paper-page') || child.classList.contains('flip-container'));
}

function fitPreviewPages() {
    if (!printPreview || printPreview.classList.contains('export-mode')) return;

    const targets = getPreviewScaleTargets();
    if (targets.length === 0) return;

    targets.forEach(target => {
        target.style.zoom = '';
    });

    const availableWidth = Math.max(240, printPreview.clientWidth - 8);

    targets.forEach(target => {
        const naturalWidth = target.scrollWidth || target.offsetWidth;
        if (!naturalWidth) return;

        const scale = Math.min(1, Math.max(0.34, availableWidth / naturalWidth));
        target.style.zoom = scale < 0.985 ? String(scale) : '';
    });
}

let previewFitFrame = null;

function requestPreviewFit() {
    if (previewFitFrame) cancelAnimationFrame(previewFitFrame);
    previewFitFrame = requestAnimationFrame(() => {
        previewFitFrame = null;
        fitPreviewPages();
    });
}

function suspendPreviewScaling() {
    const targets = getPreviewScaleTargets();
    const previousZoom = targets.map(target => [target, target.style.zoom]);

    targets.forEach(target => {
        target.style.zoom = '';
    });

    return () => {
        previousZoom.forEach(([target, zoom]) => {
            if (target.isConnected) target.style.zoom = zoom;
        });
        requestPreviewFit();
    };
}

window.addEventListener('resize', requestPreviewFit);
window.addEventListener('orientationchange', requestPreviewFit);

function setButtonBusy(button, isBusy, busyLabel) {
    if (!button) return;
    if (isBusy) {
        if (!button.dataset.originalText) {
            button.dataset.originalText = button.textContent;
        }
        button.textContent = busyLabel;
        button.disabled = true;
    } else {
        button.textContent = button.dataset.originalText || button.textContent;
        button.disabled = false;
        delete button.dataset.originalText;
    }
}

function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = event => resolve(event.target.result);
        reader.onerror = () => reject(new Error('Unable to read this image.'));
        reader.readAsDataURL(file);
    });
}

function blobToDataURL(blob) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = event => resolve(event.target.result);
        reader.onerror = () => reject(new Error('Unable to read processed image.'));
        reader.readAsDataURL(blob);
    });
}

function addUploadedImage(src) {
    const uniqueId = Date.now().toString() + Math.floor(Math.random() * 1000).toString();

    uploadedImages.push({
        id: uniqueId,
        src,
        qty1x1: 0,
        qty2x2: 0,
        desc: '',
        font: 'Arial',
        isBold: false,
        isItalic: false
    });

    renderGalleryItem(uniqueId, src, 0, 0);
}

function setBgToolStatus(message) {
    bgToolStatus.textContent = message;
}

function rememberBgModelReady() {
    try {
        localStorage.setItem(BG_MODEL_READY_KEY, 'ready');
    } catch (error) {
        console.info('Model readiness could not be saved to local storage.', error);
    }
}

function setBgModelProgress(percent, status, detail = '') {
    const safePercent = Math.min(100, Math.max(0, Math.round(percent)));
    bgModelProgressValue = safePercent;
    bgModelPercent.textContent = `${safePercent}%`;
    bgModelProgressFill.style.width = `${safePercent}%`;
    bgModelStatus.textContent = status;
    bgModelDetail.textContent = detail;
}

function updateBgModelProgress(key, current, total) {
    const rawPercent = total > 0 ? Math.round((current / total) * 100) : Math.max(8, bgModelProgressValue);
    const percent = Math.min(99, Math.max(bgModelProgressValue, rawPercent));
    const detail = total > 0 ? `${formatBytes(current)} of ${formatBytes(total)}` : 'Preparing files';
    setBgModelProgress(percent, friendlyBgProgressKey(key), detail);
}

function setBgModelBusy(isBusy) {
    setButtonBusy(downloadBgModelBtn, isBusy, 'Downloading...');
    cancelBgModelBtn.disabled = isBusy;
    bgModelTitle.textContent = isBusy ? 'Downloading fast model' : 'Fast model required';
}

function openBgModelModal() {
    bgModelModal.classList.add('active');
    bgModelModal.setAttribute('aria-hidden', 'false');

    if (bgPreloadStatus === 'loading') {
        setBgModelBusy(true);
        setBgModelProgress(bgModelProgressValue || 8, 'Fast model download is still running...', 'Please keep this window open until it finishes.');
        return;
    }

    setBgModelBusy(false);
    setBgModelProgress(0, 'Download the fast model before using background remover.', 'This is a one-time setup for this browser.');
}

function closeBgModelModal() {
    if (bgPreloadStatus === 'loading') return;
    bgModelModal.classList.remove('active');
    bgModelModal.setAttribute('aria-hidden', 'true');
}

function handleBgToolOpen() {
    if (bgPreloadStatus === 'ready') {
        openBgTool();
        return;
    }

    openBgModelModal();
}

function openBgTool() {
    if (bgPreloadStatus !== 'ready') {
        openBgModelModal();
        return;
    }

    bgToolModal.classList.add('active');
    bgToolModal.setAttribute('aria-hidden', 'false');
    setBgToolStatus(bgToolItems.length > 0 ? `${bgToolItems.length} image${bgToolItems.length === 1 ? '' : 's'} ready.` : 'Fast model ready. Upload one or more images to begin.');
}

function closeBgTool() {
    bgToolModal.classList.remove('active');
    bgToolModal.setAttribute('aria-hidden', 'true');
}

function updateBgToolActions() {
    const hasItems = bgToolItems.length > 0;
    const hasReadyItems = bgToolItems.some(item => item.statusType !== 'error');
    const hasProcessed = bgToolItems.some(item => item.resultSrc);
    bgToolRemoveBtn.disabled = bgToolIsProcessing || !hasReadyItems;
    bgToolAddSelectedBtn.disabled = bgToolIsProcessing || !hasProcessed;
    bgToolAddAllBtn.disabled = bgToolIsProcessing || !hasProcessed;
    bgToolClearBtn.disabled = bgToolIsProcessing || !hasItems;
}

function scheduleBgToolRender() {
    if (bgToolRenderPending) return;
    bgToolRenderPending = true;
    requestAnimationFrame(() => {
        bgToolRenderPending = false;
        renderBgToolItems();
    });
}

function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return '0 MB';
    const units = ['B', 'KB', 'MB', 'GB'];
    let value = bytes;
    let unitIndex = 0;

    while (value >= 1024 && unitIndex < units.length - 1) {
        value /= 1024;
        unitIndex++;
    }

    return `${value.toFixed(unitIndex === 0 ? 0 : 1)} ${units[unitIndex]}`;
}

function friendlyBgProgressKey(key) {
    if (!key) return 'Preparing model';
    if (key.includes('isnet_quint8')) return 'Downloading fast cutout model';
    if (key.includes('ort-wasm')) return 'Loading image engine';
    return key.replace(/^fetch:/, '').replaceAll('/', ' ');
}

function updateBgProgress(item, key, current, total) {
    if (!item || item.statusType === 'error' || item.statusType === 'done') return;

    const percent = total > 0 ? Math.min(98, Math.max(5, Math.round((current / total) * 100))) : item.progress || 8;
    item.progress = percent;
    item.statusType = 'processing';
    item.status = `${friendlyBgProgressKey(key)} ${percent}%`;
    item.detail = total > 0 ? `${formatBytes(current)} of ${formatBytes(total)}` : 'Preparing files';
    setBgToolStatus(item.status);
    scheduleBgToolRender();
}

function makeBgConfig(progressItem, options = {}) {
    return {
        publicPath: BG_REMOVAL_ASSET_PATH,
        model: BG_PROCESSING_MODEL,
        device: 'cpu',
        output: {
            format: 'image/png',
            quality: 1
        },
        progress: options.progress || ((key, current, total) => updateBgProgress(progressItem, key, current, total))
    };
}

function isSupportedBgFile(file) {
    return BG_SUPPORTED_IMAGE_TYPES.has((file.type || '').toLowerCase());
}

function renderBgToolItems() {
    bgToolList.innerHTML = '';

    bgToolItems.forEach(item => {
        const card = document.createElement('div');
        card.className = `bg-tool-card ${item.statusType || 'ready'}`;
        card.dataset.id = item.id;

        const beforeImage = document.createElement('img');
        beforeImage.src = item.originalSrc;
        beforeImage.alt = `${item.name} before background removal`;

        const afterImage = document.createElement('img');
        afterImage.src = item.resultSrc || item.originalSrc;
        afterImage.alt = `${item.name} after background removal`;
        afterImage.className = item.resultSrc ? '' : 'pending-result';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = item.selected;
        checkbox.disabled = !item.resultSrc;
        checkbox.addEventListener('change', () => {
            item.selected = checkbox.checked;
        });

        const beforePane = document.createElement('div');
        beforePane.className = 'bg-preview-pane';
        beforePane.appendChild(beforeImage);
        beforePane.insertAdjacentHTML('beforeend', '<span>Before</span>');

        const afterPane = document.createElement('div');
        afterPane.className = 'bg-preview-pane bg-transparent-preview';
        afterPane.appendChild(afterImage);
        afterPane.insertAdjacentHTML('beforeend', `<span>${item.resultSrc ? 'Result' : item.statusType === 'processing' ? 'Processing' : 'Preview'}</span>`);

        if (item.statusType === 'processing') {
            const overlay = document.createElement('div');
            overlay.className = 'bg-processing-overlay';
            overlay.innerHTML = '<span class="loader-ring"></span><strong>Removing background</strong>';
            afterPane.appendChild(overlay);
        }

        const title = document.createElement('strong');
        title.textContent = item.name;

        const status = document.createElement('small');
        status.textContent = item.status;

        const detail = document.createElement('small');
        detail.className = 'bg-card-detail';
        detail.textContent = item.detail || '';

        const meta = document.createElement('div');
        meta.className = 'bg-card-meta';
        meta.appendChild(checkbox);
        meta.appendChild(title);
        meta.appendChild(status);
        meta.appendChild(detail);

        const progress = document.createElement('div');
        progress.className = 'bg-progress';
        progress.setAttribute('aria-hidden', 'true');
        progress.innerHTML = `<span style="width:${item.progress || 0}%"></span>`;

        const previews = document.createElement('div');
        previews.className = 'bg-card-previews';
        previews.appendChild(beforePane);
        previews.appendChild(afterPane);

        const previewButton = document.createElement('button');
        previewButton.type = 'button';
        previewButton.className = 'secondary-btn';
        previewButton.textContent = 'Full Preview';
        previewButton.disabled = !item.resultSrc;
        previewButton.addEventListener('click', () => openBgResultPreview(item.id));

        const downloadButton = document.createElement('button');
        downloadButton.type = 'button';
        downloadButton.className = 'ghost-btn';
        downloadButton.textContent = 'Download';
        downloadButton.disabled = !item.resultSrc;
        downloadButton.addEventListener('click', () => downloadBgResult(item));

        const actions = document.createElement('div');
        actions.className = 'bg-card-actions';
        actions.appendChild(previewButton);
        actions.appendChild(downloadButton);

        card.appendChild(meta);
        card.appendChild(progress);
        card.appendChild(previews);
        card.appendChild(actions);
        bgToolList.appendChild(card);
    });

    updateBgToolActions();
}

function getBgToolItem(itemId) {
    return bgToolItems.find(item => item.id === itemId);
}

function makeBgResultFilename(item) {
    const rawName = item.name || 'background-removed-image';
    const baseName = rawName.replace(/\.[^.]+$/, '').replace(/[\\/:*?"<>|]+/g, '-').trim() || 'background-removed-image';
    return `${baseName}-no-bg.png`;
}

function downloadDataUrl(dataUrl, filename) {
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
}

function downloadBgResult(item) {
    if (!item || !item.resultSrc) {
        showAlert('Remove the background before downloading the result.');
        return;
    }

    downloadDataUrl(item.resultSrc, makeBgResultFilename(item));
}

function openBgResultPreview(itemId) {
    const item = getBgToolItem(itemId);
    if (!item || !item.resultSrc) {
        showAlert('Remove the background before opening the full preview.');
        return;
    }

    bgPreviewItemId = item.id;
    bgPreviewTitle.textContent = item.name;
    bgPreviewOriginal.src = item.originalSrc;
    bgPreviewResult.src = item.resultSrc;
    bgPreviewModal.classList.add('active');
    bgPreviewModal.setAttribute('aria-hidden', 'false');
}

function closeBgResultPreview() {
    bgPreviewModal.classList.remove('active');
    bgPreviewModal.setAttribute('aria-hidden', 'true');
    bgPreviewItemId = null;
    bgPreviewOriginal.removeAttribute('src');
    bgPreviewResult.removeAttribute('src');
}

async function loadBackgroundRemovalModule() {
    if (!bgRemovalModulePromise) {
        bgRemovalModulePromise = import(BG_REMOVAL_MODULE_URL)
            .then(module => {
                const removeBackground = module.removeBackground || module.default;
                if (typeof removeBackground !== 'function') {
                    throw new Error('The background removal library did not load correctly.');
                }
                return {
                    removeBackground,
                    preload: typeof module.preload === 'function' ? module.preload : null
                };
            })
            .catch(error => {
                bgRemovalModulePromise = null;
                throw error;
            });
    }

    return bgRemovalModulePromise;
}

async function preloadBackgroundRemovalAssets(progressHandler = null) {
    if (bgPreloadStatus === 'ready') return Promise.resolve();
    if (bgPreloadStatus === 'loading') return bgPreloadPromise;

    bgPreloadStatus = 'loading';
    bgModelProgressValue = 0;

    bgPreloadPromise = (async () => {
        const api = await loadBackgroundRemovalModule();
        if (api.preload) {
            await api.preload(makeBgConfig(null, { progress: progressHandler || (() => {}) }));
        }
        bgPreloadStatus = 'ready';
        rememberBgModelReady();
        setBgToolStatus('Background remover is ready.');
    })();

    try {
        await bgPreloadPromise;
        return bgPreloadPromise;
    } catch (error) {
        bgPreloadStatus = 'error';
        bgPreloadPromise = null;
        throw error;
    }
}

function withTimeout(promise, timeoutMs, message) {
    let timeoutId;
    const timeoutPromise = new Promise((_, reject) => {
        timeoutId = setTimeout(() => reject(new Error(message)), timeoutMs);
    });

    return Promise.race([promise, timeoutPromise]).finally(() => clearTimeout(timeoutId));
}

function getBgErrorMessage(error) {
    const message = error && error.message ? error.message : String(error || '');

    if (/timeout|timed out/i.test(message)) {
        return 'Processing timed out. Try a smaller image or check the connection.';
    }

    if (/invalid format|unsupported|decode/i.test(message)) {
        return 'Unsupported image format. Use JPG, PNG, or WEBP.';
    }

    if (/model is not ready|fast model/i.test(message)) {
        return 'Download the fast model before removing backgrounds.';
    }

    if (/resource|fetch|network|failed to fetch|publicPath|load/i.test(message)) {
        return 'Could not load the background-removal model. Check the connection and try again.';
    }

    return 'Could not remove the background. Try another image.';
}

async function removeBackgroundInBrowser(item) {
    if (bgPreloadStatus !== 'ready') {
        throw new Error('The fast model is not ready yet.');
    }

    const api = await loadBackgroundRemovalModule();
    const processingPromise = api.removeBackground(item.file, makeBgConfig(item));
    const resultBlob = await withTimeout(
        processingPromise,
        BG_REMOVAL_TIMEOUT_MS,
        `Background removal timed out after ${Math.round(BG_REMOVAL_TIMEOUT_MS / 1000)} seconds.`
    );
    return blobToDataURL(resultBlob);
}

openBgToolBtn.addEventListener('click', handleBgToolOpen);
closeBgToolBtn.addEventListener('click', closeBgTool);
cancelBgModelBtn.addEventListener('click', closeBgModelModal);

downloadBgModelBtn.addEventListener('click', async () => {
    setBgModelBusy(true);
    setBgModelProgress(3, 'Starting fast model download...', 'Connecting to the model host.');

    try {
        await preloadBackgroundRemovalAssets(updateBgModelProgress);
        setBgModelProgress(100, 'Fast model ready.', 'Background remover is ready to use.');
        setBgModelBusy(false);
        bgModelTitle.textContent = 'Fast model ready';
        setTimeout(() => {
            closeBgModelModal();
            openBgTool();
        }, 450);
    } catch (error) {
        console.error(error);
        bgPreloadStatus = 'error';
        setBgModelBusy(false);
        bgModelTitle.textContent = 'Download failed';
        setBgModelProgress(bgModelProgressValue || 0, getBgErrorMessage(error), 'Check the connection, then try downloading the fast model again.');
    }
});

closeBgPreviewBtn.addEventListener('click', closeBgResultPreview);

bgPreviewModal.addEventListener('click', event => {
    if (event.target === bgPreviewModal) {
        closeBgResultPreview();
    }
});

downloadBgPreviewBtn.addEventListener('click', () => {
    downloadBgResult(getBgToolItem(bgPreviewItemId));
});

addBgPreviewBtn.addEventListener('click', () => {
    const item = getBgToolItem(bgPreviewItemId);
    if (!item || !item.resultSrc) {
        showAlert('Remove the background before adding the result.');
        return;
    }

    addUploadedImage(item.resultSrc);
    item.selected = true;
    setBgToolStatus(`${item.name} added to the layout.`);
    closeBgResultPreview();
});

bgToolUpload.addEventListener('change', async event => {
    const files = Array.from(event.target.files);
    if (files.length === 0) return;

    bgToolIsProcessing = true;
    setButtonBusy(bgToolRemoveBtn, true, 'Loading...');

    for (const file of files) {
        try {
            const originalSrc = await readFileAsDataURL(file);
            const isSupported = isSupportedBgFile(file);
            bgToolItems.push({
                id: Date.now().toString() + Math.floor(Math.random() * 1000).toString(),
                file,
                name: file.name || 'Uploaded image',
                originalSrc,
                resultSrc: '',
                selected: false,
                status: isSupported ? 'Ready to process' : 'Unsupported format',
                statusType: isSupported ? 'ready' : 'error',
                detail: isSupported ? 'JPG, PNG, or WEBP' : 'Use JPG, PNG, or WEBP.',
                progress: 0
            });
        } catch (error) {
            console.error(error);
        }
    }

    event.target.value = '';
    renderBgToolItems();
    bgToolIsProcessing = false;
    setButtonBusy(bgToolRemoveBtn, false);
    updateBgToolActions();
    setBgToolStatus(`${bgToolItems.length} image${bgToolItems.length === 1 ? '' : 's'} ready for background removal.`);
});

bgToolRemoveBtn.addEventListener('click', async () => {
    const processableItems = bgToolItems.filter(item => item.statusType !== 'error');

    if (processableItems.length === 0) {
        showAlert('Upload images in the background remover first.');
        return;
    }

    bgToolIsProcessing = true;
    setButtonBusy(bgToolRemoveBtn, true, 'Preparing...');
    let failures = 0;

    for (let i = 0; i < processableItems.length; i++) {
        const item = processableItems[i];
        item.statusType = 'processing';
        item.status = 'Starting background removal...';
        item.detail = 'Preparing model and image';
        item.progress = Math.max(item.progress || 0, 5);
        renderBgToolItems();
        setButtonBusy(bgToolRemoveBtn, true, `Removing ${i + 1}/${processableItems.length}`);
        setBgToolStatus(`Removing background from ${item.name}...`);

        try {
            item.resultSrc = await removeBackgroundInBrowser(item);
            item.selected = true;
            item.progress = 100;
            item.statusType = 'done';
            item.status = 'Ready to add';
            item.detail = 'Background removed';
        } catch (error) {
            console.error(error);
            failures++;
            item.statusType = 'error';
            item.progress = 100;
            item.status = 'Could not process';
            item.detail = getBgErrorMessage(error);
        }

        renderBgToolItems();
    }

    bgToolIsProcessing = false;
    setButtonBusy(bgToolRemoveBtn, false);
    updateBgToolActions();

    if (failures > 0) {
        setBgToolStatus('Some images could not be processed. Review the messages on each image.');
        showAlert('Some images could not be processed. The reason is shown on each image card.');
    } else {
        setBgToolStatus('Backgrounds removed. Select the results you want to add to the layout.');
    }
});

bgToolAddSelectedBtn.addEventListener('click', () => {
    const selectedResults = bgToolItems.filter(item => item.selected && item.resultSrc);

    if (selectedResults.length === 0) {
        showAlert('Select at least one processed result first.');
        return;
    }

    selectedResults.forEach(item => addUploadedImage(item.resultSrc));
    setBgToolStatus(`${selectedResults.length} processed image${selectedResults.length === 1 ? '' : 's'} added to the layout.`);
    closeBgTool();
});

bgToolAddAllBtn.addEventListener('click', () => {
    const processedResults = bgToolItems.filter(item => item.resultSrc);

    if (processedResults.length === 0) {
        showAlert('Remove the backgrounds before adding images to the layout.');
        return;
    }

    processedResults.forEach(item => addUploadedImage(item.resultSrc));
    setBgToolStatus(`${processedResults.length} processed image${processedResults.length === 1 ? '' : 's'} added to the layout.`);
    closeBgTool();
});

bgToolClearBtn.addEventListener('click', () => {
    bgToolItems = [];
    renderBgToolItems();
    setBgToolStatus('Upload one or more images to begin.');
});

updateBgToolActions();

imageUpload.addEventListener('change', async event => {
    const files = Array.from(event.target.files);
    if (files.length === 0) return;

    setButtonBusy(generateBtn, true, 'Loading...');

    for (const file of files) {
        try {
            const src = await readFileAsDataURL(file);
            addUploadedImage(src);
        } catch (error) {
            console.error(error);
        }
    }

    setButtonBusy(generateBtn, false);
    event.target.value = '';
});

photoSizeSelect.addEventListener('change', event => {
    if (event.target.value === 'id_picture') {
        idModal.classList.add('active');
        idModal.setAttribute('aria-hidden', 'false');
    }
});

document.querySelectorAll('input[name="idSizeMode"]').forEach(radio => {
    radio.addEventListener('change', event => {
        customIdGroup.style.display = event.target.value === 'custom' ? 'block' : 'none';
    });
});

saveIdBtn.addEventListener('click', () => {
    idSettings.sizeMode = document.querySelector('input[name="idSizeMode"]:checked').value;
    idSettings.layoutMode = document.querySelector('input[name="idLayoutMode"]:checked').value;

    if (idSettings.sizeMode === 'custom') {
        let w = parseFloat(customIdW.value);
        let h = parseFloat(customIdH.value);
        const unit = customIdUnit.value;

        if (Number.isNaN(w) || Number.isNaN(h) || w <= 0 || h <= 0) {
            showAlert('Please enter valid custom dimensions.');
            return;
        }

        if (unit === 'cm') {
            w /= 2.54;
            h /= 2.54;
        } else if (unit === 'mm') {
            w /= 25.4;
            h /= 25.4;
        }

        idSettings.customW = w;
        idSettings.customH = h;
    }

    idModal.classList.remove('active');
    idModal.setAttribute('aria-hidden', 'true');
});

cancelIdBtn.addEventListener('click', () => {
    idModal.classList.remove('active');
    idModal.setAttribute('aria-hidden', 'true');
    if (photoSizeSelect.value === 'id_picture') {
        photoSizeSelect.value = '2x2';
    }
});

borderToggleBtn.addEventListener('click', () => {
    isBorderEnabled = !isBorderEnabled;
    borderToggleBtn.textContent = isBorderEnabled ? 'Border: ON' : 'Border: OFF';
    borderToggleBtn.classList.toggle('active', isBorderEnabled);

    document.querySelectorAll('.photo-slot img').forEach(img => {
        img.classList.toggle('photo-border', isBorderEnabled);
    });
});

bwToggleBtn.addEventListener('click', () => {
    isBwEnabled = !isBwEnabled;
    bwToggleBtn.textContent = isBwEnabled ? 'B&W: ON' : 'B&W: OFF';
    bwToggleBtn.classList.toggle('active', isBwEnabled);

    document.querySelectorAll('.photo-slot img, .gallery-item img').forEach(img => {
        img.classList.toggle('grayscale', isBwEnabled);
    });
});

boldBtn.addEventListener('click', () => {
    tempIsBold = !tempIsBold;
    boldBtn.classList.toggle('active', tempIsBold);
});

italicBtn.addEventListener('click', () => {
    tempIsItalic = !tempIsItalic;
    italicBtn.classList.toggle('active', tempIsItalic);
});

saveQtyBtn.addEventListener('click', () => {
    if (currentEditId !== null) {
        const imgObj = uploadedImages.find(obj => obj.id === currentEditId);

        if (imgObj) {
            imgObj.qty1x1 = parseInt(qty1x1Input.value, 10) || 0;
            imgObj.qty2x2 = parseInt(qty2x2Input.value, 10) || 0;
            imgObj.desc = descTextInput.value;
            imgObj.font = descFontSelect.value;
            imgObj.isBold = tempIsBold;
            imgObj.isItalic = tempIsItalic;

            const wrapper = Array.from(gallery.querySelectorAll('.gallery-item')).find(item => item.dataset.id === currentEditId);
            if (wrapper) {
                const badge = wrapper.querySelector('.qty-badge');
                badge.textContent = `1x1: ${imgObj.qty1x1} | 2x2: ${imgObj.qty2x2}`;
            }
        }
    }

    qtyModal.classList.remove('active');
    qtyModal.setAttribute('aria-hidden', 'true');
});

cancelQtyBtn.addEventListener('click', () => {
    qtyModal.classList.remove('active');
    qtyModal.setAttribute('aria-hidden', 'true');
});

new Sortable(gallery, {
    animation: 150,
    ghostClass: 'blue-background-class',
    onEnd: evt => {
        const rect = gallery.getBoundingClientRect();
        const original = evt.originalEvent;
        let x;
        let y;

        if (original.changedTouches) {
            x = original.changedTouches[0].clientX;
            y = original.changedTouches[0].clientY;
        } else {
            x = original.clientX;
            y = original.clientY;
        }

        if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) {
            evt.item.remove();
        }

        updateImageArrayOrder();
    }
});

function renderGalleryItem(id, src, q1, q2) {
    const wrapper = document.createElement('div');
    wrapper.className = 'gallery-item';
    wrapper.dataset.id = id;

    const img = document.createElement('img');
    img.src = src;
    if (isBwEnabled) img.classList.add('grayscale');

    const badge = document.createElement('div');
    badge.className = 'qty-badge';
    badge.textContent = `1x1: ${q1} | 2x2: ${q2}`;

    wrapper.addEventListener('click', () => {
        if (photoSizeSelect.value === 'id_picture') {
            idModal.classList.add('active');
            idModal.setAttribute('aria-hidden', 'false');
            return;
        }

        currentEditId = id;
        const imgObj = uploadedImages.find(obj => obj.id === id);
        if (!imgObj) return;

        if (photoSizeSelect.value === 'mixed') {
            qtyGroup1.style.display = 'flex';
            qtyGroup2.style.display = 'flex';
        } else {
            qtyGroup1.style.display = 'none';
            qtyGroup2.style.display = 'none';
        }

        qty1x1Input.value = imgObj.qty1x1 || 0;
        qty2x2Input.value = imgObj.qty2x2 || 0;
        descTextInput.value = imgObj.desc || '';
        descFontSelect.value = imgObj.font || 'Arial';

        tempIsBold = imgObj.isBold || false;
        tempIsItalic = imgObj.isItalic || false;

        boldBtn.classList.toggle('active', tempIsBold);
        italicBtn.classList.toggle('active', tempIsItalic);
        qtyModal.classList.add('active');
        qtyModal.setAttribute('aria-hidden', 'false');
    });

    wrapper.appendChild(img);
    wrapper.appendChild(badge);
    gallery.appendChild(wrapper);
    updateImageArrayOrder();
}

function updateImageArrayOrder() {
    const wrappers = gallery.querySelectorAll('.gallery-item');
    const newArray = [];

    wrappers.forEach(wrapper => {
        const id = wrapper.dataset.id;
        const imgObj = uploadedImages.find(obj => obj.id === id);
        if (imgObj) newArray.push(imgObj);
    });

    uploadedImages = newArray;
}

function addDescriptionToSlot(slot, itemData) {
    if (!itemData.desc || itemData.desc.trim() === '') return;

    const descDiv = document.createElement('div');
    descDiv.className = 'photo-desc';
    descDiv.textContent = itemData.desc;
    descDiv.style.fontFamily = itemData.font;
    if (itemData.isBold) descDiv.style.fontWeight = 'bold';
    if (itemData.isItalic) descDiv.style.fontStyle = 'italic';
    slot.appendChild(descDiv);
}

function createPaperPage(width, height) {
    const page = document.createElement('div');
    page.className = 'paper-page';
    page.style.width = `${width}in`;
    page.style.height = `${height}in`;
    page.dataset.paperWidth = width;
    page.dataset.paperHeight = height;
    return page;
}

function createPhotoSlot(imgObj, w, h) {
    const slot = document.createElement('div');
    slot.className = 'photo-slot';
    slot.dataset.imageId = imgObj.id;
    slot.style.width = `${w}in`;
    slot.style.height = `${h}in`;

    const img = document.createElement('img');
    img.src = imgObj.src;

    if (isBorderEnabled) img.classList.add('photo-border');
    if (isBwEnabled) img.classList.add('grayscale');

    slot.appendChild(img);
    addDescriptionToSlot(slot, imgObj);
    return slot;
}

function getActualPaperSize() {
    const basePaper = paperSpecs[paperSizeSelect.value];
    let width = basePaper.w;
    let height = basePaper.h;

    if (paperOrientationSelect.value === 'landscape') {
        width = basePaper.h;
        height = basePaper.w;
    }

    return { width, height };
}

function finishLayoutGeneration() {
    setPreviewActionsVisible(true);
    requestPreviewFit();
}

generateBtn.addEventListener('click', () => {
    if (uploadedImages.length === 0) {
        showAlert('Please upload some images first before generating the layout.');
        return;
    }

    printPreview.innerHTML = '';
    setPreviewActionsVisible(false);

    const { width: actualPaperW, height: actualPaperH } = getActualPaperSize();
    const margin = 0.25;

    if (photoSizeSelect.value === 'id_picture') {
        if (uploadedImages.length < 2) {
            showAlert('Please upload at least 2 images for the ID picture layout.');
            return;
        }

        const imgFront = uploadedImages[0];
        const imgBack = uploadedImages[1];

        const slotW = idSettings.sizeMode === 'standard' ? 3.370 : idSettings.customW;
        const slotH = idSettings.sizeMode === 'standard' ? 2.126 : idSettings.customH;

        if (idSettings.layoutMode === 'paper') {
            const flipContainer = document.createElement('div');
            flipContainer.className = 'flip-container';
            flipContainer.style.width = `${actualPaperW}in`;
            flipContainer.style.height = `${actualPaperH}in`;
            flipContainer.addEventListener('click', () => {
                flipContainer.classList.toggle('flipped');
            });

            const flipInner = document.createElement('div');
            flipInner.className = 'flip-inner';

            const page1 = createPaperPage(actualPaperW, actualPaperH);
            page1.classList.add('page-center', 'flip-front');
            page1.appendChild(createPhotoSlot(imgFront, slotW, slotH));

            const page2 = createPaperPage(actualPaperW, actualPaperH);
            page2.classList.add('page-center', 'flip-back');
            page2.appendChild(createPhotoSlot(imgBack, slotW, slotH));

            flipInner.appendChild(page1);
            flipInner.appendChild(page2);
            flipContainer.appendChild(flipInner);
            printPreview.appendChild(flipContainer);
        } else {
            const page1 = createPaperPage(actualPaperW, actualPaperH);
            page1.classList.add('page-column-gap');
            page1.appendChild(createPhotoSlot(imgFront, slotW, slotH));
            page1.appendChild(createPhotoSlot(imgBack, slotW, slotH));
            printPreview.appendChild(page1);
        }

        finishLayoutGeneration();
        return;
    }

    if (photoSizeSelect.value === 'mixed') {
        const itemsToPrint = [];

        uploadedImages.forEach(imgObj => {
            for (let i = 0; i < imgObj.qty2x2; i++) itemsToPrint.push({ ...imgObj, type: '2x2' });
        });

        uploadedImages.forEach(imgObj => {
            for (let i = 0; i < imgObj.qty1x1; i++) itemsToPrint.push({ ...imgObj, type: '1x1' });
        });

        if (itemsToPrint.length === 0) {
            showAlert("You haven't set a quantity yet. Please click on the pictures to set the number of copies.");
            return;
        }

        const usableW = actualPaperW - margin * 2;
        const usableH = actualPaperH - margin * 2;
        const cols = Math.floor(usableW / 1);
        const rows = Math.floor(usableH / 1);
        let currentGrid = [];
        let currentPage;

        function createNewPage() {
            currentGrid = Array(rows).fill().map(() => Array(cols).fill(false));
            currentPage = createPaperPage(actualPaperW, actualPaperH);
            currentPage.style.position = 'relative';
            printPreview.appendChild(currentPage);
        }

        function renderSlot(item, r, c, size) {
            const slot = document.createElement('div');
            slot.className = 'photo-slot';
            slot.dataset.imageId = item.id;
            slot.style.position = 'absolute';
            slot.style.left = `${margin + c * 1}in`;
            slot.style.top = `${margin + r * 1}in`;
            slot.style.width = `${size}in`;
            slot.style.height = `${size}in`;

            const img = document.createElement('img');
            img.src = item.src;
            if (isBorderEnabled) img.classList.add('photo-border');
            if (isBwEnabled) img.classList.add('grayscale');

            slot.appendChild(img);
            addDescriptionToSlot(slot, item);
            currentPage.appendChild(slot);
        }

        function placeItem(item) {
            if (item.type === '2x2') {
                for (let r = 0; r <= rows - 2; r++) {
                    for (let c = 0; c <= cols - 2; c++) {
                        if (!currentGrid[r][c] && !currentGrid[r + 1][c] && !currentGrid[r][c + 1] && !currentGrid[r + 1][c + 1]) {
                            currentGrid[r][c] = true;
                            currentGrid[r + 1][c] = true;
                            currentGrid[r][c + 1] = true;
                            currentGrid[r + 1][c + 1] = true;
                            renderSlot(item, r, c, 2);
                            return true;
                        }
                    }
                }
            } else {
                for (let r = 0; r < rows; r++) {
                    for (let c = 0; c < cols; c++) {
                        if (!currentGrid[r][c]) {
                            currentGrid[r][c] = true;
                            renderSlot(item, r, c, 1);
                            return true;
                        }
                    }
                }
            }

            return false;
        }

        createNewPage();
        itemsToPrint.forEach(item => {
            if (!placeItem(item)) {
                createNewPage();
                placeItem(item);
            }
        });

        finishLayoutGeneration();
        return;
    }

    const photo = photoSpecs[photoSizeSelect.value];
    const usableW = actualPaperW - margin * 2;
    const usableH = actualPaperH - margin * 2;

    const colsNormal = Math.floor(usableW / photo.w);
    const rowsNormal = Math.floor(usableH / photo.h);
    const totalNormal = colsNormal * rowsNormal;

    const colsRotated = Math.floor(usableW / photo.h);
    const rowsRotated = Math.floor(usableH / photo.w);
    const totalRotated = colsRotated * rowsRotated;

    let finalSlotW = photo.w;
    let finalSlotH = photo.h;
    let photosPerPage = totalNormal;

    if (totalRotated > totalNormal) {
        finalSlotW = photo.h;
        finalSlotH = photo.w;
        photosPerPage = totalRotated;
    }

    if (photosPerPage === 0) {
        showAlert('The selected photo size does not fit the chosen paper size and orientation.');
        return;
    }

    let currentPage;
    let photoCount = 0;

    uploadedImages.forEach(imgObj => {
        if (photoCount % photosPerPage === 0) {
            currentPage = createPaperPage(actualPaperW, actualPaperH);
            currentPage.style.padding = `${margin}in`;
            printPreview.appendChild(currentPage);
        }

        const slot = createPhotoSlot(imgObj, finalSlotW, finalSlotH);

        if (photoSizeSelect.value === 'wallet') {
            slot.querySelector('img').classList.add('wallet-fit');
        }

        currentPage.appendChild(slot);
        photoCount++;
    });

    finishLayoutGeneration();
});

function getPdfFormat() {
    const currentPage = printPreview.querySelector('.paper-page');
    if (currentPage) {
        return [parsePageInches(currentPage, 'width'), parsePageInches(currentPage, 'height')];
    }

    const base = paperSpecs[paperSizeSelect.value];
    return paperOrientationSelect.value === 'landscape' ? [base.h, base.w] : [base.w, base.h];
}

function getPdfOrientation() {
    const [width, height] = getPdfFormat();
    return width > height ? 'landscape' : 'portrait';
}

async function exportPdfLayout() {
    if (!printPreview.querySelector('.paper-page')) {
        showAlert('Generate a layout before exporting.');
        return;
    }

    const originalScrollY = window.scrollY;
    const restorePreviewScale = suspendPreviewScaling();
    printPreview.classList.add('export-mode');
    window.scrollTo(0, 0);

    const opt = {
        margin: 0,
        filename: 'layout_generator.pdf',
        image: { type: 'jpeg', quality: 1 },
        html2canvas: {
            scale: 2,
            useCORS: true,
            scrollY: 0,
            backgroundColor: '#ffffff'
        },
        jsPDF: {
            unit: 'in',
            format: getPdfFormat(),
            orientation: getPdfOrientation()
        }
    };

    try {
        await html2pdf().set(opt).from(printPreview).save();
    } finally {
        printPreview.classList.remove('export-mode');
        restorePreviewScale();
        window.scrollTo(0, originalScrollY);
    }
}

exportBtn.addEventListener('click', async () => {
    setButtonBusy(exportBtn, true, 'Exporting...');

    try {
        await exportPdfLayout();
    } catch (error) {
        console.error(error);
        showAlert('The PDF export could not be completed.');
    } finally {
        setButtonBusy(exportBtn, false);
    }
});

function populateFontSelect(fonts) {
    const families = Array.from(new Set(fonts.filter(Boolean))).sort((a, b) => a.localeCompare(b));
    editorFontSelect.innerHTML = '';

    families.forEach(font => {
        const option = document.createElement('option');
        option.value = font;
        option.textContent = font;
        option.style.fontFamily = font;
        editorFontSelect.appendChild(option);
    });

    if (!editorFontSelect.value && families.length > 0) {
        editorFontSelect.value = families.includes('Arial') ? 'Arial' : families[0];
    }
}

async function loadInstalledFonts() {
    populateFontSelect(FALLBACK_FONTS);

    if (!('queryLocalFonts' in window) || !window.isSecureContext) {
        installedFontFamilies = FALLBACK_FONTS;
        return;
    }

    try {
        const fontData = await window.queryLocalFonts();
        const localFamilies = fontData.map(font => font.family).filter(Boolean);
        installedFontFamilies = Array.from(new Set([...FALLBACK_FONTS, ...localFamilies]));
        populateFontSelect(installedFontFamilies);
    } catch (error) {
        installedFontFamilies = FALLBACK_FONTS;
        console.info('Local font access unavailable; using fallback fonts.', error);
    }
}

function setEditorMode(mode) {
    editorMode = mode;
    editorMoveToolBtn.classList.toggle('active', mode === 'move');
    editorAddTextBtn.classList.toggle('active', mode === 'text');
    pdfEditorCanvas.classList.toggle('text-tool-active', mode === 'text');
}

function getEditableTextTarget(element = editorSelectedSlot) {
    if (!element) return null;
    if (element.classList.contains('editor-text-box')) return element;
    return element.querySelector('.photo-desc');
}

function syncEditorTextControls() {
    const textTarget = getEditableTextTarget();
    if (!textTarget) return;

    const computed = window.getComputedStyle(textTarget);
    const fontFamily = computed.fontFamily.split(',')[0].replaceAll('"', '').replaceAll("'", '').trim();
    const matchingOption = Array.from(editorFontSelect.options).find(option => option.value === fontFamily);
    if (matchingOption) editorFontSelect.value = matchingOption.value;
    editorFontSizeInput.value = Math.round(parseFloat(computed.fontSize)) || 18;
    editorTextColorInput.value = rgbToHex(computed.color) || '#111111';
}

function rgbToHex(color) {
    const match = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
    if (!match) return '#111111';
    return `#${[match[1], match[2], match[3]].map(value => Number(value).toString(16).padStart(2, '0')).join('')}`;
}

function applyTextControlChanges() {
    const textTarget = getEditableTextTarget();
    if (!textTarget) return;

    textTarget.style.fontFamily = editorFontSelect.value;
    textTarget.style.fontSize = `${Math.max(6, Math.min(120, parseInt(editorFontSizeInput.value, 10) || 18))}px`;
    textTarget.style.color = editorTextColorInput.value;
    markEditorDirty();
}

function markEditorDirty() {
    if (pdfEditorModal.classList.contains('active')) {
        editorHasUnsavedChanges = true;
    }
}

function selectEditorSlot(slot) {
    if (editorSelectedSlot) {
        editorSelectedSlot.classList.remove('is-selected');
    }

    editorSelectedSlot = slot;

    if (editorSelectedSlot) {
        editorSelectedSlot.classList.add('is-selected');
        syncEditorTextControls();
    }
}

function ensureResizeHandle(element) {
    EDITOR_RESIZE_HANDLES.forEach(mode => {
        let resizeHandle = element.querySelector(`:scope > .resize-handle[data-resize-mode="${mode}"]`);
        if (!resizeHandle) {
            resizeHandle = document.createElement('span');
            resizeHandle.className = 'resize-handle';
            resizeHandle.dataset.resizeMode = mode;
            element.appendChild(resizeHandle);
        }

        resizeHandle.contentEditable = 'false';
    });

    element.querySelectorAll(':scope > .resize-handle').forEach(handle => {
        if (!EDITOR_RESIZE_HANDLES.includes(handle.dataset.resizeMode)) {
            handle.remove();
        }
    });
}

function focusTextBoxForEditing(element) {
    element.contentEditable = 'true';
    element.spellcheck = false;
    element.classList.add('is-editing');
    element.focus();

    const selection = window.getSelection();
    const range = document.createRange();
    const resizeHandle = element.querySelector(':scope > .resize-handle');

    if (resizeHandle) {
        const handleIndex = Array.from(element.childNodes).indexOf(resizeHandle);
        range.setStart(element, handleIndex);
        range.collapse(true);
    } else {
        range.selectNodeContents(element);
        range.collapse(false);
    }

    if (selection) {
        selection.removeAllRanges();
        selection.addRange(range);
    }
}

function stopTextBoxEditing(element) {
    element.contentEditable = 'false';
    element.classList.remove('is-editing');
}

function enableEditableElement(element) {
    element.classList.add('editable-slot', 'editable-element');
    element.tabIndex = 0;

    const desc = element.querySelector('.photo-desc');
    if (desc) {
        desc.contentEditable = 'true';
        desc.spellcheck = false;
        desc.classList.add('editable-text');
    }

    if (element.classList.contains('editor-text-box')) {
        element.contentEditable = 'false';
        element.spellcheck = false;

        if (!element.dataset.textBoxReady) {
            element.addEventListener('dblclick', event => {
                if (event.target.closest('.resize-handle')) return;
                selectEditorSlot(element);
                focusTextBoxForEditing(element);
                event.stopPropagation();
            });

            element.addEventListener('blur', () => {
                stopTextBoxEditing(element);
            });

            element.addEventListener('keydown', event => {
                if (event.key === 'Escape') {
                    stopTextBoxEditing(element);
                    element.blur();
                }
            });

            element.dataset.textBoxReady = 'true';
        }
    }

    ensureResizeHandle(element);
}

function prepareEditableLayout(container) {
    const pages = Array.from(container.querySelectorAll('.paper-page'));

    pages.forEach(page => {
        const pageRect = page.getBoundingClientRect();
        const slots = Array.from(page.querySelectorAll('.photo-slot, .editor-text-box'));
        const measures = slots.map(slot => {
            const rect = slot.getBoundingClientRect();
            return {
                slot,
                left: rect.left - pageRect.left,
                top: rect.top - pageRect.top,
                width: rect.width,
                height: rect.height
            };
        });

        page.classList.add('editor-page');
        page.style.position = 'relative';
        page.style.display = 'block';
        page.style.padding = '0';
        page.style.overflow = 'hidden';

        measures.forEach(measure => {
            const { slot } = measure;
            slot.style.position = 'absolute';
            slot.style.left = `${measure.left}px`;
            slot.style.top = `${measure.top}px`;
            slot.style.width = `${measure.width}px`;
            slot.style.height = `${measure.height}px`;
            slot.style.margin = '0';
            enableEditableElement(slot);
        });
    });
}

function openPdfEditor() {
    if (!printPreview.querySelector('.paper-page')) {
        showAlert('Generate a layout before opening the editor.');
        return;
    }

    pdfEditorCanvas.innerHTML = printPreview.innerHTML;
    pdfEditorModal.classList.add('active');
    pdfEditorModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('editor-open');
    selectEditorSlot(null);
    setEditorMode('move');
    editorHasUnsavedChanges = false;
    loadInstalledFonts();

    requestAnimationFrame(() => {
        prepareEditableLayout(pdfEditorCanvas);
        editorHasUnsavedChanges = false;
    });
}

async function closePdfEditor({ force = false } = {}) {
    if (!force && editorHasUnsavedChanges) {
        const closeChoice = await showConfirmModal({
            title: 'Unsaved Changes',
            message: 'You have unsaved edits in the PDF editor. Choose what to do before closing.',
            confirmLabel: 'Discard Changes',
            saveLabel: 'Save & Close',
            cancelLabel: 'Continue Editing'
        });

        if (closeChoice === 'cancel') return false;
        if (closeChoice === 'save') {
            saveEditorChanges({ close: false });
        }
    }

    pdfEditorModal.classList.remove('active');
    pdfEditorModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('editor-open');
    pdfEditorCanvas.innerHTML = '';
    selectEditorSlot(null);
    editorHasUnsavedChanges = false;
    return true;
}

function findSelfAndDescendants(root, selector) {
    const matches = root.matches && root.matches(selector) ? [root] : [];
    return matches.concat(Array.from(root.querySelectorAll(selector)));
}

function stripEditorArtifacts(root) {
    findSelfAndDescendants(root, '.resize-handle').forEach(handle => handle.remove());
    findSelfAndDescendants(root, '.is-selected').forEach(element => element.classList.remove('is-selected'));
    findSelfAndDescendants(root, '.editable-slot, .editable-element').forEach(element => {
        element.classList.remove('editable-slot', 'editable-element');
        element.removeAttribute('tabindex');
    });
    findSelfAndDescendants(root, '.editable-text').forEach(element => element.classList.remove('editable-text'));
    findSelfAndDescendants(root, '.editor-text-box').forEach(element => {
        element.classList.remove('is-editing');
        element.removeAttribute('data-text-box-ready');
        if (element.style.background && element.style.background.includes('rgba')) {
            element.style.background = 'transparent';
        }
    });
    findSelfAndDescendants(root, '.editor-page').forEach(element => element.classList.remove('editor-page'));
    findSelfAndDescendants(root, '[contenteditable]').forEach(element => {
        element.removeAttribute('contenteditable');
        element.removeAttribute('spellcheck');
    });
}

function saveEditorChanges({ close = true } = {}) {
    const clone = pdfEditorCanvas.cloneNode(true);
    stripEditorArtifacts(clone);
    printPreview.innerHTML = clone.innerHTML;
    setPreviewActionsVisible(true);
    requestPreviewFit();
    editorHasUnsavedChanges = false;

    if (close) {
        closePdfEditor({ force: true });
    }
}

function getEditorLayerElements(page) {
    return Array.from(page.querySelectorAll(':scope > .editable-element'));
}

function normalizeEditorLayers(page) {
    getEditorLayerElements(page).forEach((element, index) => {
        element.style.zIndex = String(index + 1);
    });
}

function moveEditorLayer(action) {
    if (!editorSelectedSlot) return;

    const page = editorSelectedSlot.parentElement;
    if (!page) return;

    let elements = getEditorLayerElements(page);
    const index = elements.indexOf(editorSelectedSlot);
    if (index === -1) return;

    normalizeEditorLayers(page);
    elements = getEditorLayerElements(page);
    let moved = false;

    if (action === 'front') {
        page.appendChild(editorSelectedSlot);
        moved = index < elements.length - 1;
    } else if (action === 'back') {
        page.insertBefore(editorSelectedSlot, elements[0]);
        moved = index > 0;
    } else if (action === 'forward' && index < elements.length - 1) {
        page.insertBefore(editorSelectedSlot, elements[index + 2] || null);
        moved = true;
    } else if (action === 'backward' && index > 0) {
        page.insertBefore(editorSelectedSlot, elements[index - 1]);
        moved = true;
    }

    normalizeEditorLayers(page);
    selectEditorSlot(editorSelectedSlot);
    if (moved) markEditorDirty();
}

editPdfBtn.addEventListener('click', openPdfEditor);

editorMoveToolBtn.addEventListener('click', () => setEditorMode('move'));

editorAddTextBtn.addEventListener('click', () => {
    setEditorMode('text');
    addEditorTextBox();
});

editorFontSelect.addEventListener('change', applyTextControlChanges);
editorFontSizeInput.addEventListener('input', applyTextControlChanges);
editorTextColorInput.addEventListener('input', applyTextControlChanges);

savePdfEditBtn.addEventListener('click', () => {
    saveEditorChanges();
});

closePdfEditorBtn.addEventListener('click', () => closePdfEditor());

deleteEditorSelectionBtn.addEventListener('click', () => {
    if (!editorSelectedSlot) return;
    const nextSelection = editorSelectedSlot.nextElementSibling || editorSelectedSlot.previousElementSibling;
    editorSelectedSlot.remove();
    selectEditorSlot(nextSelection && nextSelection.classList.contains('editable-element') ? nextSelection : null);
    markEditorDirty();
});

duplicateEditorSelectionBtn.addEventListener('click', () => {
    if (!editorSelectedSlot) return;
    const clone = editorSelectedSlot.cloneNode(true);
    stripEditorArtifacts(clone);
    enableEditableElement(clone);
    clone.style.left = `${(parseFloat(editorSelectedSlot.style.left) || 0) + 18}px`;
    clone.style.top = `${(parseFloat(editorSelectedSlot.style.top) || 0) + 18}px`;
    editorSelectedSlot.parentElement.appendChild(clone);
    normalizeEditorLayers(clone.parentElement);
    selectEditorSlot(clone);
    markEditorDirty();
});

bringToFrontBtn.addEventListener('click', () => moveEditorLayer('front'));
bringForwardBtn.addEventListener('click', () => moveEditorLayer('forward'));
sendBackwardBtn.addEventListener('click', () => moveEditorLayer('backward'));
sendToBackBtn.addEventListener('click', () => moveEditorLayer('back'));

saveEditedPdfBtn.addEventListener('click', async () => {
    setButtonBusy(saveEditedPdfBtn, true, 'Saving...');

    try {
        saveEditorChanges({ close: false });
        await exportPdfLayout();
    } catch (error) {
        console.error(error);
        showAlert('The edited PDF could not be saved.');
    } finally {
        setButtonBusy(saveEditedPdfBtn, false);
    }
});

function addEditorTextBox(page = null, x = null, y = null) {
    const targetPage = page || (editorSelectedSlot && editorSelectedSlot.closest('.paper-page')) || pdfEditorCanvas.querySelector('.paper-page');
    if (!targetPage) return;

    const box = document.createElement('div');
    box.className = 'editor-text-box';
    box.textContent = 'Double-click to edit text';
    box.style.position = 'absolute';
    box.style.left = `${x ?? Math.max(24, targetPage.clientWidth / 2 - 110)}px`;
    box.style.top = `${y ?? Math.max(24, targetPage.clientHeight / 2 - 24)}px`;
    box.style.width = '220px';
    box.style.minHeight = '44px';
    box.style.fontFamily = editorFontSelect.value || 'Arial';
    box.style.fontSize = `${parseInt(editorFontSizeInput.value, 10) || 18}px`;
    box.style.color = editorTextColorInput.value || '#111111';
    box.style.padding = '8px 10px';
    box.style.lineHeight = '1.25';
    box.style.zIndex = '5';

    targetPage.appendChild(box);
    enableEditableElement(box);
    normalizeEditorLayers(targetPage);
    selectEditorSlot(box);
    markEditorDirty();
    box.focus({ preventScroll: true });
}

pdfEditorCanvas.addEventListener('pointerdown', event => {
    if (!pdfEditorModal.classList.contains('active')) return;

    const pageForText = event.target.closest('.paper-page');
    if (editorMode === 'text' && pageForText && !event.target.closest('.editable-element')) {
        const pageRect = pageForText.getBoundingClientRect();
        addEditorTextBox(pageForText, event.clientX - pageRect.left, event.clientY - pageRect.top);
        setEditorMode('move');
        return;
    }

    const handle = event.target.closest('.resize-handle');
    const slot = event.target.closest('.editable-element');

    if (!slot || !pdfEditorCanvas.contains(slot)) {
        selectEditorSlot(null);
        return;
    }

    const page = slot.closest('.paper-page');
    if (!page) return;

    selectEditorSlot(slot);

    if (event.target.closest('[contenteditable="true"]') && !handle) {
        return;
    }

    event.preventDefault();

    const startLeft = parseFloat(slot.style.left) || 0;
    const startTop = parseFloat(slot.style.top) || 0;
    const startWidth = slot.offsetWidth;
    const startHeight = slot.offsetHeight;

    editorDragState = {
        mode: handle ? 'resize' : 'move',
        slot,
        page,
        pointerId: event.pointerId,
        resizeMode: handle ? handle.dataset.resizeMode || 'se' : null,
        hasChanged: false,
        startX: event.clientX,
        startY: event.clientY,
        startLeft,
        startTop,
        startWidth,
        startHeight
    };

    slot.setPointerCapture(event.pointerId);
});

document.addEventListener('pointermove', event => {
    if (!editorDragState) return;

    const state = editorDragState;
    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;
    const pageWidth = state.page.clientWidth;
    const pageHeight = state.page.clientHeight;
    const minSize = 24;

    event.preventDefault();

    if (state.mode === 'move') {
        const maxLeft = Math.max(0, pageWidth - state.startWidth);
        const maxTop = Math.max(0, pageHeight - state.startHeight);
        const nextLeft = Math.min(Math.max(0, state.startLeft + dx), maxLeft);
        const nextTop = Math.min(Math.max(0, state.startTop + dy), maxTop);

        state.slot.style.left = `${nextLeft}px`;
        state.slot.style.top = `${nextTop}px`;
    } else {
        const mode = state.resizeMode || 'se';
        let nextLeft = state.startLeft;
        let nextTop = state.startTop;
        let nextWidth = state.startWidth;
        let nextHeight = state.startHeight;

        if (mode.includes('e')) {
            nextWidth = state.startWidth + dx;
        }

        if (mode.includes('s')) {
            nextHeight = state.startHeight + dy;
        }

        if (mode.includes('w')) {
            nextLeft = state.startLeft + dx;
            nextWidth = state.startWidth - dx;
        }

        if (mode.includes('n')) {
            nextTop = state.startTop + dy;
            nextHeight = state.startHeight - dy;
        }

        if (nextWidth < minSize) {
            if (mode.includes('w')) nextLeft = state.startLeft + state.startWidth - minSize;
            nextWidth = minSize;
        }

        if (nextHeight < minSize) {
            if (mode.includes('n')) nextTop = state.startTop + state.startHeight - minSize;
            nextHeight = minSize;
        }

        if (nextLeft < 0) {
            nextWidth += nextLeft;
            nextLeft = 0;
        }

        if (nextTop < 0) {
            nextHeight += nextTop;
            nextTop = 0;
        }

        nextWidth = Math.min(Math.max(minSize, nextWidth), pageWidth - nextLeft);
        nextHeight = Math.min(Math.max(minSize, nextHeight), pageHeight - nextTop);

        if (state.slot.classList.contains('photo-slot')) {
            state.slot.classList.add('manual-stretch');
        }

        state.slot.style.left = `${nextLeft}px`;
        state.slot.style.top = `${nextTop}px`;
        state.slot.style.width = `${nextWidth}px`;
        state.slot.style.height = `${nextHeight}px`;
    }

    state.hasChanged = true;
});

document.addEventListener('pointerup', event => {
    if (!editorDragState) return;

    try {
        editorDragState.slot.releasePointerCapture(editorDragState.pointerId);
    } catch (error) {
        // Pointer capture may already be released by the browser.
    }

    if (editorDragState.hasChanged) {
        markEditorDirty();
    }

    editorDragState = null;
});

pdfEditorCanvas.addEventListener('input', event => {
    if (event.target.closest('.editable-element')) {
        markEditorDirty();
    }
});

function nextFrame() {
    return new Promise(resolve => requestAnimationFrame(resolve));
}

function parsePageInches(page, axis) {
    const datasetValue = axis === 'width' ? page.dataset.paperWidth : page.dataset.paperHeight;
    if (datasetValue) return parseFloat(datasetValue);

    const styleValue = axis === 'width' ? page.style.width : page.style.height;
    if (styleValue && styleValue.endsWith('in')) return parseFloat(styleValue);

    const pixels = axis === 'width' ? page.offsetWidth : page.offsetHeight;
    return pixels / 96;
}

function renderElementToCanvas(element) {
    const options = {
        margin: 0,
        html2canvas: {
            scale: 2,
            useCORS: true,
            scrollY: 0,
            backgroundColor: '#ffffff'
        }
    };

    if (window.html2canvas) {
        return window.html2canvas(element, options.html2canvas);
    }

    return html2pdf().set(options).from(element).toCanvas().get('canvas');
}

async function exportPreviewToDocx() {
    if (!printPreview.querySelector('.paper-page')) {
        showAlert('Generate a layout before exporting.');
        return;
    }

    const originalScrollY = window.scrollY;
    const pageImages = [];

    const restorePreviewScale = suspendPreviewScaling();

    printPreview.classList.add('export-mode');
    window.scrollTo(0, 0);
    await nextFrame();

    try {
        const pages = Array.from(printPreview.querySelectorAll('.paper-page'));

        for (let i = 0; i < pages.length; i++) {
            setButtonBusy(exportDocxBtn, true, `Page ${i + 1}/${pages.length}`);
            const page = pages[i];
            const canvas = await renderElementToCanvas(page);

            pageImages.push({
                base64: canvas.toDataURL('image/png').split(',')[1],
                widthIn: parsePageInches(page, 'width'),
                heightIn: parsePageInches(page, 'height')
            });
        }
    } finally {
        printPreview.classList.remove('export-mode');
        restorePreviewScale();
        window.scrollTo(0, originalScrollY);
    }

    const docxBlob = buildDocxBlob(pageImages);
    downloadBlob(docxBlob, 'layout_generator.docx');
}

exportDocxBtn.addEventListener('click', async () => {
    setButtonBusy(exportDocxBtn, true, 'Exporting...');

    try {
        await exportPreviewToDocx();
    } catch (error) {
        console.error(error);
        showAlert('The DOCX export could not be completed.');
    } finally {
        setButtonBusy(exportDocxBtn, false);
    }
});

function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
}

function buildDocxBlob(pageImages) {
    if (pageImages.length === 0) {
        throw new Error('No pages to export.');
    }

    const firstPage = pageImages[0];
    const pageWidthTwips = Math.round(firstPage.widthIn * 1440);
    const pageHeightTwips = Math.round(firstPage.heightIn * 1440);
    const orientation = firstPage.widthIn > firstPage.heightIn ? ' w:orient="landscape"' : '';

    const files = [
        {
            name: '[Content_Types].xml',
            data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
    <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
    <Default Extension="xml" ContentType="application/xml"/>
    <Default Extension="png" ContentType="image/png"/>
    <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
    <Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>
    <Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>
</Types>`
        },
        {
            name: '_rels/.rels',
            data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
    <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
    <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>
    <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>
</Relationships>`
        },
        {
            name: 'word/document.xml',
            data: buildDocumentXml(pageImages, pageWidthTwips, pageHeightTwips, orientation)
        },
        {
            name: 'word/_rels/document.xml.rels',
            data: buildDocumentRels(pageImages.length)
        },
        {
            name: 'docProps/core.xml',
            data: buildCoreProps()
        },
        {
            name: 'docProps/app.xml',
            data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties" xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes">
    <Application>Layout Generator</Application>
</Properties>`
        }
    ];

    pageImages.forEach((page, index) => {
        files.push({
            name: `word/media/page-${index + 1}.png`,
            data: base64ToUint8Array(page.base64)
        });
    });

    return new Blob([createZip(files)], {
        type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    });
}

function buildDocumentXml(pageImages, pageWidthTwips, pageHeightTwips, orientation) {
    const pagesXml = pageImages.map((page, index) => {
        const cx = Math.round(page.widthIn * 914400);
        const cy = Math.round(page.heightIn * 914400);
        const pageBreak = index < pageImages.length - 1 ? '<w:r><w:br w:type="page"/></w:r>' : '';
        const relId = `rId${index + 1}`;
        const docPrId = index + 1;

        return `<w:p>
    <w:pPr><w:spacing w:before="0" w:after="0" w:line="0" w:lineRule="exact"/></w:pPr>
    <w:r>
        <w:drawing>
            <wp:anchor distT="0" distB="0" distL="0" distR="0" simplePos="0" relativeHeight="${251659264 + index}" behindDoc="0" locked="0" layoutInCell="1" allowOverlap="1">
                <wp:simplePos x="0" y="0"/>
                <wp:positionH relativeFrom="page"><wp:posOffset>0</wp:posOffset></wp:positionH>
                <wp:positionV relativeFrom="page"><wp:posOffset>0</wp:posOffset></wp:positionV>
                <wp:extent cx="${cx}" cy="${cy}"/>
                <wp:effectExtent l="0" t="0" r="0" b="0"/>
                <wp:wrapNone/>
                <wp:docPr id="${docPrId}" name="Layout page ${docPrId}"/>
                <wp:cNvGraphicFramePr><a:graphicFrameLocks noChangeAspect="1"/></wp:cNvGraphicFramePr>
                <a:graphic>
                    <a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">
                        <pic:pic>
                            <pic:nvPicPr>
                                <pic:cNvPr id="${docPrId}" name="layout-page-${docPrId}.png"/>
                                <pic:cNvPicPr/>
                            </pic:nvPicPr>
                            <pic:blipFill>
                                <a:blip r:embed="${relId}"/>
                                <a:stretch><a:fillRect/></a:stretch>
                            </pic:blipFill>
                            <pic:spPr>
                                <a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm>
                                <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
                            </pic:spPr>
                        </pic:pic>
                    </a:graphicData>
                </a:graphic>
            </wp:anchor>
        </w:drawing>
    </w:r>
    ${pageBreak}
</w:p>`;
    }).join('');

    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"
    xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
    xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"
    xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
    xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">
    <w:body>
        ${pagesXml}
        <w:sectPr>
            <w:pgSz w:w="${pageWidthTwips}" w:h="${pageHeightTwips}"${orientation}/>
            <w:pgMar w:top="0" w:right="0" w:bottom="0" w:left="0" w:header="0" w:footer="0" w:gutter="0"/>
            <w:cols w:space="0"/>
            <w:docGrid w:linePitch="360"/>
        </w:sectPr>
    </w:body>
</w:document>`;
}

function buildDocumentRels(count) {
    const imageRels = Array.from({ length: count }, (_, index) => {
        const id = index + 1;
        return `<Relationship Id="rId${id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/page-${id}.png"/>`;
    }).join('');

    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
    ${imageRels}
</Relationships>`;
}

function buildCoreProps() {
    const now = new Date().toISOString();

    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties"
    xmlns:dc="http://purl.org/dc/elements/1.1/"
    xmlns:dcterms="http://purl.org/dc/terms/"
    xmlns:dcmitype="http://purl.org/dc/dcmitype/"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
    <dc:title>Layout Generator Export</dc:title>
    <dc:creator>Layout Generator</dc:creator>
    <cp:lastModifiedBy>Layout Generator</cp:lastModifiedBy>
    <dcterms:created xsi:type="dcterms:W3CDTF">${now}</dcterms:created>
    <dcterms:modified xsi:type="dcterms:W3CDTF">${now}</dcterms:modified>
</cp:coreProperties>`;
}

function base64ToUint8Array(base64) {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);

    for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
    }

    return bytes;
}

let crcTable = null;

function getCrcTable() {
    if (crcTable) return crcTable;

    crcTable = new Uint32Array(256);

    for (let n = 0; n < 256; n++) {
        let c = n;
        for (let k = 0; k < 8; k++) {
            c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
        }
        crcTable[n] = c >>> 0;
    }

    return crcTable;
}

function crc32(data) {
    const table = getCrcTable();
    let crc = 0xffffffff;

    for (let i = 0; i < data.length; i++) {
        crc = table[(crc ^ data[i]) & 0xff] ^ (crc >>> 8);
    }

    return (crc ^ 0xffffffff) >>> 0;
}

function createZip(files) {
    const encoder = new TextEncoder();
    const now = new Date();
    const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | Math.floor(now.getSeconds() / 2);
    const dosDate = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
    const chunks = [];
    const centralChunks = [];
    let offset = 0;

    function pushChunk(chunk) {
        chunks.push(chunk);
        offset += chunk.length;
    }

    files.forEach(file => {
        const nameBytes = encoder.encode(file.name);
        const dataBytes = typeof file.data === 'string' ? encoder.encode(file.data) : file.data;
        const crc = crc32(dataBytes);
        const localOffset = offset;

        const localHeader = new Uint8Array(30);
        const localView = new DataView(localHeader.buffer);
        localView.setUint32(0, 0x04034b50, true);
        localView.setUint16(4, 20, true);
        localView.setUint16(6, 0, true);
        localView.setUint16(8, 0, true);
        localView.setUint16(10, dosTime, true);
        localView.setUint16(12, dosDate, true);
        localView.setUint32(14, crc, true);
        localView.setUint32(18, dataBytes.length, true);
        localView.setUint32(22, dataBytes.length, true);
        localView.setUint16(26, nameBytes.length, true);
        localView.setUint16(28, 0, true);

        pushChunk(localHeader);
        pushChunk(nameBytes);
        pushChunk(dataBytes);

        const centralHeader = new Uint8Array(46);
        const centralView = new DataView(centralHeader.buffer);
        centralView.setUint32(0, 0x02014b50, true);
        centralView.setUint16(4, 20, true);
        centralView.setUint16(6, 20, true);
        centralView.setUint16(8, 0, true);
        centralView.setUint16(10, 0, true);
        centralView.setUint16(12, dosTime, true);
        centralView.setUint16(14, dosDate, true);
        centralView.setUint32(16, crc, true);
        centralView.setUint32(20, dataBytes.length, true);
        centralView.setUint32(24, dataBytes.length, true);
        centralView.setUint16(28, nameBytes.length, true);
        centralView.setUint16(30, 0, true);
        centralView.setUint16(32, 0, true);
        centralView.setUint16(34, 0, true);
        centralView.setUint16(36, 0, true);
        centralView.setUint32(38, 0, true);
        centralView.setUint32(42, localOffset, true);

        centralChunks.push(centralHeader, nameBytes);
    });

    const centralDirectoryOffset = offset;
    let centralDirectorySize = 0;

    centralChunks.forEach(chunk => {
        chunks.push(chunk);
        centralDirectorySize += chunk.length;
    });

    const endHeader = new Uint8Array(22);
    const endView = new DataView(endHeader.buffer);
    endView.setUint32(0, 0x06054b50, true);
    endView.setUint16(4, 0, true);
    endView.setUint16(6, 0, true);
    endView.setUint16(8, files.length, true);
    endView.setUint16(10, files.length, true);
    endView.setUint32(12, centralDirectorySize, true);
    endView.setUint32(16, centralDirectoryOffset, true);
    endView.setUint16(20, 0, true);
    chunks.push(endHeader);

    const totalSize = chunks.reduce((sum, chunk) => sum + chunk.length, 0);
    const zipBytes = new Uint8Array(totalSize);
    let cursor = 0;

    chunks.forEach(chunk => {
        zipBytes.set(chunk, cursor);
        cursor += chunk.length;
    });

    return zipBytes;
}
