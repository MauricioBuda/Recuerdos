import { onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";

import { auth, googleProvider } from "./firebase.js";



// ============================================================

// NUESTROS RECUERDOS — interfaz con persistencia en Google Drive

// Archivo: src/main.js

// La autenticación usa Firebase; los datos y archivos se guardan en el Drive

// propietario a través de un puente HtmlService de Apps Script.

// ============================================================



const $ = (selector, root = document) => root.querySelector(selector);



const elements = {

  loginSection: $("#login-section"),

  privateApp: $("#private-app"),

  signInButton: $("#google-sign-in-button"),

  signOutButton: $("#sign-out-button"),

  currentUser: $("#current-user"),

  loginMessage: $("#login-message"),
  favoritesToast: $("#favorites-toast"),



  memoryForm: $("#memory-form"),

  uploadSection: $("#subir"),
  uploadSectionToggle: $("#upload-section-toggle"),
  uploadSectionToggleLabel: $("#upload-section-toggle-label"),
  uploadSectionToggleIcon: $("#upload-section-toggle-icon"),
  uploadSectionContent: $("#upload-section-content"),

  memoryId: $("#memory-id"),

  memoryFolder: $("#memory-folder"),

  folderForm: $("#folder-form"),
  cancelFolderButton: $("#cancel-folder-button"),
  folderSubmitButton: $("#folder-submit-button"),
  folderAppearanceDetails: $("#folder-appearance-details"),
  folderIcon: $("#folder-icon"),
  folderColor: $("#folder-color"),
  folderCoverMemory: $("#folder-cover-memory"),
  folderCoverGalleryToggle: $("#folder-cover-gallery-toggle"),
  folderCoverGallery: $("#folder-cover-gallery"),
  folderCoverFolder: $("#folder-cover-folder"),
  folderCoverGalleryList: $("#folder-cover-gallery-list"),
  folderCoverGalleryEmpty: $("#folder-cover-gallery-empty"),
  folderCoverCollageMode: $("#folder-cover-collage-mode"),
  folderCoverCollageActions: $("#folder-cover-collage-actions"),
  folderCoverCollageCount: $("#folder-cover-collage-count"),
  folderCoverCollageCreate: $("#folder-cover-collage-create"),
  folderCoverCollageBack: $("#folder-cover-collage-back"),
  folderCoverCollageApply: $("#folder-cover-collage-apply"),
  folderCoverCollageCancel: $("#folder-cover-collage-cancel"),
  folderCoverCollageDialog: $("#folder-cover-collage-dialog"),
  folderCoverCollageDialogTitle: $("#folder-cover-collage-dialog-title"),
  folderCoverCollageDialogDescription: $("#folder-cover-collage-dialog-description"),
  folderCoverCollageDialogBody: $("#folder-cover-collage-dialog-body"),
  folderCoverCollageEditor: $("#folder-cover-collage-editor"),
  folderCoverCollageEditGrid: $("#folder-cover-collage-edit-grid"),
  folderCoverCollageActiveLabel: $("#folder-cover-collage-active-label"),
  folderCoverCollageResetActive: $("#folder-cover-collage-reset-active"),
  folderCoverCollageDialogFooter: $("#folder-cover-collage-dialog-footer"),
  folderCoverCollageDialogStatus: $("#folder-cover-collage-dialog-status"),
  folderCoverFile: $("#folder-cover-file"),
  folderCoverPreview: $("#folder-cover-preview"),
  folderCoverCropper: $("#folder-cover-cropper"),
  folderCoverPreviewImage: $("#folder-cover-preview-image"),
  folderCoverFileName: $("#folder-cover-file-name"),
  folderCoverResetPosition: $("#folder-cover-reset-position"),
  folderCoverClear: $("#folder-cover-clear"),
  appRoot: $("#app"),
  globalLoadingOverlay: $("#global-loading-overlay"),
  globalLoadingBasic: $("#global-loading-basic"),
  globalLoadingMessage: $("#global-loading-message"),
  globalLoadingContent: $("#global-loading-content"),

  folderTitle: $("#folder-title"),

  folderFormMessage: $("#folder-form-message"),

  foldersGrid: $("#folders-grid"),

  foldersCount: $("#folders-count"),
  folderOrderOpenButton: $("#folder-order-open-button"),
  folderOrderOverlay: $("#folder-order-overlay"),
  folderOrderList: $("#folder-order-list"),
  folderOrderMessage: $("#folder-order-message"),
  folderOrderDescription: $("#folder-order-description"),
  folderOrderCloseButton: $("#folder-order-close-button"),
  folderOrderCancelButton: $("#folder-order-cancel-button"),
  folderOrderSaveButton: $("#folder-order-save-button"),

  filtersToggle: $("#filters-toggle"),
  filtersToggleIcon: $("#filters-toggle-icon"),
  filtersContent: $("#filters-content"),
  activeFolderHeading: $("#active-folder-heading"),
  activeFolderTitle: $("#active-folder-title"),
  activeFolderTopButton: $("#active-folder-top-button"),
  scrollToTopButton: $("#scroll-to-top-button"),

  showAllMemoriesButton: $("#show-all-memories-button"),
  toggleMemorySelection: $("#toggle-memory-selection"),
  memorySelectionToolbar: $("#memory-selection-toolbar"),
  memorySelectionCount: $("#memory-selection-count"),
  selectVisibleMemories: $("#select-visible-memories"),
  bulkMoveFolder: $("#bulk-move-folder"),
  bulkMoveMemories: $("#bulk-move-memories"),
  bulkAddFavorites: $("#bulk-add-favorites"),
  bulkRemoveFavorites: $("#bulk-remove-favorites"),
  bulkDeleteMemories: $("#bulk-delete-memories"),
  cancelMemorySelection: $("#cancel-memory-selection"),

  photoInput: $("#photo-input"),

  videoInput: $("#video-input"),

  audioInput: $("#audio-input"),

  selectedFiles: $("#selected-files"),
  mediaSelectionFieldset: $("#media-selection-fieldset"),
  existingFileNameEditor: $("#existing-file-name-editor"),
  existingPhotoCropButton: $("#existing-photo-crop-button"),
  existingPhotoCropResult: $("#existing-photo-crop-result"),
  existingPhotoCropResultImage: $("#existing-photo-crop-result-image"),
  existingPhotoCropResultButton: $("#existing-photo-crop-result-button"),
  photoCropDialog: $("#photo-crop-dialog"),
  photoCropStage: $("#photo-crop-stage"),
  photoCropImage: $("#photo-crop-image"),
  photoCropSelection: $("#photo-crop-selection"),
  photoCropCancel: $("#photo-crop-cancel"),
  photoCropReset: $("#photo-crop-reset"),
  photoCropApply: $("#photo-crop-apply"),
  photoCropClose: $("#photo-crop-close"),
  existingFileName: $("#existing-file-name"),
  existingFileExtension: $("#existing-file-extension"),
  createSomethingFieldset: $("#create-something-fieldset"),
  existingFileDescriptionControl: $("#existing-file-description-control"),
  existingFileDescription: $("#existing-file-description"),
  memoryDescriptionLabel: $("#memory-description-label"),

  description: $("#memory-description"),

  memoryDate: $("#memory-date"),

  formMessage: $("#memory-form-message"),

  saveButton: $("#save-memory-button"),

  cancelEditButton: $("#cancel-edit-button"),



  cameraPreview: $("#camera-preview"),
  cameraCapturePreview: $("#camera-capture-preview"),
  cameraCapturePanel: $("#camera-capture-panel"),
  closeCameraWidgetButton: $("#close-camera-widget"),
  cameraPlaceholder: $("#camera-placeholder"),

  photoCanvas: $("#photo-canvas"),

  startCameraButton: $("#start-camera-button"),

  takePhotoButton: $("#take-photo-button"),

  startVideoButton: $("#start-video-button"),

  stopVideoButton: $("#stop-video-button"),

  stopCameraButton: $("#stop-camera-button"),



  audioCapturePanel: $("#audio-capture-panel"),
  closeAudioWidgetButton: $("#close-audio-widget"),
  audioStatusIndicator: $("#audio-status-indicator"),

  audioStatusText: $("#audio-status-text"),

  startAudioButton: $("#start-audio-button"),

  stopAudioButton: $("#stop-audio-button"),

  audioPreview: $("#audio-preview"),



  uploadProgressArea: $("#upload-progress-area"),

  uploadStatus: $("#upload-status"),
  uploadProgressPercent: $("#upload-progress-percent"),
  uploadProgressFill: $("#upload-progress-fill"),
  uploadProgress: $("#upload-progress"),
  uploadFriendlyMessage: $("#upload-friendly-message"),
  uploadDurationNotice: $("#upload-duration-notice"),



  search: $("#memory-search"),

  filterScope: $("#filter-scope"),

  filterType: $("#filter-type"),

  sort: $("#sort-memories"),

  clearFiltersButton: $("#clear-filters-button"),

  memoriesCount: $("#memories-count"),

  memoriesLoading: $("#memories-loading"),

  memoriesEmpty: $("#memories-empty"),

  memoriesError: $("#memories-error"),

  memoriesErrorText: $("#memories-error-text"),

  retryMemoriesButton: $("#retry-memories-button"),

  memoriesGrid: $("#memories-grid"),



  deleteDialog: $("#delete-confirmation-dialog"),

  cancelDeleteButton: $("#cancel-delete-button"),

  confirmDeleteButton: $("#confirm-delete-button"),



  photoViewerDialog: $("#photo-viewer-dialog"),

  photoViewerImage: $("#photo-viewer-image"),

  photoViewerImageFrame: $("#photo-viewer-image-frame"),

  photoViewerCaption: $("#photo-viewer-caption"),
  photoViewerPosition: $("#photo-viewer-position"),
  photoViewerPrevious: $("#photo-viewer-prev"),
  photoViewerNext: $("#photo-viewer-next"),
  photoViewerDescriptionArea: $("#photo-viewer-description-area"),
  photoViewerDescription: $("#photo-viewer-description"),
  photoViewerGeneralDescription: $("#photo-viewer-general-description"),
  photoVoiceNotesArea: $("#photo-voice-notes-area"),
  photoAddVoiceNote: $("#photo-add-voice-note"),
  photoVoiceNoteList: $("#photo-voice-note-list"),
  photoVoiceNoteComposer: $("#photo-voice-note-composer"),
  photoVoiceNoteStatus: $("#photo-voice-note-status"),
  photoVoiceNoteStart: $("#photo-voice-note-start"),
  photoVoiceNoteStop: $("#photo-voice-note-stop"),
  photoVoiceNotePreview: $("#photo-voice-note-preview"),
  photoVoiceNoteCancel: $("#photo-voice-note-cancel"),
  photoVoiceNoteSave: $("#photo-voice-note-save"),
  surpriseMemoryButton: $("#surprise-memory-button"),
  memoryDraftStatus: $("#memory-draft-status"),
  memoryDraftRestoreDialog: $("#memory-draft-restore-dialog"),
  memoryDraftRestoreDescription: $("#memory-draft-restore-description"),
  memoryDraftRestoreButton: $("#memory-draft-restore"),
  memoryDraftDiscardButton: $("#memory-draft-discard"),

  photoDownloadButton: $("#photo-download"),

  photoShareButton: $("#photo-share"),

  photoViewerStage: $("#photo-viewer-stage"),

  photoViewerLoading: $("#photo-viewer-loading"),

  photoViewerQualitySpinner: $("#photo-viewer-quality-spinner"),

  photoViewerLoadingMessage: $("#photo-viewer-loading-message"),

  photoViewerStatus: $("#photo-viewer-status"),

  photoRotateButton: $("#photo-rotate"),

  photoZoomOut: $("#photo-zoom-out"),

  photoZoomIn: $("#photo-zoom-in"),

  photoZoomReset: $("#photo-zoom-reset"),

  photoZoomLevel: $("#photo-zoom-level"),

  photoViewerClose: $("#photo-viewer-close"),

  videoViewerDialog: $("#video-viewer-dialog"),
  videoViewerTitle: $("#video-viewer-title"),
  videoViewerPlayer: $("#video-viewer-player"),
  videoViewerClose: $("#video-viewer-close"),
  videoViewerStatus: $("#video-viewer-status"),

};



const state = {

  selectedFiles: [],

  editingMemory: null,

  memories: [],

  folders: [],

  activeFolderId: "all",

  folderFormOpen: false,
  editingFolderId: null,
  isSavingFolder: false,
  pendingFolderCoverFile: null,
  pendingFolderCoverPreviewUrl: "",
  previousFolderCoverSelection: "",
  lastFolderCoverSelection: "",
  folderCoverPositionX: 50,
  folderCoverPositionY: 50,
  folderCoverDrag: null,
  folderCoverGalleryObserver: null,
  folderCoverDataUrls: new Map(),
  folderCoverRequests: new Map(),
  folderCoverCollageMode: false,
  folderCoverCollagePreviewMode: false,
  folderCoverCollageSelection: new Set(),
  folderCoverCollageTransforms: new Map(),
  folderCoverCollageImages: [],
  folderCoverCollageActiveIndex: 0,
  folderCoverCollageBusy: false,
  pendingFolderCoverCollage: null,
  folderCoverGalleryPlaceholder: null,
  folderCoverCollageActionsPlaceholder: null,
  folderCoverCollageDialogPlaceholder: null,
  folderOrderOpen: false,
  folderOrderDraft: [],
  folderOrderDraggedId: "",
  folderOrderSnapshot: null,
  multiSelectMode: false,
  selectedMemoryIds: new Set(),
  visibleMemoryIds: [],
  editingSaveKey: "",

  cameraStream: null,

  audioStream: null,

  videoRecorder: null,

  audioRecorder: null,

  videoChunks: [],

  audioChunks: [],

  pendingDeleteId: null,

  isEditing: false,
  isNewMemoryComposerOpen: false,

  isSavingMemory: false,


  isBulkActionProcessing: false,

  nextId: 1,

  objectUrls: new Set(),

  autoSuggestedMemoryDate: "",

  memoryDateManuallyEdited: false,

  exifSuggestionRequest: 0,

  backendReady: false,

  favoriteToastTimer: null,

  backendUserUid: null,

  backendLoadPromise: null,

  pendingSharedNavigation: null,

  sharedNavigationHandled: false,
  voiceNoteRecorder: null,
  voiceNoteStream: null,
  voiceNoteChunks: [],
  voiceNotePendingBlob: null,
  voiceNotePendingUrl: "",
  voiceNotePendingId: "",
  voiceNoteDurationMs: 0,
  voiceNoteStartedAt: 0,
  voiceNoteTimer: null,
  voiceNoteTargetMemoryId: "",
  voiceNoteObjectUrls: new Map(),
  voiceNoteCancelRequested: false,
  memoryDraftRestoreCandidate: null,
  memoryDraftRestoreChecked: false,
  memoryDraftSaveTimer: null,
  memoryDraftSaveQueue: Promise.resolve(),
  memoryDraftSaveSequence: 0,
  memoryDraftRestoring: false,
  memoryDraftMissingFileCount: 0,

};



// Puente seguro entre la aplicación Vite y Apps Script. Apps Script se abre

// en un iframe propio porque el navegador no permite leer directamente las

// respuestas de ContentService desde localhost por CORS.

const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbw2fk8dvKthMnejYIt3EfZIr1s98s0U70NYFF2A3Gc2mFuAUoGUqjxwWpwAkLbPqaK2/exec";

const BRIDGE_CHANNEL = "NUESTROS_RECUERDOS_DRIVE_BRIDGE_V1";

const MAX_FILE_BYTES = 200 * 1024 * 1024;
const DIRECT_UPLOAD_MAX_BYTES = 5 * 1024 * 1024;
const RESUMABLE_CHUNK_BYTES = 4 * 1024 * 1024; // múltiplo de 256 KiB requerido por Drive.
const DIRECT_MEDIA_DOWNLOAD_MAX_BYTES = 5 * 1024 * 1024;
const MEDIA_DOWNLOAD_CHUNK_BYTES = 4 * 1024 * 1024; // múltiplo de 256 KiB requerido por Drive.
const MAX_OPTIMIZED_IMAGE_DIMENSION = 2560;
const MAX_OPTIMIZED_IMAGE_BYTES = 8 * 1024 * 1024;
const IMAGE_CACHE_DB_NAME = "nuestros-recuerdos-image-cache";
const IMAGE_CACHE_STORE_NAME = "images";
const IMAGE_CACHE_MAX_BYTES = 220 * 1024 * 1024;
const IMAGE_CACHE_MAX_ENTRIES = 350;
const MEMORY_DRAFT_STORE_NAME = "drafts";
const MEMORY_DRAFT_KEY_PREFIX = "memory-draft:";
const MEMORY_DRAFT_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;
const MAX_VOICE_NOTE_BYTES = 10 * 1024 * 1024;
const MAX_VOICE_NOTE_DURATION_MS = 3 * 60 * 1000;
const MAX_FOLDER_COVER_BYTES = 5 * 1024 * 1024;

let driveBridgeFrame = null;

let driveBridgeChildWindow = null;

let driveBridgeReadyResolve = null;

let driveBridgeReadyReject = null;

let driveBridgeReadyTimer = null;

let driveBridgeReadyPromise = null;

let driveBridgeRequestNumber = 0;

const driveBridgePending = new Map();
const persistentImageObjectUrls = new Map();
const optimizingMemoryIds = new Set();
let imageCacheDbPromise = null;



function getDriveBridge() {

  if (driveBridgeFrame) return driveBridgeReadyPromise;



  driveBridgeReadyPromise = new Promise((resolve, reject) => {

    driveBridgeReadyResolve = resolve;

    driveBridgeReadyReject = reject;

  });

  driveBridgeReadyTimer = setTimeout(() => {

    driveBridgeReadyReject?.(new Error("Apps Script no respondió. Verificá que hayas agregado Bridge.html y actualizado el despliegue."));

    driveBridgeReadyReject = null;

  }, 30000);



  window.addEventListener("message", (event) => {

    if (!driveBridgeFrame) return;

    const message = event.data;

    if (!message || message.channel !== BRIDGE_CHANNEL) return;



    // Apps Script agrega iframes internos de sandbox. El código HTML del

    // puente no emite los mensajes desde driveBridgeFrame.contentWindow,

    // sino desde un iframe descendiente alojado en googleusercontent.com.

    const origin = event.origin || "";

      const trustedOrigin = origin === "https://script.google.com" || /^https:\/\/(?:[a-z0-9-]+\.)*googleusercontent\.com$/i.test(origin);


    if (!trustedOrigin) return;



    if (message.type === "ready") {

      // Verificamos que la ventana emisora sea descendiente del iframe

      // de Apps Script y la guardamos para enviarle las solicitudes.

      let sourceWindow = event.source;

      let belongsToBridge = false;

      while (sourceWindow) {

        if (sourceWindow === driveBridgeFrame.contentWindow) {

          belongsToBridge = true;

          break;

        }

        try {

          const parentWindow = sourceWindow.parent;

          if (!parentWindow || parentWindow === sourceWindow) break;

          sourceWindow = parentWindow;

        } catch (_) {

          break;

        }

      }

      if (!belongsToBridge || !event.source) return;

      driveBridgeChildWindow = event.source;

      if (driveBridgeReadyTimer) clearTimeout(driveBridgeReadyTimer);

      driveBridgeReadyTimer = null;

      driveBridgeReadyResolve?.();

      driveBridgeReadyResolve = null;

      driveBridgeReadyReject = null;

      return;

    }



    if (event.source !== driveBridgeChildWindow) return;

    if (message.type !== "result" || !message.requestId) return;

    const pending = driveBridgePending.get(message.requestId);

    if (!pending) return;

    clearTimeout(pending.timeout);

    driveBridgePending.delete(message.requestId);

    if (message.ok) pending.resolve(message.data);

    else pending.reject(new Error(message.error || "Apps Script no pudo completar la operación."));

  });



  driveBridgeFrame = document.createElement("iframe");

  driveBridgeFrame.title = "Conexión privada con Google Drive";

  driveBridgeFrame.setAttribute("aria-hidden", "true");

  driveBridgeFrame.tabIndex = -1;

  driveBridgeFrame.style.cssText = "position:fixed;width:1px;height:1px;left:-10px;bottom:0;border:0;opacity:0;pointer-events:none";

  driveBridgeFrame.src = `${APPS_SCRIPT_URL}?bridge=1`;

  document.body.append(driveBridgeFrame);

  return driveBridgeReadyPromise;

}



async function callDriveBridge(action, payload = {}) {

  const user = auth.currentUser;

  if (!user) throw new Error("La sesión de Google expiró. Iniciá sesión nuevamente.");

  try {

    await getDriveBridge();

  } catch (error) {

    driveBridgeFrame?.remove();

    driveBridgeFrame = null;

    driveBridgeChildWindow = null;

    driveBridgeReadyPromise = null;

    driveBridgeReadyResolve = null;

    driveBridgeReadyReject = null;

    if (driveBridgeReadyTimer) clearTimeout(driveBridgeReadyTimer);

    driveBridgeReadyTimer = null;

    throw error;

  }

  let token;
  try {
    token = await user.getIdToken();
  } catch (error) {
    throw new Error(getFriendlyErrorMessage(error, { action }));
  }

  const requestId = `nr-${Date.now()}-${++driveBridgeRequestNumber}`;



  const requestContext = {
    action,
    fileName: payload?.file?.name || payload?.coverFile?.name || payload?.name || "",
    fileSize: Number(payload?.file?.size || payload?.coverFile?.size || payload?.file?.bytes || payload?.fileSize || payload?.totalBytes || payload?.size || 0),
  };

  return new Promise((resolve, reject) => {

    // Cada fragmento de descarga es pequeño; si el puente no responde, se
    // informa el problema en un plazo acotado. Las subidas conservan un margen
    // mayor porque pueden necesitar más tiempo según la conexión.
    const mediaReadActions = ["get-media", "get-media-info", "get-media-chunk", "get-thumbnail", "get-optimized-media"];
    const longTransferActions = ["save-memory", "save-optimized-media", "begin-memory-upload", "upload-memory-chunk", "get-memory-upload-status", "commit-memory-upload"];
    const requestTimeout = mediaReadActions.includes(action)
      ? 90000
      : longTransferActions.includes(action) ? 240000 : 180000;
    const timeout = setTimeout(() => {

      driveBridgePending.delete(requestId);

      reject(new Error("La conexión con Google Drive tardó demasiado. Volvé a intentar."));

    }, requestTimeout);

    driveBridgePending.set(requestId, { resolve, reject, timeout });

    if (!driveBridgeChildWindow) {

      clearTimeout(timeout);

      driveBridgePending.delete(requestId);

      reject(new Error("El puente de Apps Script no quedó listo para recibir solicitudes."));

      return;

    }

    try {
      driveBridgeChildWindow.postMessage({
        channel: BRIDGE_CHANNEL,
        type: "request",
        requestId,
        action,
        token,
        payload,
      }, "*");
    } catch (error) {
      clearTimeout(timeout);
      driveBridgePending.delete(requestId);
      reject(error);
    }

  }).catch((error) => {
    const friendlyError = new Error(getFriendlyErrorMessage(error, requestContext));
    friendlyError.cause = error;
    friendlyError.action = action;
    throw friendlyError;
  });

}



let uploadSectionTransitionId = 0;
let uploadSectionTransitionTimer = null;

function setUploadSectionExpanded(expanded) {
  if (!elements.uploadSectionToggle || !elements.uploadSectionContent || !elements.uploadSection) return;

  const isExpanded = Boolean(expanded);
  const currentlyExpanded = elements.uploadSectionToggle.getAttribute("aria-expanded") === "true";
  const content = elements.uploadSectionContent;
  const toggle = elements.uploadSectionToggle;
  const transitionId = ++uploadSectionTransitionId;
  // Debe coincidir con el max-height de 1100 ms definido en style.css.
  // El formulario colapsa antes de desplazar a la tarjeta editada.
  const transitionDuration = 1100;

  if (uploadSectionTransitionTimer !== null) {
    window.clearTimeout(uploadSectionTransitionTimer);
    uploadSectionTransitionTimer = null;
  }

  if (isExpanded !== currentlyExpanded) {
    if (isExpanded) {
      // Reveal the content at height zero, then animate it to its measured height.
      content.hidden = false;
      content.inert = false;
      content.style.overflow = "hidden";
      content.style.maxHeight = "0px";
      content.style.opacity = "0";
      content.style.transform = "translateY(-6px)";
      void content.offsetHeight;

      window.requestAnimationFrame(() => {
        if (transitionId !== uploadSectionTransitionId) return;

        content.classList.add("is-expanded");
        content.style.maxHeight = `${content.scrollHeight}px`;
        content.style.opacity = "1";
        content.style.transform = "translateY(0)";

        uploadSectionTransitionTimer = window.setTimeout(() => {
          if (transitionId !== uploadSectionTransitionId ||
              toggle.getAttribute("aria-expanded") !== "true") return;

          // Remove the height cap after the animation so the form can resize normally.
          content.style.maxHeight = "none";
          content.style.overflow = "";
          uploadSectionTransitionTimer = null;
        }, transitionDuration + 40);
      });
    } else {
      // Freeze the current height before collapsing it, and prevent tabbing into it.
      content.hidden = false;
      content.inert = true;
      content.style.overflow = "hidden";
      content.style.maxHeight = `${content.scrollHeight}px`;
      content.style.opacity = "1";
      content.style.transform = "translateY(0)";
      void content.offsetHeight;

      window.requestAnimationFrame(() => {
        if (transitionId !== uploadSectionTransitionId) return;

        content.classList.remove("is-expanded");
        content.style.maxHeight = "0px";
        content.style.opacity = "0";
        content.style.transform = "translateY(-6px)";

        uploadSectionTransitionTimer = window.setTimeout(() => {
          if (transitionId !== uploadSectionTransitionId ||
              toggle.getAttribute("aria-expanded") === "true") return;

          content.hidden = true;
          content.style.maxHeight = "";
          content.style.opacity = "";
          content.style.transform = "";
          content.style.overflow = "";
          uploadSectionTransitionTimer = null;
        }, transitionDuration + 40);
      });
    }
  }

  toggle.setAttribute("aria-expanded", String(isExpanded));
  toggle.title = isExpanded
    ? "Ocultar el formulario para subir un recuerdo"
    : "Mostrar el formulario para subir un recuerdo";

  if (elements.uploadSectionToggleLabel) {
    elements.uploadSectionToggleLabel.textContent = isExpanded
      ? "Ocultar formulario de carga"
      : "Subir un recuerdo";
  }

  if (elements.uploadSectionToggleIcon) {
    elements.uploadSectionToggleIcon.textContent = isExpanded ? "−" : "+";
  }

  elements.uploadSection.classList.toggle("is-collapsed", !isExpanded);
} 

elements.uploadSectionToggle?.addEventListener("click", () => {
  const isExpanded = elements.uploadSectionToggle.getAttribute("aria-expanded") === "true";
  const isRecording = state.videoRecorder?.state === "recording" || state.audioRecorder?.state === "recording";
  // No permitir ocultar los controles mientras se edita, guarda o graba.
  if (isExpanded && (state.isEditing || elements.saveButton?.disabled || isRecording)) return;
  setUploadSectionExpanded(!isExpanded);
});

let uploadFriendlyMessageTimer = null;
let uploadInteractionSnapshot = null;

function setUploadDurationNotice(entries = []) {
  const notice = elements.uploadDurationNotice;
  if (!notice) return;
  const files = (entries || []).filter((entry) => entry?.file instanceof Blob);
  if (!files.length) {
    notice.textContent = "";
    notice.hidden = true;
    return;
  }
  const totalBytes = files.reduce((sum, entry) => sum + entry.file.size, 0);
  const largeFiles = files.filter((entry) => entry.file.size >= 20 * 1024 * 1024);
  const messages = [];
  if (largeFiles.length) {
    const largest = largeFiles.reduce((current, entry) => entry.file.size > current.file.size ? entry : current);
    messages.push(largeFiles.length === 1
      ? `«${largest.fileName || largest.file.name}» pesa ${formatBytes(largest.file.size)}. Lo enviaremos por partes; puede demorar un poco más.`
      : `Hay ${largeFiles.length} archivos de gran tamaño. Los enviaremos por partes y puede llevar un rato.`);
  }
  if (files.length > 5) {
    messages.push(`Son ${files.length} archivos. Los vamos a guardar uno por uno para cuidar la conexión.`);
  } else if (totalBytes >= 50 * 1024 * 1024 && !largeFiles.length) {
    messages.push(`En conjunto ocupan ${formatBytes(totalBytes)}. La carga puede demorar un poco más de lo habitual.`);
  }
  notice.textContent = messages.join(" ");
  notice.hidden = messages.length === 0;
}

function startUploadFriendlyMessages() {
  stopUploadFriendlyMessages();

  const messages = [
    "Inmortalizando recuerdos ♥",
    "Paciencia, estos recuerdos estaban pesados",
    "Ya casi ♥",
  ];

  if (!elements.uploadFriendlyMessage) return;

  let messageIndex = 0;
  elements.uploadFriendlyMessage.textContent = messages[messageIndex];

  uploadFriendlyMessageTimer = window.setInterval(() => {
    messageIndex += 1;
    if (messageIndex < messages.length) {
      elements.uploadFriendlyMessage.textContent = messages[messageIndex];
    }

    if (messageIndex >= messages.length - 1) {
      window.clearInterval(uploadFriendlyMessageTimer);
      uploadFriendlyMessageTimer = null;
    }
  }, 10000);
}

function stopUploadFriendlyMessages() {
  if (uploadFriendlyMessageTimer !== null) {
    window.clearInterval(uploadFriendlyMessageTimer);
    uploadFriendlyMessageTimer = null;
  }
}

let globalLoadingCount = 0;
let globalLoadingSnapshot = null;
let uploadLoadingRelease = null;
let folderEditorOverlayRelease = null;
let memoryEditorOverlayRelease = null;
let cameraWidgetOverlayRelease = null;
let audioWidgetOverlayRelease = null;
let scrollTopVisibilityFrame = 0;

function beginGlobalLoading(message = "Procesando…", {
  contentElement = null,
  editorMode = false,
  hideElements = [],
  captureMode = false,
} = {}) {
  const hiddenElementStates = hideElements
    .filter((element) => element instanceof HTMLElement && element !== contentElement)
    .map((element) => ({ element, hidden: element.hidden, inert: element.inert }));
  const token = {
    released: false,
    contentElement,
    editorMode,
    captureMode,
    placeholder: null,
    originalHidden: contentElement?.hidden ?? false,
    hiddenElementStates,
  };

  if (!globalLoadingSnapshot) {
    const app = elements.appRoot;
    globalLoadingSnapshot = {
      scrollY: window.scrollY,
      appInert: app?.inert ?? false,
      appAriaBusy: app?.getAttribute("aria-busy"),
    };
    if (app) {
      app.inert = true;
      app.setAttribute("aria-busy", "true");
    }
    document.documentElement.classList.add("is-global-loading");
    document.body.classList.add("is-global-loading");
    if (elements.globalLoadingOverlay) elements.globalLoadingOverlay.hidden = false;
  }

  globalLoadingCount += 1;
  if (message && elements.globalLoadingMessage) elements.globalLoadingMessage.textContent = message;

  if (contentElement && elements.globalLoadingContent) {
    token.placeholder = document.createComment("global-loading-content-placeholder");
    contentElement.parentNode?.insertBefore(token.placeholder, contentElement);
    contentElement.hidden = false;
    elements.globalLoadingContent.hidden = false;
    elements.globalLoadingContent.append(contentElement);
    if (elements.globalLoadingOverlay) {
      elements.globalLoadingOverlay.classList.toggle("is-editor-mode", Boolean(editorMode));
      elements.globalLoadingOverlay.classList.toggle("is-capture-mode", Boolean(captureMode));
    }
    if (elements.globalLoadingBasic) elements.globalLoadingBasic.hidden = Boolean(!editorMode);
  } else if (elements.globalLoadingBasic) {
    elements.globalLoadingBasic.hidden = false;
    elements.globalLoadingOverlay?.classList.remove("is-editor-mode");
    if (elements.globalLoadingContent) elements.globalLoadingContent.hidden = true;
  }

  hiddenElementStates.forEach(({ element }) => {
    element.hidden = true;
    element.inert = true;
  });

  return () => {
    if (token.released) return;
    token.released = true;

    if (contentElement && token.placeholder) {
      token.placeholder.parentNode?.insertBefore(contentElement, token.placeholder);
      token.placeholder.remove();
      contentElement.hidden = token.originalHidden;
    }

    hiddenElementStates.forEach(({ element, hidden, inert }) => {
      element.hidden = hidden;
      element.inert = inert;
    });

    if (captureMode) elements.globalLoadingOverlay?.classList.remove("is-capture-mode");

    globalLoadingCount = Math.max(0, globalLoadingCount - 1);
    if (globalLoadingCount > 0) return;

    if (elements.globalLoadingOverlay) {
      elements.globalLoadingOverlay.hidden = true;
      elements.globalLoadingOverlay.classList.remove("is-editor-mode", "is-capture-mode");
    }
    if (elements.globalLoadingBasic) elements.globalLoadingBasic.hidden = false;
    if (elements.globalLoadingContent) {
      elements.globalLoadingContent.hidden = true;
      elements.globalLoadingContent.replaceChildren();
    }

    const snapshot = globalLoadingSnapshot;
    globalLoadingSnapshot = null;
    if (elements.appRoot) {
      elements.appRoot.inert = snapshot?.appInert ?? false;
      if (snapshot?.appAriaBusy == null) elements.appRoot.removeAttribute("aria-busy");
      else elements.appRoot.setAttribute("aria-busy", snapshot.appAriaBusy);
    }
    document.documentElement.classList.remove("is-global-loading");
    document.body.classList.remove("is-global-loading");
    window.scrollTo(0, snapshot?.scrollY || 0);
  };
}

// Muestra temporalmente el indicador de carga dentro de un bloqueo global ya
// existente (por ejemplo, mientras se edita un recuerdo). Evita incrementar
// globalLoadingCount y dejar el formulario original oculto al liberar el token.
function beginTemporaryGlobalLoading(message = "Procesando…") {
  if (globalLoadingCount <= 0) return beginGlobalLoading(message);

  const overlay = elements.globalLoadingOverlay;
  const snapshot = {
    message: elements.globalLoadingMessage?.textContent || "",
    basicHidden: elements.globalLoadingBasic?.hidden ?? false,
    contentHidden: elements.globalLoadingContent?.hidden ?? true,
    editorMode: overlay?.classList.contains("is-editor-mode") || false,
    captureMode: overlay?.classList.contains("is-capture-mode") || false,
  };
  let released = false;

  if (elements.globalLoadingMessage) elements.globalLoadingMessage.textContent = message;
  if (elements.globalLoadingBasic) elements.globalLoadingBasic.hidden = false;
  if (elements.globalLoadingContent) elements.globalLoadingContent.hidden = true;
  overlay?.classList.remove("is-editor-mode", "is-capture-mode");

  return () => {
    if (released) return;
    released = true;
    // Si la operación externa ya cerró el bloqueo mientras tanto, no volver a
    // mostrar su formulario ni alterar el estado de la página desbloqueada.
    if (globalLoadingCount <= 0 || !globalLoadingSnapshot) return;
    if (elements.globalLoadingMessage) elements.globalLoadingMessage.textContent = snapshot.message;
    if (elements.globalLoadingBasic) elements.globalLoadingBasic.hidden = snapshot.basicHidden;
    if (elements.globalLoadingContent) elements.globalLoadingContent.hidden = snapshot.contentHidden;
    overlay?.classList.toggle("is-editor-mode", snapshot.editorMode);
    overlay?.classList.toggle("is-capture-mode", snapshot.captureMode);
  };
}

function closeFolderEditorOverlay() {
  if (!folderEditorOverlayRelease) return;
  const release = folderEditorOverlayRelease;
  folderEditorOverlayRelease = null;
  release();
}

function openFolderEditorOverlay(message = "Personalizando una carpeta…") {
  closeFolderEditorOverlay();
  if (!elements.folderForm) return;
  folderEditorOverlayRelease = beginGlobalLoading(message, {
    contentElement: elements.folderForm,
    editorMode: true,
  });
  window.requestAnimationFrame(() => elements.folderTitle?.focus({ preventScroll: true }));
}

function closeMemoryEditorOverlay() {
  if (!memoryEditorOverlayRelease) return;
  const release = memoryEditorOverlayRelease;
  memoryEditorOverlayRelease = null;
  release();
}

function openMemoryEditorOverlay(message = "Editando un recuerdo…", focusElement = null) {
  closeMemoryEditorOverlay();
  if (!elements.memoryForm) return;
  memoryEditorOverlayRelease = beginGlobalLoading(message, {
    contentElement: elements.memoryForm,
    editorMode: true,
  });
  window.requestAnimationFrame(() => {
    const firstField = focusElement || (elements.existingFileDescriptionControl?.hidden
      ? elements.description
      : elements.existingFileDescription);
    firstField?.focus({ preventScroll: true });
  });
}

function hasNewMemoryDraft() {
  if (state.isEditing) return false;
  return Boolean(
    state.selectedFiles.length ||
    state.memoryDraftMissingFileCount > 0 ||
    elements.description?.value.trim() ||
    elements.memoryDate?.value ||
    elements.memoryFolder?.value
  );
}

function openNewMemoryComposerOverlay(focusElement = document.activeElement) {
  if (state.isEditing || state.isSavingMemory || state.isNewMemoryComposerOpen || !hasNewMemoryDraft()) return;
  state.isNewMemoryComposerOpen = true;
  if (elements.cancelEditButton) {
    elements.cancelEditButton.hidden = false;
    elements.cancelEditButton.textContent = "Cancelar carga";
  }
  openMemoryEditorOverlay("Preparando un nuevo recuerdo…", focusElement);
}

function maybeOpenNewMemoryComposerOverlay() {
  if (cameraWidgetOverlayRelease || audioWidgetOverlayRelease) return;
  if (!hasNewMemoryDraft()) return;
  openNewMemoryComposerOverlay();
}

function openCaptureWidgetOverlay(kind, message) {
  const isCamera = kind === "camera";
  const panel = isCamera ? elements.cameraCapturePanel : elements.audioCapturePanel;
  if (!panel) return;
  if (isCamera && cameraWidgetOverlayRelease) return;
  if (!isCamera && audioWidgetOverlayRelease) return;
  if (isCamera && audioWidgetOverlayRelease) closeAudioWidgetOverlay();
  if (!isCamera && cameraWidgetOverlayRelease) closeCameraWidgetOverlay();

  const closeButton = isCamera ? elements.closeCameraWidgetButton : elements.closeAudioWidgetButton;
  const hideElements = elements.globalLoadingContent?.contains(elements.memoryForm)
    ? [elements.memoryForm]
    : [];
  const release = beginGlobalLoading(message, {
    contentElement: panel,
    editorMode: true,
    captureMode: true,
    hideElements,
  });
  panel.classList.add("is-focused-capture-widget");
  if (closeButton) closeButton.hidden = false;
  if (isCamera) cameraWidgetOverlayRelease = release;
  else audioWidgetOverlayRelease = release;
}

function closeCameraWidgetOverlay() {
  if (elements.closeCameraWidgetButton) elements.closeCameraWidgetButton.hidden = true;
  elements.cameraCapturePanel?.classList.remove("is-focused-capture-widget");
  const release = cameraWidgetOverlayRelease;
  cameraWidgetOverlayRelease = null;
  release?.();
}

function closeAudioWidgetOverlay() {
  if (elements.closeAudioWidgetButton) elements.closeAudioWidgetButton.hidden = true;
  elements.audioCapturePanel?.classList.remove("is-focused-capture-widget");
  const release = audioWidgetOverlayRelease;
  audioWidgetOverlayRelease = null;
  release?.();
}

function setUploadInteractionLock(active) {
  if (active) {
    if (uploadLoadingRelease) return;
    elements.uploadProgressArea?.classList.add("is-active-upload");
    uploadLoadingRelease = beginGlobalLoading("Guardando recuerdo…", {
      contentElement: elements.uploadProgressArea,
    });
    return;
  }

  if (uploadLoadingRelease) {
    uploadLoadingRelease();
    uploadLoadingRelease = null;
  }
  elements.uploadProgressArea?.classList.remove("is-active-upload");
}

function preventPageScrollDuringUpload(event) {
  if (!document.body.classList.contains("is-global-loading")) return;

  // Los diálogos modales mantienen el fondo inerte por sí mismos. Permitir
  // wheel/touchmove/teclas de desplazamiento dentro del selector de collage,
  // incluso cuando se abrió desde un formulario que ya mantiene el bloqueo global.
  const eventTarget = event.target instanceof Element
    ? event.target
    : event.target?.parentElement;
  if (elements.folderCoverCollageDialog?.open &&
      eventTarget && elements.folderCoverCollageDialog.contains(eventTarget)) {
    return;
  }

  // En los formularios de edición el contenido del cuadro puede desplazarse,
  // pero nunca debe desplazarse la página que queda desenfocada detrás.
  if (elements.globalLoadingOverlay?.classList.contains("is-editor-mode") &&
      eventTarget?.closest("#global-loading-content")) {
    return;
  }

  if (event.type === "keydown") {
    const scrollKeys = new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " ", "Spacebar"]);
    if (!scrollKeys.has(event.key)) return;
  }

  event.preventDefault();
}

window.addEventListener("wheel", preventPageScrollDuringUpload, { passive: false });
window.addEventListener("touchmove", preventPageScrollDuringUpload, { passive: false });
window.addEventListener("keydown", preventPageScrollDuringUpload, true);

function updateUploadProgress(percent, status) {
  const value = Math.round(Math.max(0, Math.min(100, Number(percent) || 0)));
  if (elements.uploadProgress) elements.uploadProgress.setAttribute("aria-valuenow", String(value));
  if (elements.uploadProgressFill) elements.uploadProgressFill.style.width = `${value}%`;
  if (elements.uploadProgressPercent) elements.uploadProgressPercent.textContent = `${value}%`;
  if (status !== undefined && elements.uploadStatus) elements.uploadStatus.textContent = status;
}

/*
 * Apps Script no publica eventos de progreso de la transferencia del archivo.
 * Durante FileReader se muestra el progreso real de preparación; mientras
 * Google procesa la solicitud, el porcentaje avanza como estimación y se
 * confirma al recibir respuesta del servidor. No se presenta como porcentaje
 * exacto de bytes transmitidos.
 */
function startEstimatedUploadProgress(start, end) {
  let value = start;
  updateUploadProgress(value);
  const timer = window.setInterval(() => {
    if (value >= end) return;
    value = Math.min(end, value + 1);
    updateUploadProgress(value);
  }, 450);
  return () => window.clearInterval(timer);
}

function fileToBase64(file, onProgress = null, maxBytes = DIRECT_UPLOAD_MAX_BYTES) {

  if (file.size > maxBytes) {
    const currentSize = formatBytesForMessage(file.size);
    const maxSize = formatBytesForMessage(maxBytes);
    throw new Error(`El archivo «${file.name}»${currentSize ? ` pesa ${currentSize}` : ""} y supera el tamaño permitido para un envío directo (${maxSize}). La aplicación debe transferirlo por partes.`);
  }

  return new Promise((resolve, reject) => {

    const reader = new FileReader();

    reader.onprogress = (event) => {
      if (typeof onProgress === "function" && event.lengthComputable && event.total > 0) {
        onProgress(Math.max(0, Math.min(1, event.loaded / event.total)));
      }
    };

    reader.onerror = () => reject(new Error(`No se pudo leer el archivo «${file.name}».`));

    reader.onload = () => {

      const result = String(reader.result || "");

      const comma = result.indexOf(",");

      if (comma < 0) return reject(new Error(`No se pudo preparar el archivo «${file.name}».`));

      if (typeof onProgress === "function") onProgress(1);
      resolve(result.slice(comma + 1));

    };

    reader.readAsDataURL(file);

  });

}



async function uploadMemoryFileWithProgress(file, payload, progressStart, progressEnd, label) {
  if (!file || !(file instanceof Blob)) throw new Error("No se pudo leer el archivo seleccionado.");
  if (file.size <= 0) throw new Error(`El archivo «${file.name || "seleccionado"}» está vacío.`);
  if (file.size > MAX_FILE_BYTES) {
    throw new Error(`El archivo «${file.name}» pesa ${formatBytesForMessage(file.size)} y supera el límite de 200 MB por archivo.`);
  }

  const fileName = String(payload.fileName || file.name || "archivo");
  const mimeType = String(file.type || "application/octet-stream");
  const segmentSize = Math.max(1, progressEnd - progressStart);
  const filePayload = { name: fileName, mimeType, size: file.size };

  // Los archivos pequeños siguen usando el envío directo; los mayores de 5 MB
  // pasan al protocolo reanudable para no mandar Base64 grande en una llamada.
  if (file.size <= DIRECT_UPLOAD_MAX_BYTES) {
    const base64 = await fileToBase64(file, (fraction) => {
      updateUploadProgress(
        progressStart + fraction * segmentSize * 0.34,
        `Preparando ${label}: ${fileName}`,
      );
    }, DIRECT_UPLOAD_MAX_BYTES);

    updateUploadProgress(progressStart + segmentSize * 0.36, `Enviando ${label} a Google Drive: ${fileName}`);
    const stopEstimated = startEstimatedUploadProgress(
      progressStart + segmentSize * 0.36,
      progressStart + segmentSize * 0.88,
    );
    try {
      const saved = await callDriveBridge("save-memory", {
        ...payload,
        file: { ...filePayload, base64 },
      });
      updateUploadProgress(progressEnd, `${label} guardado en Google Drive.`);
      return saved;
    } finally {
      stopEstimated();
    }
  }

  const totalChunks = Math.ceil(file.size / RESUMABLE_CHUNK_BYTES);
  updateUploadProgress(progressStart, `Preparando la transferencia de ${label}: ${fileName}`);
  let session = await callDriveBridge("begin-memory-upload", {
    id: payload.id,
    idempotencyKey: payload.idempotencyKey,
    folderId: payload.folderId || "",
    fileName,
    mimeType,
    size: file.size,
    isEdit: payload.isEdit === true,
  });
  if (session.alreadySaved && session.memory) {
    updateUploadProgress(progressEnd, `${label} ya estaba guardado. Recuperamos su confirmación.`);
    return session.memory;
  }
  if (!session.uploadId) throw new Error("Google Drive no devolvió una sesión válida para transferir el archivo.");

  let offset = Number(session.nextByte || 0);
  let retryCount = 0;
  while (offset < file.size) {
    const chunkEndExclusive = Math.min(file.size, offset + RESUMABLE_CHUNK_BYTES);
    const chunk = file.slice(offset, chunkEndExclusive);
    const chunkBase64 = await fileToBase64(chunk, (fraction) => {
      const preparedBytes = offset + fraction * chunk.size;
      const preparedFraction = Math.max(0, Math.min(0.06, (preparedBytes - offset) / file.size * 0.06));
      const acknowledgedFraction = offset / file.size;
      updateUploadProgress(
        progressStart + segmentSize * Math.min(0.98, acknowledgedFraction + preparedFraction),
        `Preparando fragmento ${Math.floor(offset / RESUMABLE_CHUNK_BYTES) + 1} de ${totalChunks}: ${fileName}`,
      );
    }, RESUMABLE_CHUNK_BYTES);

    updateUploadProgress(
      progressStart + segmentSize * (offset / file.size),
      `Enviando fragmento ${Math.floor(offset / RESUMABLE_CHUNK_BYTES) + 1} de ${totalChunks}: ${fileName}`,
    );

    let result;
    try {
      result = await callDriveBridge("upload-memory-chunk", {
        uploadId: session.uploadId,
        start: offset,
        end: chunkEndExclusive - 1,
        totalBytes: file.size,
        base64: chunkBase64,
      });
    } catch (uploadError) {
      // Si la confirmación se perdió, consultamos a Drive antes de repetir el
      // fragmento. Nunca suponemos que la parte anterior no llegó.
      const status = await callDriveBridge("get-memory-upload-status", {
        uploadId: session.uploadId,
        totalBytes: file.size,
      });
      if (status.complete) {
        offset = file.size;
        result = status;
      } else {
        const confirmedOffset = Number(status.nextByte || 0);
        if (confirmedOffset === offset) {
          retryCount += 1;
          if (retryCount > 3) throw uploadError;
          continue;
        }
        offset = confirmedOffset;
        retryCount = 0;
        updateUploadProgress(
          progressStart + segmentSize * (offset / file.size),
          `Retomando la transferencia de ${fileName} desde el último fragmento confirmado...`,
        );
        continue;
      }
    }

    if (result?.complete) {
      offset = file.size;
      break;
    }
    const nextOffset = Number(result?.nextByte);
    if (!Number.isFinite(nextOffset) || nextOffset <= offset) {
      const status = await callDriveBridge("get-memory-upload-status", { uploadId: session.uploadId, totalBytes: file.size });
      if (status.complete) {
        offset = file.size;
        break;
      }
      const confirmedOffset = Number(status.nextByte || 0);
      if (confirmedOffset <= offset) {
        retryCount += 1;
        if (retryCount > 3) throw new Error(`Google Drive no confirmó el avance de ${fileName}. Revisá tu conexión y reintentá el archivo.`);
      } else {
        offset = confirmedOffset;
        retryCount = 0;
      }
      continue;
    }
    offset = Math.min(file.size, nextOffset);
    retryCount = 0;
    updateUploadProgress(
      progressStart + segmentSize * (offset / file.size),
      `Transferidos ${formatBytes(offset)} de ${formatBytes(file.size)}: ${fileName}`,
    );
  }

  updateUploadProgress(progressStart + segmentSize * 0.96, `Finalizando y registrando ${label}: ${fileName}`);
  const committed = await callDriveBridge("commit-memory-upload", {
    uploadId: session.uploadId,
    id: payload.id,
    idempotencyKey: payload.idempotencyKey,
    folderId: payload.folderId || "",
    description: payload.description || "",
    generalDescription: payload.generalDescription === undefined ? "" : payload.generalDescription,
    memoryDate: payload.memoryDate || "",
    isEdit: payload.isEdit === true,
    isFavorite: payload.isFavorite,
  });
  updateUploadProgress(progressEnd, `${label} guardado en Google Drive.`);
  return committed;
}

function isCropablePhoto(file) {
  if (!file || getSelectedPreviewKind(file) !== "image") return false;
  const name = String(file.name || "").toLowerCase();
  const type = String(file.type || "").toLowerCase();
  return !name.endsWith(".gif") && type !== "image/gif";
}

let activePhotoCrop = null;
let photoCropDrag = null;
let photoCropResizeObserver = null;
let videoViewerRequestNumber = 0;
const driveMediaDownloadPromises = new Map();

function getCropStagePoint(event) {
  const rect = elements.photoCropStage.getBoundingClientRect();
  return { x: event.clientX - rect.left, y: event.clientY - rect.top };
}

function renderPhotoCropSelection() {
  if (!activePhotoCrop || !elements.photoCropSelection) return;
  const crop = activePhotoCrop.crop;
  Object.assign(elements.photoCropSelection.style, {
    left: `${crop.x}px`,
    top: `${crop.y}px`,
    width: `${crop.width}px`,
    height: `${crop.height}px`,
  });
}

function layoutPhotoCropImage(resetCrop = false) {
  if (!activePhotoCrop || !elements.photoCropStage || !elements.photoCropImage?.naturalWidth) return;
  const stage = elements.photoCropStage;
  const stageWidth = stage.clientWidth;
  const stageHeight = stage.clientHeight;
  if (!stageWidth || !stageHeight) return;
  const oldBounds = activePhotoCrop.imageBounds;
  const oldCrop = activePhotoCrop.crop;
  const scale = Math.min(stageWidth / elements.photoCropImage.naturalWidth, stageHeight / elements.photoCropImage.naturalHeight);
  const width = elements.photoCropImage.naturalWidth * scale;
  const height = elements.photoCropImage.naturalHeight * scale;
  const left = (stageWidth - width) / 2;
  const top = (stageHeight - height) / 2;
  Object.assign(elements.photoCropImage.style, {
    width: `${width}px`, height: `${height}px`, left: `${left}px`, top: `${top}px`,
  });
  activePhotoCrop.imageBounds = { left, top, width, height };
  if (resetCrop || !oldCrop || !oldBounds) {
    activePhotoCrop.crop = {
      x: left + width * 0.08,
      y: top + height * 0.08,
      width: width * 0.84,
      height: height * 0.84,
    };
  } else {
    const normalized = {
      x: (oldCrop.x - oldBounds.left) / oldBounds.width,
      y: (oldCrop.y - oldBounds.top) / oldBounds.height,
      width: oldCrop.width / oldBounds.width,
      height: oldCrop.height / oldBounds.height,
    };
    activePhotoCrop.crop = {
      x: left + normalized.x * width,
      y: top + normalized.y * height,
      width: normalized.width * width,
      height: normalized.height * height,
    };
  }
  renderPhotoCropSelection();
}

function beginPhotoCrop(sourceBlob, sourceName, target = {}) {
  return new Promise((resolve, reject) => {
    const sourceUrl = URL.createObjectURL(sourceBlob);
    activePhotoCrop = {
      sourceBlob,
      sourceName,
      sourceUrl,
      target,
      imageBounds: null,
      crop: null,
      resolve,
      reject,
    };
    elements.photoCropImage.onload = () => {
      if (!activePhotoCrop) return;
      if (!elements.photoCropDialog.open) elements.photoCropDialog.showModal();
      requestAnimationFrame(() => {
        if (!activePhotoCrop) return;
        layoutPhotoCropImage(true);
        if (photoCropResizeObserver) photoCropResizeObserver.disconnect();
        photoCropResizeObserver = new ResizeObserver(() => layoutPhotoCropImage(false));
        photoCropResizeObserver.observe(elements.photoCropStage);
      });
    };
    elements.photoCropImage.onerror = () => {
      URL.revokeObjectURL(sourceUrl);
      activePhotoCrop = null;
      reject(new Error("El navegador no pudo abrir esta fotografía para recortarla. Probá con una copia JPG, PNG o WebP."));
    };
    elements.photoCropImage.src = sourceUrl;
  });
}

function closePhotoCropDialog(result = null, error = null) {
  if (!activePhotoCrop) return;
  const session = activePhotoCrop;
  activePhotoCrop = null;
  photoCropDrag = null;
  photoCropResizeObserver?.disconnect();
  photoCropResizeObserver = null;
  elements.photoCropImage.onload = null;
  elements.photoCropImage.onerror = null;
  elements.photoCropImage.removeAttribute("src");
  if (elements.photoCropDialog.open) elements.photoCropDialog.close();
  URL.revokeObjectURL(session.sourceUrl);
  if (error) session.reject(error);
  else session.resolve(result);
}

function clampPhotoCrop() {
  if (!activePhotoCrop?.imageBounds) return;
  const b = activePhotoCrop.imageBounds;
  const c = activePhotoCrop.crop;
  const minSize = Math.min(36, b.width * 0.12, b.height * 0.12);
  c.width = Math.max(minSize, Math.min(c.width, b.width));
  c.height = Math.max(minSize, Math.min(c.height, b.height));
  c.x = Math.max(b.left, Math.min(c.x, b.left + b.width - c.width));
  c.y = Math.max(b.top, Math.min(c.y, b.top + b.height - c.height));
}

function onPhotoCropPointerDown(event) {
  if (!activePhotoCrop || !(event.target instanceof HTMLElement)) return;
  const selection = elements.photoCropSelection;
  if (!selection.contains(event.target)) return;
  event.preventDefault();
  const point = getCropStagePoint(event);
  const handle = event.target.closest("[data-crop-handle]")?.dataset.cropHandle || "move";
  photoCropDrag = {
    pointerId: event.pointerId,
    handle,
    startX: point.x,
    startY: point.y,
    initial: { ...activePhotoCrop.crop },
  };
  selection.setPointerCapture?.(event.pointerId);
  selection.classList.add("is-dragging");
}

function onPhotoCropPointerMove(event) {
  if (!photoCropDrag || !activePhotoCrop || event.pointerId !== photoCropDrag.pointerId) return;
  event.preventDefault();
  const point = getCropStagePoint(event);
  const dx = point.x - photoCropDrag.startX;
  const dy = point.y - photoCropDrag.startY;
  const initial = photoCropDrag.initial;
  const crop = activePhotoCrop.crop;
  const handle = photoCropDrag.handle;
  if (handle === "move") {
    crop.x = initial.x + dx;
    crop.y = initial.y + dy;
  } else {
    if (handle.includes("w")) { crop.x = initial.x + dx; crop.width = initial.width - dx; }
    if (handle.includes("e")) { crop.width = initial.width + dx; }
    if (handle.includes("n")) { crop.y = initial.y + dy; crop.height = initial.height - dy; }
    if (handle.includes("s")) { crop.height = initial.height + dy; }
  }
  clampPhotoCrop();
  renderPhotoCropSelection();
}

function onPhotoCropPointerUp(event) {
  if (!photoCropDrag || event.pointerId !== photoCropDrag.pointerId) return;
  photoCropDrag = null;
  elements.photoCropSelection.classList.remove("is-dragging");
}

function resetPhotoCrop() {
  layoutPhotoCropImage(true);
}

async function applyPhotoCrop() {
  if (!activePhotoCrop || !activePhotoCrop.imageBounds) return;
  const session = activePhotoCrop;
  const bounds = session.imageBounds;
  const crop = session.crop;
  const image = elements.photoCropImage;
  const sx = Math.max(0, (crop.x - bounds.left) / bounds.width * image.naturalWidth);
  const sy = Math.max(0, (crop.y - bounds.top) / bounds.height * image.naturalHeight);
  const sw = Math.min(image.naturalWidth - sx, crop.width / bounds.width * image.naturalWidth);
  const sh = Math.min(image.naturalHeight - sy, crop.height / bounds.height * image.naturalHeight);
  if (sw < 2 || sh < 2) {
    setMessage(elements.formMessage, "El área seleccionada es demasiado pequeña. Ampliá el marco e intentá nuevamente.", "error");
    return;
  }
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(sw));
  canvas.height = Math.max(1, Math.round(sh));
  const type = String(session.sourceBlob.type || "image/jpeg").toLowerCase();
  const outputType = ["image/jpeg", "image/png", "image/webp"].includes(type) ? type : "image/jpeg";
  const context = canvas.getContext("2d", { alpha: outputType !== "image/jpeg" });
  if (!context) {
    closePhotoCropDialog(null, new Error("El navegador no pudo preparar el recorte. Probá con otra fotografía."));
    return;
  }
  if (outputType === "image/jpeg") {
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
  }
  context.drawImage(image, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
  elements.photoCropApply.disabled = true;
  elements.photoCropApply.textContent = "Preparando…";
  try {
    const blob = await canvasToBlob(canvas, outputType, 0.94);
    const outputName = session.sourceName.replace(/\.[^.]+$/, "") + (outputType === "image/png" ? ".png" : outputType === "image/webp" ? ".webp" : ".jpg");
    const file = new File([blob], outputName, { type: outputType, lastModified: Date.now() });
    closePhotoCropDialog({ file, target: session.target });
  } catch (error) {
    closePhotoCropDialog(null, error);
  } finally {
    elements.photoCropApply.disabled = false;
    elements.photoCropApply.textContent = "Aplicar recorte";
  }
}

function applyCroppedFileToSelection(entry, croppedFile) {
  if (!entry || !croppedFile) return;
  releaseSelectedFilePreview(entry);
  entry.file = croppedFile;
  entry.fileName = croppedFile.name;
  entry.previewUrl = URL.createObjectURL(croppedFile);
  entry.uploadMemoryId = createId();
  entry.uploadIdempotencyKey = createId();
  entry.uploadStatus = "pending";
  entry.uploadError = "";
  entry.uploadWarning = "";
  entry.uploadMetadata = null;
  entry.exifDatePromise = isJpegImage(croppedFile) ? readJpegExifDate(croppedFile) : Promise.resolve("");
  updateSelectedFiles();
  void updateMemoryDateSuggestion();
}

async function cropSelectedPhoto(entryId) {
  const entry = state.selectedFiles.find((item) => item.id === entryId);
  if (!entry || !isCropablePhoto(entry.file) || ["uploading", "optimizing", "uploaded"].includes(entry.uploadStatus)) return;
  try {
    const result = await beginPhotoCrop(entry.file, selectedFileName(entry), { type: "selected", entryId });
    if (result?.file) applyCroppedFileToSelection(entry, result.file);
  } catch (error) {
    setMessage(elements.formMessage, getFriendlyErrorMessage(error, { action: "crop-image", fileName: entry.fileName }), "error");
  }
}

async function cropExistingPhoto() {
  const memory = state.editingMemory;
  if (!memory?.driveFileId || memory.mediaType !== "image") return;
  let stopLoading = null;
  try {
    stopLoading = beginTemporaryGlobalLoading("Buscando la fotografía original para recortar…");
    const blob = await getOriginalBlobForMemory(memory, (ratio, downloaded, total, chunkIndex, totalChunks, source) => {
      if (!elements.globalLoadingMessage) return;
      if (source === "cache") {
        elements.globalLoadingMessage.textContent = "Fotografía recuperada. Preparando el recorte…";
        return;
      }
      const percent = Math.max(0, Math.min(100, Math.round(ratio * 100)));
      const amount = `${formatBytes(downloaded)} de ${formatBytes(total)}`;
      elements.globalLoadingMessage.textContent = totalChunks > 1
        ? `Recuperando la fotografía original… ${percent}% (${amount})`
        : `Preparando la fotografía original… ${percent}%`;
    });
    if (!blob || blob.size <= 0) {
      throw new Error("No se pudo recuperar el contenido de la fotografía. Volvé a intentarlo.");
    }
    const mimeType = String(blob.type || memory.fileType || "").toLowerCase();
    if (!mimeType.startsWith("image/") || mimeType === "image/gif") {
      throw new Error("Esta imagen no se puede recortar desde el navegador. Probá con una fotografía JPG, PNG o WebP.");
    }
    const name = memory.fileName || "fotografia.jpg";
    stopLoading?.();
    stopLoading = null;
    const cropped = await beginPhotoCrop(blob, name, { type: "existing", memoryId: memory.id });
    if (cropped?.file) {
      const entry = {
        id: createId(),
        file: cropped.file,
        fileName: cropped.file.name,
        description: "",
        previewUrl: URL.createObjectURL(cropped.file),
        uploadMemoryId: memory.id,
        uploadIdempotencyKey: createId(),
        uploadStatus: "pending",
        uploadError: "",
        uploadWarning: "",
        uploadMetadata: null,
        replacesMemoryId: memory.id,
        exifDatePromise: isJpegImage(cropped.file) ? readJpegExifDate(cropped.file) : Promise.resolve(""),
      };
      releaseAllSelectedFilePreviews();
      state.selectedFiles = [entry];
      updateSelectedFiles();
      setMessage(elements.formMessage, "Recorte preparado. Al guardar los cambios, la fotografía se reemplazará por esta versión recortada.", "success");
    }
  } catch (error) {
    setMessage(elements.formMessage, getFriendlyErrorMessage(error, { action: "crop-image", fileName: memory.fileName }), "error");
  } finally {
    stopLoading?.();
  }
}

function initializePhotoCropperEvents() {
  elements.photoCropStage?.addEventListener("pointerdown", onPhotoCropPointerDown);
  elements.photoCropStage?.addEventListener("pointermove", onPhotoCropPointerMove);
  elements.photoCropStage?.addEventListener("pointerup", onPhotoCropPointerUp);
  elements.photoCropStage?.addEventListener("pointercancel", onPhotoCropPointerUp);
  elements.photoCropCancel?.addEventListener("click", () => closePhotoCropDialog(null));
  elements.photoCropClose?.addEventListener("click", () => closePhotoCropDialog(null));
  elements.photoCropReset?.addEventListener("click", resetPhotoCrop);
  elements.photoCropApply?.addEventListener("click", () => { void applyPhotoCrop(); });
  elements.photoCropDialog?.addEventListener("cancel", (event) => { event.preventDefault(); closePhotoCropDialog(null); });
  elements.photoCropDialog?.addEventListener("click", (event) => {
    if (event.target === elements.photoCropDialog) closePhotoCropDialog(null);
  });
  elements.existingPhotoCropButton?.addEventListener("click", () => { void cropExistingPhoto(); });
  elements.existingPhotoCropResultButton?.addEventListener("click", () => {
    const entry = state.selectedFiles.find((item) => item.replacesMemoryId === state.editingMemory?.id);
    if (entry) void cropSelectedPhoto(entry.id);
  });
}

initializePhotoCropperEvents();

function canvasToBlob(canvas, mimeType, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob && blob.size > 0) resolve(blob);
      else reject(new Error("El navegador no pudo generar la versión optimizada."));
    }, mimeType, quality);
  });
}

async function blobContainsMarker(blob, marker) {
  const bytes = new Uint8Array(await blob.slice(0, 512 * 1024).arrayBuffer());
  const needle = Array.from(marker, (character) => character.charCodeAt(0));
  for (let i = 0; i <= bytes.length - needle.length; i += 1) {
    let matches = true;
    for (let j = 0; j < needle.length; j += 1) {
      if (bytes[i + j] !== needle[j]) {
        matches = false;
        break;
      }
    }
    if (matches) return true;
  }
  return false;
}

async function createOptimizedImageBlob(fileOrBlob, originalName = "fotografia") {
  const name = String(fileOrBlob?.name || originalName || "fotografia");
  const type = String(fileOrBlob?.type || "").toLowerCase();
  if (!fileOrBlob || getSelectedPreviewKind({ name, type }) !== "image") return null;
  // No convertir formatos animados porque una conversión a canvas descartaría
  // sus fotogramas. El original queda intacto y sigue siendo el que se muestra.
  if (/\.gif$/i.test(name) || type === "image/gif" || type === "image/svg+xml") return null;
  if (type === "image/png" && await blobContainsMarker(fileOrBlob, "acTL")) return null;
  if (type === "image/webp" && await blobContainsMarker(fileOrBlob, "ANIM")) return null;

  let source = null;
  let fallbackObjectUrl = "";
  let bitmap = null;

  try {
    if (typeof createImageBitmap === "function") {
      bitmap = await createImageBitmap(fileOrBlob);
      source = bitmap;
    } else {
      fallbackObjectUrl = URL.createObjectURL(fileOrBlob);
      const image = new Image();
      image.src = fallbackObjectUrl;
      if (typeof image.decode === "function") await image.decode();
      else {
        await new Promise((resolve, reject) => {
          image.onload = resolve;
          image.onerror = () => reject(new Error("El navegador no pudo decodificar la fotografía."));
        });
      }
      source = image;
    }

    const sourceWidth = Number(source.width || source.naturalWidth || 0);
    const sourceHeight = Number(source.height || source.naturalHeight || 0);
    if (!sourceWidth || !sourceHeight) return null;

    const scale = Math.min(1, MAX_OPTIMIZED_IMAGE_DIMENSION / Math.max(sourceWidth, sourceHeight));
    const width = Math.max(1, Math.round(sourceWidth * scale));
    const height = Math.max(1, Math.round(sourceHeight * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return null;
    context.drawImage(source, 0, 0, width, height);

    let optimizedBlob = await canvasToBlob(canvas, "image/webp", 0.86);
    if (optimizedBlob.size > MAX_OPTIMIZED_IMAGE_BYTES) {
      optimizedBlob = await canvasToBlob(canvas, "image/webp", 0.74);
    }
    if (optimizedBlob.size > MAX_OPTIMIZED_IMAGE_BYTES || optimizedBlob.size >= fileOrBlob.size * 0.98) return null;

    const extension = optimizedBlob.type === "image/webp" ? ".webp" : (optimizedBlob.type === "image/png" ? ".png" : ".jpg");
    const originalParts = splitFileName(name);
    const optimizedName = `${originalParts.base || "fotografia"}_optimizada${extension}`.slice(0, 180);
    return { blob: optimizedBlob, fileName: optimizedName, mimeType: optimizedBlob.type || "image/webp" };
  } catch (error) {
    // Una imagen que el navegador no puede decodificar sigue subiéndose en su
    // formato original; la optimización nunca debe impedir guardar el recuerdo.
    console.warn(`No se pudo optimizar la fotografía «${name}»:`, error);
    return null;
  } finally {
    bitmap?.close?.();
    if (fallbackObjectUrl) URL.revokeObjectURL(fallbackObjectUrl);
  }
}

async function uploadOptimizedImage(memoryId, optimized, sourceDriveFileId = "") {
  if (!memoryId || !optimized?.blob) return null;
  const currentMemory = state.memories.find((item) => item.id === memoryId);
  const expectedSourceId = sourceDriveFileId || currentMemory?.driveFileId || "";
  if (!expectedSourceId) throw new Error("No se pudo identificar la fotografía original para asociar su versión optimizada.");

  const optimizedFile = new File([optimized.blob], optimized.fileName, { type: optimized.mimeType });
  const base64 = await fileToBase64(optimizedFile, null, MAX_OPTIMIZED_IMAGE_BYTES);
  const saved = await callDriveBridge("save-optimized-media", {
    id: memoryId,
    sourceDriveFileId: expectedSourceId,
    file: {
      name: optimized.fileName,
      mimeType: optimized.mimeType,
      base64,
      size: optimizedFile.size,
    },
  });

  const memory = state.memories.find((item) => item.id === memoryId);
  if (memory) {
    Object.assign(memory, saved);
    if (saved.alreadyExists) {
      // Otra pestaña o dispositivo pudo terminar primero. No asociamos el
      // blob recién generado con un ID de Drive que corresponde a otro blob.
      memory.optimizedUrl = "";
    } else {
      memory.optimizedUrl = await cacheImageBlobAndGetUrl(
        getOptimizedCacheKey(memory, saved.optimizedDriveFileId),
        optimized.blob,
      );
    }
  }
  return saved;
}

async function ensureOptimizedCopyForLegacyMemory(memory, originalBlob) {
  if (!memory?.id || memory.optimizedDriveFileId || optimizingMemoryIds.has(memory.id)) return;
  optimizingMemoryIds.add(memory.id);
  try {
    const optimized = await createOptimizedImageBlob(originalBlob, memory.fileName || "fotografia");
    if (!optimized) {
      // Para originales pequeños o formatos que no se pueden recomprimir, se
      // conserva una copia local del original sin crear otro archivo en Drive.
      if (originalBlob.size <= MAX_OPTIMIZED_IMAGE_BYTES) {
        const current = state.memories.find((item) => item.id === memory.id);
        if (current) {
          current.originalUrl = await cacheImageBlobAndGetUrl(`original:${current.driveFileId}`, originalBlob);
        }
      }
      return;
    }
    const saved = await uploadOptimizedImage(memory.id, optimized, memory.driveFileId);
    const current = state.memories.find((item) => item.id === memory.id);
    if (current && saved?.optimizedDriveFileId) {
      current.optimizedDriveFileId = saved.optimizedDriveFileId;
      current.optimizedFileName = saved.optimizedFileName || "";
      current.optimizedFileType = saved.optimizedFileType || optimized.mimeType;
    }
  } catch (error) {
    console.warn(`No se pudo guardar la versión optimizada del recuerdo ${memory.id}:`, error);
  } finally {
    optimizingMemoryIds.delete(memory.id);
  }
}



async function refreshDataFromDrive() {

  state.backendReady = false;

  elements.memoriesLoading.hidden = false;

  elements.memoriesEmpty.hidden = true;

  elements.memoriesError.hidden = true;

  elements.memoriesCount.textContent = "Acomodando nuestros recuerdos… ♥";

  const stopLoading = beginGlobalLoading("Reconstruyendo recuerdos magicos ♥");

  try {

    const data = await callDriveBridge("load");

    state.folders = Array.isArray(data.folders) ? data.folders : [];

    state.memories = (Array.isArray(data.memories) ? data.memories : []).map((memory) => ({

      ...memory,

      file: null,

      fileUrl: "",

    }));

    state.backendReady = true;

    state.backendUserUid = auth.currentUser?.uid || null;

    refreshFolderOptions();
    refreshFolderCoverOptions();

    elements.memoriesLoading.hidden = true;

    elements.memoriesError.hidden = true;

    renderFolders();

    renderMemories();

    handlePendingSharedNavigation();
    void checkForSavedMemoryDraft();

    setMessage(elements.loginMessage, `Conectado con Google Drive. ${state.memories.length} recuerdo(s) cargado(s).`, "success");

  } catch (error) {

    console.error("No se pudo cargar la información desde Google Drive:", error);

    state.backendReady = false;

    elements.memoriesLoading.hidden = true;

    elements.memoriesEmpty.hidden = true;

    elements.memoriesError.hidden = false;

    elements.memoriesErrorText.textContent = `No se pudieron cargar los recuerdos desde Drive. ${getFriendlyErrorMessage(error, { action: "load" })}`;

    elements.memoriesCount.textContent = "No se pudo conectar con Google Drive";

    setMessage(elements.loginMessage, "Iniciaste sesión, pero la conexión con Google Drive falló. Revisá el mensaje en «Ver recuerdos».", "error");

    throw error;

  } finally {

    stopLoading();

  }

}



// No se debe confiar solo en el control visual de acceso: Apps Script valida

// nuevamente el token Firebase y el correo autorizado en cada operación.



// ---------- Utilidades generales ----------



function createId() {

  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();

  return `memory-${Date.now()}-${state.nextId++}`;

}



function formatBytesForMessage(bytes) {
  const value = Number(bytes);
  if (!Number.isFinite(value) || value <= 0) return "";
  if (value >= 1024 * 1024) return `${(value / (1024 * 1024)).toFixed(1).replace(".", ",")} MB`;
  return `${Math.max(1, Math.round(value / 1024))} KB`;
}

function getFriendlyErrorMessage(error, context = {}) {
  const raw = String(error?.message ?? error ?? "").replace(/^Exception:\s*/i, "").trim();
  const lower = raw.toLocaleLowerCase("es-AR");
  const action = String(context.action || error?.action || "");
  const fileName = String(context.fileName || "").trim();
  const fileSize = Number(context.fileSize || 0);
  const fileLabel = fileName ? `«${fileName}»` : "El archivo";
  const sizeLabel = formatBytesForMessage(fileSize);
  const statusMatch = raw.match(/(?:http\s*|status(?:\s+code)?\s*[:=]?\s*)(400|401|403|404|408|413|429|500|502|503|504)\b/i);
  const status = statusMatch ? Number(statusMatch[1]) : 0;

  if (!raw) {
    return "No pudimos completar la operación. Revisá tu conexión e intentá nuevamente.";
  }

  if (/runner\.api[A-Za-z0-9_]* is not a function|operación desconocida|unknown action|no matching function/i.test(raw)) {
    return "La versión publicada de Google Apps Script no reconoce esta operación. Comprobá que Code.gs y Bridge.html estén actualizados en el mismo proyecto y que hayas publicado una nueva versión de la implementación. La URL del proyecto no debería cambiar.";
  }

  // Un TypeError interno del servidor no implica necesariamente que el
  // despliegue esté desactualizado. Este mensaje evita dar una instrucción
  // incorrecta cuando falla el manejo de un objeto devuelto por Drive.
  if (/getContentType is not a function|TypeError/i.test(raw)) {
    return "No pudimos preparar la versión optimizada de esta fotografía por un error interno. El archivo original se conserva sin cambios; podés seguir usando el recuerdo y volver a intentar más tarde.";
  }

  if (/storagequotaexceeded|insufficient storage|not enough space|sin espacio suficiente|almacenamiento.*lleno|cuota de almacenamiento/i.test(lower)) {
    return "Google Drive no tiene espacio suficiente para guardar este archivo. Liberá espacio en la cuenta que almacena los recuerdos y después volvé a intentar.";
  }

  if (/authorization is required|permission denied|acceso denegado|no tiene permiso para acceder|insufficient permissions/i.test(lower) || status === 403) {
    return "Google rechazó el acceso al recurso. Revisá que Apps Script conserve los permisos necesarios y que la carpeta principal de Drive siga disponible para la cuenta que ejecuta el proyecto.";
  }

  // Validaciones habituales del servidor, expresadas con una acción concreta.
  if (/ya existe una carpeta con ese nombre/i.test(raw)) {
    return "Ya hay una carpeta con ese nombre. Elegí otro nombre para poder guardarla.";
  }
  if (/la carpeta necesita un nombre|nombre de la carpeta no puede quedar vacío/i.test(lower)) {
    return "Falta el nombre de la carpeta. Escribí un nombre y volvé a guardar.";
  }
  if (/nombre de la carpeta supera los 100 caracteres/i.test(lower)) {
    return "El nombre de la carpeta admite hasta 100 caracteres. Acortalo y volvé a guardar.";
  }
  if (/descripción.*supera los 2000 caracteres/i.test(lower)) {
    return "La descripción es demasiado larga. Acortala a un máximo de 2000 caracteres y volvé a guardar.";
  }
  if (/la carpeta seleccionada ya no existe|la carpeta seleccionada no existe|la carpeta ya no existe/i.test(lower)) {
    return "La carpeta elegida ya no está disponible. Actualizá la lista y seleccioná otra carpeta.";
  }
  if (/las carpetas cambiaron en otro dispositivo|la lista ya no coincide con las carpetas actuales/i.test(lower)) {
    return "La lista de carpetas cambió desde otro dispositivo. Cancelá esta operación, actualizá la página y volvé a ordenar.";
  }
  if (/la portada debe ser una fotografía guardada o una fotografía del dispositivo/i.test(lower)) {
    return "Elegí una sola forma de portada: una fotografía de la galería o una imagen de tu dispositivo, no ambas.";
  }
  if (/la fotografía elegida como portada ya no está disponible/i.test(lower)) {
    return "La fotografía elegida ya no está disponible en la biblioteca. Volvé a seleccionar otra imagen para la portada.";
  }
  if (/la portada personalizada no pertenece|la fotografía de portada no pertenece/i.test(lower)) {
    return "No pudimos validar la portada guardada para esta carpeta. Volvé a elegir la fotografía desde la galería o desde tu dispositivo.";
  }
  if (/la fotografía no está asociada a un recuerdo autorizado|el archivo no está asociado a un recuerdo autorizado/i.test(lower)) {
    return "Este archivo ya no está asociado a un recuerdo disponible. Actualizá la galería y volvé a intentarlo.";
  }
  if (/el archivo no pertenece a la carpeta de almacenamiento/i.test(lower)) {
    return "El archivo no coincide con el almacenamiento de Nuestros recuerdos. Actualizá la galería y volvé a intentarlo; el archivo original no se modifica.";
  }
  if (/el archivo solicitado no es una imagen/i.test(lower)) {
    return "Para una portada tenés que elegir una fotografía. Seleccioná una imagen JPEG, PNG o WebP.";
  }
  if (/límite actual de visualización de 50 mb/i.test(lower)) {
    return "Este archivo supera el tamaño máximo que la aplicación puede mostrar (50 MB). Para visualizarlo, volvé a subir una versión más liviana; el archivo actual no se modifica.";
  }
  if (/portada.*(jpeg, png o webp|formato de imagen válido)|imagen de portada.*formato/i.test(lower)) {
    return "El formato de la portada no es compatible. Elegí una imagen JPEG, PNG o WebP.";
  }
  if (/portada.*5 mb|imagen de portada.*5 mb/i.test(lower)) {
    return "La portada debe pesar menos de 5 MB. Elegí una imagen más liviana o reducí su tamaño.";
  }
  if (/portada.*20 mb|foto de portada supera los 20 mb/i.test(lower)) {
    return "La fotografía seleccionada pesa más de 20 MB. Elegí una imagen más liviana; la aplicación la optimiza antes de guardarla.";
  }
  if (/la versión optimizada supera el límite de 10 mb/i.test(lower)) {
    return "La copia optimizada de esta fotografía quedó demasiado pesada. El original se conserva; podés seguir usando el recuerdo normalmente.";
  }

  if (/FIREBASE_API_KEY|falta configurar.*firebase/i.test(raw)) {
    return "La conexión con el servicio de acceso no está configurada correctamente. Es un problema de configuración del backend; revisá las propiedades del proyecto de Apps Script.";
  }

  if (/no está autorizada|no autorizado/i.test(lower)) {
    return "Esta cuenta no está habilitada para Nuestros recuerdos. Ingresá con una de las cuentas de Google autorizadas.";
  }

  if (/correo electrónico no está verificado|email.*not verified|correo.*sin verificar/i.test(lower)) {
    return "La cuenta de Google todavía no tiene el correo verificado. Verificá el correo y volvé a iniciar sesión.";
  }

  if (/firebase rechazó el token|token.*(inválido|rechaz|expir)|sesión.*(expir|venc)|unauthorized|auth\/id-token-expired|auth\/user-token-expired/i.test(lower) || status === 401) {
    return "La sesión ya no se pudo validar. Cerrá sesión, volvé a ingresar con tu cuenta autorizada e intentá nuevamente.";
  }

  if (/supera el límite de 200 mb|supera.*200 mb|archivo.*demasiado grande|file too large|payload too large|request entity too large/i.test(lower) || status === 413) {
    return `${fileLabel} ${sizeLabel ? `(${sizeLabel}) ` : ""}supera el límite de 200 MB por archivo. Elegí una versión más liviana o comprimila e intentá nuevamente.`;
  }

  if (/sesión de carga.*(venció|vencio)|resumable.*(expired|expired)|upload session.*expired/i.test(lower) || [404, 410].includes(status)) {
    return `La sesión de transferencia de ${fileLabel} venció o dejó de estar disponible. No se confirmó el archivo completo; usá «Reintentar este archivo» para iniciar una sesión nueva.`;
  }

  if (["begin-memory-upload", "upload-memory-chunk", "get-memory-upload-status", "commit-memory-upload"].includes(action) && status === 400) {
    return `Google Drive no aceptó una parte de la transferencia de ${fileLabel}. El archivo no se marcará como guardado hasta que se confirme completo. Comprobá la conexión y reintentá ese archivo.`;
  }

  // En subidas grandes, HTTP 400 puede indicar que Apps Script rechazó la
  // solicitud completa durante el transporte. Se presenta como posibilidad,
  // no como diagnóstico seguro, porque HTTP 400 también puede tener otras causas.
  if (action === "save-memory" && status === 400 && fileSize >= 20 * 1024 * 1024) {
    return `Google rechazó una parte de la transferencia de ${fileLabel}${sizeLabel ? ` (${sizeLabel})` : ""}. La aplicación envía los archivos grandes por fragmentos, pero Drive no confirmó esta parte. No se marcará como guardado; usá «Reintentar este archivo» para consultar el avance y continuar sin duplicarlo.`;
  }

  if (["save-folder", "update-folder"].includes(action) && status === 400 && fileSize >= 4 * 1024 * 1024) {
    return `Google rechazó la transferencia de la portada ${fileLabel}${sizeLabel ? ` (${sizeLabel})` : ""}. Puede que la imagen sea demasiado pesada para esta solicitud. Elegí una portada más liviana o reducí su tamaño y volvé a guardar la carpeta.`;
  }

  if (/quota|too many times|service invoked too many|rate limit|límite de uso|cuota|auth\/too-many-requests/i.test(lower) || status === 429) {
    return "Google limitó temporalmente esta operación. Esperá unos minutos y volvé a intentarlo. No vuelvas a cargar los archivos que ya figuran como guardados.";
  }

  if (/timed out|timeout|tardó demasiado|tiempo de espera/i.test(lower) || status === 408 || status === 504) {
    if (action === "save-memory") {
      return `No recibimos confirmación a tiempo para ${fileLabel}. Es posible que Drive siga procesándolo. Revisá si el recuerdo ya aparece en la galería; si no aparece, usá «Reintentar este archivo». El reintento está protegido para evitar duplicados si el primer envío llegó a guardarse.`;
    }
    return "La operación tardó más de lo esperado y no recibimos confirmación. Comprobá tu conexión y volvé a intentarlo.";
  }

  if (status === 400 && action === "save-memory") {
    return `Google no aceptó la solicitud para guardar ${fileLabel}. Revisá que el archivo se pueda abrir y que sea un formato compatible. Si el problema continúa, probá con una copia más liviana o con otro archivo. Podés reintentar sin volver a seleccionar los archivos que ya quedaron guardados.`;
  }

  if (/networkerror|failed to fetch|network request failed|network[-_]request[-_]failed|conexión.*(interrump|perdid|fall)|internet/i.test(lower) || [500, 502, 503].includes(status)) {
    if (action === "save-memory") {
      return `Se interrumpió la comunicación con Google Drive mientras se enviaba ${fileLabel}. Comprobá tu conexión y reintentá ese archivo. Si es un video pesado, probá con una versión más liviana. El sistema evita duplicar el mismo intento si Drive ya lo había guardado.`;
    }
    return "Se interrumpió la comunicación con Google Drive. Revisá tu conexión a internet y volvé a intentar la operación.";
  }

  if (/no existe|ya no existe|not found|no longer exists|no está disponible/i.test(lower)) {
    return "Ese elemento ya no está disponible o fue modificado desde otro dispositivo. Actualizá la lista de recuerdos y volvé a intentarlo.";
  }

  if (/no se recibió contenido|archivo llegó vacío|archivo vacío/i.test(lower)) {
    return "El archivo llegó vacío y no se guardó. Volvé a seleccionarlo desde tu dispositivo e intentá nuevamente.";
  }

  if (/formato.*(válido|compatible)|mime type|unsupported.*type/i.test(lower)) {
    return `${fileLabel} tiene un formato que no se puede procesar. Elegí una imagen, video o audio compatible y volvé a intentarlo.`;
  }

  if (/no se pudo leer el archivo/i.test(lower)) {
    return `${fileLabel} no se pudo leer desde el dispositivo. Comprobá que el archivo siga disponible y volvé a seleccionarlo.`;
  }

  const looksLikeTechnicalError = /\b(?:TypeError|ReferenceError|SyntaxError|NetworkError|Exception|ScriptError)\b|google\.script|DriveApp|Service error|is not a function|cannot read properties|undefined is not|unexpected token|http\s*\d{3}/i.test(raw);
  if (!looksLikeTechnicalError) return raw;

  if (action.startsWith("get-") || action === "load") {
    return "No pudimos recuperar este contenido desde Google Drive. Comprobá tu conexión y volvé a intentarlo. Si el problema continúa, cerrá sesión y volvé a ingresar.";
  }
  if (action.includes("folder")) {
    return "No pudimos guardar los cambios de la carpeta. Comprobá tu conexión y que la carpeta siga disponible; después volvé a intentarlo.";
  }
  if (action.includes("memory") || action === "save-optimized-media") {
    return `No pudimos completar el guardado de ${fileLabel}. Comprobá tu conexión y volvé a intentarlo. Si es un archivo pesado, probá con una versión más liviana.`;
  }

  return "No pudimos completar esta operación. Comprobá tu conexión e intentá nuevamente. Si vuelve a ocurrir, guardá este mensaje y compartilo para poder identificar la causa.";
}

function setMessage(element, message, kind = "") {

  if (!element) return;

  element.textContent = kind === "error" ? getFriendlyErrorMessage(message) : message;

  element.dataset.kind = kind;

}



function showFavoriteToast(message, isError = false) {
  if (!elements.favoritesToast) return;

  if (state.favoriteToastTimer !== null) {
    window.clearTimeout(state.favoriteToastTimer);
    state.favoriteToastTimer = null;
  }

  elements.favoritesToast.textContent = isError ? getFriendlyErrorMessage(message) : message;
  elements.favoritesToast.classList.toggle("is-error", isError);
  elements.favoritesToast.hidden = false;

  const visibleDuration = isError ? 7000 : 3000;
  state.favoriteToastTimer = window.setTimeout(() => {
    elements.favoritesToast.hidden = true;
    elements.favoritesToast.classList.remove("is-error");
    state.favoriteToastTimer = null;
  }, visibleDuration);
}

function buildSharedAppUrl(parameter, value) {
  const currentUrl = new URL(window.location.href);
  const localHosts = new Set(["localhost", "127.0.0.1", "::1"]);

  if (currentUrl.protocol !== "https:" || localHosts.has(currentUrl.hostname)) {
    throw new Error("Para compartir enlaces, abrí la versión publicada de Nuestros recuerdos.");
  }

  const shareUrl = new URL(currentUrl.pathname, currentUrl.origin);
  shareUrl.searchParams.set(parameter, String(value));
  return shareUrl.toString();
}

async function shareApplicationLink(url, title, text) {
  const shareData = { title, text, url };

  if (typeof navigator.share === "function") {
    try {
      await navigator.share(shareData);
      showFavoriteToast("Enlace listo para compartir.");
      return;
    } catch (error) {
      // Cancelar el menú nativo no debe disparar una copia inesperada.
      if (error?.name === "AbortError") return;
      console.warn("No se pudo abrir el menú nativo para compartir:", error);
    }
  }

  if (navigator.clipboard?.writeText && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(url);
      showFavoriteToast("Enlace copiado. Ya podés enviárselo a Ro.");
      return;
    } catch (error) {
      console.warn("No se pudo copiar el enlace automáticamente:", error);
    }
  }

  window.prompt("Copiá este enlace para compartirlo:", url);
}

async function shareMemoryLink(memoryId) {
  const memory = state.memories.find((item) => item.id === memoryId);
  if (!memory || memory.mediaType !== "image") {
    showFavoriteToast("No se encontró la fotografía que querés compartir.", true);
    return;
  }

  try {
    const url = buildSharedAppUrl("recuerdo", memory.id);
    const title = memory.fileName || "Un recuerdo nuestro";
    await shareApplicationLink(url, title, "Te comparto este recuerdo de Nuestros recuerdos:");
  } catch (error) {
    showFavoriteToast(error.message || "No se pudo preparar el enlace.", true);
  }
}

async function shareFolderLink(folderId, folderTitle = "Nuestros recuerdos") {
  try {
    const url = buildSharedAppUrl("carpeta", folderId);
    const title = folderId === "unorganized" ? "Archivos sin carpeta asignada" : folderTitle;
    await shareApplicationLink(url, title, "Te comparto esta carpeta de Nuestros recuerdos:");
  } catch (error) {
    showFavoriteToast(error.message || "No se pudo preparar el enlace.", true);
  }
}

function captureSharedNavigationFromUrl() {
  const currentUrl = new URL(window.location.href);
  const memoryId = currentUrl.searchParams.get("recuerdo");
  const folderId = currentUrl.searchParams.get("carpeta");

  if (!memoryId && !folderId) return null;

  // Se retira el parámetro una vez capturado para que actualizar la página no
  // vuelva a abrir el mismo recuerdo o carpeta de manera inesperada.
  currentUrl.searchParams.delete("recuerdo");
  currentUrl.searchParams.delete("carpeta");
  window.history.replaceState(
    window.history.state,
    "",
    `${currentUrl.pathname}${currentUrl.search}${currentUrl.hash}`,
  );

  if (memoryId && folderId) return { type: "invalid" };
  if (memoryId) return { type: "memory", id: memoryId };
  return { type: "folder", id: folderId };
}



function formatDateTime(value) {

  if (!value) return "Sin fecha";

  const date = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.getTime())) return "Sin fecha";

  return new Intl.DateTimeFormat("es-AR", {

    dateStyle: "medium",

    timeStyle: "short",

  }).format(date);

}



function formatMemoryDate(value) {

  if (!value) return "No especificada";

  const [year, month, day] = value.split("-").map(Number);

  const date = new Date(year, month - 1, day);

  if (Number.isNaN(date.getTime())) return "No especificada";

  return new Intl.DateTimeFormat("es-AR", { dateStyle: "long" }).format(date);

}



function registerObjectUrl(fileOrBlob) {

  const url = URL.createObjectURL(fileOrBlob);

  state.objectUrls.add(url);

  return url;

}



function revokeObjectUrl(url) {

  if (url && state.objectUrls.has(url)) {

    URL.revokeObjectURL(url);

    state.objectUrls.delete(url);

  }

}


function getScopedImageCacheKey(key) {
  const userId = auth.currentUser?.uid || "sesion-compartida";
  return `${userId}:${key}`;
}

function openImageCacheDatabase() {
  if (!("indexedDB" in window)) return Promise.resolve(null);
  if (imageCacheDbPromise) return imageCacheDbPromise;

  imageCacheDbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(IMAGE_CACHE_DB_NAME, 2);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(IMAGE_CACHE_STORE_NAME)) {
        database.createObjectStore(IMAGE_CACHE_STORE_NAME, { keyPath: "key" });
      }
      if (!database.objectStoreNames.contains(MEMORY_DRAFT_STORE_NAME)) {
        database.createObjectStore(MEMORY_DRAFT_STORE_NAME, { keyPath: "key" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("No se pudo abrir la caché local de imágenes."));
    request.onblocked = () => reject(new Error("La caché local de imágenes está bloqueada por otra pestaña."));
  }).catch((error) => {
    console.warn("La caché persistente de imágenes no está disponible:", error);
    imageCacheDbPromise = null;
    return null;
  });

  return imageCacheDbPromise;
}

async function getCachedImageBlob(key) {
  try {
    const database = await openImageCacheDatabase();
    if (!database) return null;
    const scopedKey = getScopedImageCacheKey(key);

    const record = await new Promise((resolve, reject) => {
      const transaction = database.transaction(IMAGE_CACHE_STORE_NAME, "readonly");
      const request = transaction.objectStore(IMAGE_CACHE_STORE_NAME).get(scopedKey);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error);
    });

    if (!record?.blob) return null;
    record.lastAccessedAt = Date.now();
    const write = database.transaction(IMAGE_CACHE_STORE_NAME, "readwrite");
    write.objectStore(IMAGE_CACHE_STORE_NAME).put(record);
    return record.blob;
  } catch (error) {
    console.warn("No se pudo leer una imagen de la caché local:", error);
    return null;
  }
}

async function trimPersistentImageCache(database) {
  try {
    const records = await new Promise((resolve, reject) => {
      const transaction = database.transaction(IMAGE_CACHE_STORE_NAME, "readonly");
      const request = transaction.objectStore(IMAGE_CACHE_STORE_NAME).getAll();
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });

    let totalBytes = records.reduce((total, record) => total + Number(record.size || record.blob?.size || 0), 0);
    if (records.length <= IMAGE_CACHE_MAX_ENTRIES && totalBytes <= IMAGE_CACHE_MAX_BYTES) return;

    records.sort((a, b) => Number(a.lastAccessedAt || a.createdAt || 0) - Number(b.lastAccessedAt || b.createdAt || 0));
    const transaction = database.transaction(IMAGE_CACHE_STORE_NAME, "readwrite");
    const store = transaction.objectStore(IMAGE_CACHE_STORE_NAME);
    let remaining = records.length;

    for (const record of records) {
      if (remaining <= IMAGE_CACHE_MAX_ENTRIES && totalBytes <= IMAGE_CACHE_MAX_BYTES) break;
      store.delete(record.key);
      totalBytes -= Number(record.size || record.blob?.size || 0);
      remaining -= 1;
    }
  } catch (error) {
    console.warn("No se pudo depurar la caché local de imágenes:", error);
  }
}

async function cacheImageBlobAndGetUrl(key, blob) {
  if (!(blob instanceof Blob) || blob.size === 0) return "";
  const scopedKey = getScopedImageCacheKey(key);

  const existingUrl = persistentImageObjectUrls.get(scopedKey);
  if (existingUrl) return existingUrl;

  try {
    const database = await openImageCacheDatabase();
    if (database) {
      const record = {
        key: scopedKey,
        blob,
        size: blob.size,
        createdAt: Date.now(),
        lastAccessedAt: Date.now(),
      };
      const transaction = database.transaction(IMAGE_CACHE_STORE_NAME, "readwrite");
      transaction.objectStore(IMAGE_CACHE_STORE_NAME).put(record);
      await new Promise((resolve, reject) => {
        transaction.oncomplete = resolve;
        transaction.onerror = () => reject(transaction.error);
        transaction.onabort = () => reject(transaction.error || new Error("No se pudo guardar la caché de imágenes."));
      });
      await trimPersistentImageCache(database);
    }
  } catch (error) {
    console.warn("No se pudo guardar una imagen en la caché persistente:", error);
  }

  const url = registerObjectUrl(blob);
  // Se conserva la URL durante esta sesión porque puede seguir referenciada
  // por una tarjeta o por el visor. IndexedDB limita el almacenamiento persistente.
  persistentImageObjectUrls.set(scopedKey, url);
  return url;
}

async function getCachedImageObjectUrl(key) {
  const scopedKey = getScopedImageCacheKey(key);
  const inMemoryUrl = persistentImageObjectUrls.get(scopedKey);
  if (inMemoryUrl) return inMemoryUrl;

  const blob = await getCachedImageBlob(key);
  if (!blob) return "";
  return cacheImageBlobAndGetUrl(key, blob);
}

function getMemoryDraftStorageKey() {
  const uid = auth.currentUser?.uid;
  return uid ? `${MEMORY_DRAFT_KEY_PREFIX}${uid}` : "";
}

function createMemoryDraftSnapshot() {
  if (state.isEditing || !hasNewMemoryDraft()) return null;
  const files = state.selectedFiles
    .filter((entry) => entry.uploadStatus !== "uploaded")
    .map((entry) => ({
      id: entry.id || createId(),
      name: String(entry.fileName || entry.file?.name || "archivo"),
      type: String(entry.file?.type || "application/octet-stream"),
      lastModified: Number(entry.file?.lastModified || Date.now()),
      size: Number(entry.file?.size || 0),
      blob: entry.file instanceof Blob ? entry.file : null,
      description: String(entry.description || ""),
      uploadMemoryId: entry.uploadMemoryId || createId(),
      uploadIdempotencyKey: entry.uploadIdempotencyKey || createId(),
      uploadMetadata: entry.uploadMetadata || null,
      priorStatus: entry.uploadStatus === "error" ? "error" : "pending",
      uploadError: String(entry.uploadError || ""),
    }));

  return {
    folderId: String(elements.memoryFolder?.value || ""),
    description: String(elements.description?.value || ""),
    memoryDate: String(elements.memoryDate?.value || ""),
    savedAt: Date.now(),
    missingFileCount: state.memoryDraftMissingFileCount || 0,
    files,
  };
}

function readMemoryDraftRecord(key) {
  return openImageCacheDatabase().then((database) => {
    if (!database || !database.objectStoreNames.contains(MEMORY_DRAFT_STORE_NAME)) return null;
    return new Promise((resolve, reject) => {
      const transaction = database.transaction(MEMORY_DRAFT_STORE_NAME, "readonly");
      const request = transaction.objectStore(MEMORY_DRAFT_STORE_NAME).get(key);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error || new Error("No se pudo leer el borrador local."));
    });
  });
}

function writeMemoryDraftRecord(record) {
  return openImageCacheDatabase().then((database) => {
    if (!database || !database.objectStoreNames.contains(MEMORY_DRAFT_STORE_NAME)) {
      throw new Error("El navegador no ofrece almacenamiento local para conservar el borrador.");
    }
    return new Promise((resolve, reject) => {
      const transaction = database.transaction(MEMORY_DRAFT_STORE_NAME, "readwrite");
      transaction.objectStore(MEMORY_DRAFT_STORE_NAME).put(record);
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error || new Error("No se pudo guardar el borrador local."));
      transaction.onabort = () => reject(transaction.error || new Error("El navegador canceló el guardado del borrador."));
    });
  });
}

function deleteMemoryDraftRecord() {
  const key = getMemoryDraftStorageKey();
  if (!key) return Promise.resolve();
  return openImageCacheDatabase().then((database) => {
    if (!database || !database.objectStoreNames.contains(MEMORY_DRAFT_STORE_NAME)) return;
    return new Promise((resolve, reject) => {
      const transaction = database.transaction(MEMORY_DRAFT_STORE_NAME, "readwrite");
      transaction.objectStore(MEMORY_DRAFT_STORE_NAME).delete(key);
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error || new Error("No se pudo eliminar el borrador local."));
    });
  });
}

function scheduleMemoryDraftSave(delay = 650) {
  if (state.isEditing || state.memoryDraftRestoring || !auth.currentUser) return;
  if (state.memoryDraftSaveTimer) window.clearTimeout(state.memoryDraftSaveTimer);
  const sequence = ++state.memoryDraftSaveSequence;
  state.memoryDraftSaveTimer = window.setTimeout(() => {
    state.memoryDraftSaveTimer = null;
    const key = getMemoryDraftStorageKey();
    if (!key) return;
    const snapshot = createMemoryDraftSnapshot();
    state.memoryDraftSaveQueue = state.memoryDraftSaveQueue
      .catch(() => {})
      .then(async () => {
        if (sequence !== state.memoryDraftSaveSequence) return;
        if (!snapshot) {
          await deleteMemoryDraftRecord();
          if (elements.memoryDraftStatus) elements.memoryDraftStatus.hidden = true;
          return;
        }

        const record = {
          key,
          updatedAt: Date.now(),
          data: snapshot,
        };
        try {
          await writeMemoryDraftRecord(record);
          if (sequence === state.memoryDraftSaveSequence && elements.memoryDraftStatus) {
            elements.memoryDraftStatus.textContent = "Borrador guardado en este dispositivo ♥";
            elements.memoryDraftStatus.hidden = false;
          }
        } catch (error) {
          // Si el almacenamiento no admite los archivos grandes, conservar al
          // menos los textos y metadatos para que el usuario pueda rearmar el borrador.
          const metadataOnly = {
            ...record,
            data: {
              ...snapshot,
              files: snapshot.files.map((file) => ({ ...file, blob: null, needsReselect: true })),
            },
          };
          try {
            await writeMemoryDraftRecord(metadataOnly);
            if (sequence === state.memoryDraftSaveSequence && elements.memoryDraftStatus) {
              elements.memoryDraftStatus.textContent = "Guardamos los textos de tu borrador. Algunos archivos deberán seleccionarse nuevamente.";
              elements.memoryDraftStatus.hidden = false;
            }
          } catch (fallbackError) {
            console.warn("No se pudo conservar el borrador local:", error, fallbackError);
            if (elements.memoryDraftStatus) {
              elements.memoryDraftStatus.textContent = "El navegador no pudo guardar este borrador. Mantené esta pestaña abierta hasta terminar.";
              elements.memoryDraftStatus.hidden = false;
            }
          }
        }
      });
  }, delay);
}

async function clearStoredMemoryDraft() {
  if (state.memoryDraftSaveTimer) {
    window.clearTimeout(state.memoryDraftSaveTimer);
    state.memoryDraftSaveTimer = null;
  }
  state.memoryDraftSaveSequence += 1;
  await state.memoryDraftSaveQueue.catch(() => {});
  await deleteMemoryDraftRecord().catch((error) => console.warn("No se pudo limpiar el borrador local:", error));
  if (elements.memoryDraftStatus) elements.memoryDraftStatus.hidden = true;
}

async function checkForSavedMemoryDraft() {
  if (state.memoryDraftRestoreChecked || !auth.currentUser || state.isEditing) return;
  state.memoryDraftRestoreChecked = true;
  const key = getMemoryDraftStorageKey();
  if (!key || !elements.memoryDraftRestoreDialog) return;
  try {
    const record = await readMemoryDraftRecord(key);
    if (!record?.data) return;
    if (!record.updatedAt || Date.now() - Number(record.updatedAt) > MEMORY_DRAFT_MAX_AGE_MS) {
      await deleteMemoryDraftRecord();
      return;
    }
    state.memoryDraftRestoreCandidate = record;
    const fileCount = Array.isArray(record.data.files) ? record.data.files.length : 0;
    if (elements.memoryDraftRestoreDescription) {
      elements.memoryDraftRestoreDescription.textContent = fileCount
        ? `Encontramos un borrador con ${fileCount} archivo(s) y sus descripciones, guardado en este dispositivo.`
        : "Encontramos un borrador con texto y datos sin terminar, guardado en este dispositivo.";
    }
    if (!elements.memoryDraftRestoreDialog.open) elements.memoryDraftRestoreDialog.showModal();
  } catch (error) {
    console.warn("No se pudo revisar el borrador local:", error);
  }
}

async function restoreSavedMemoryDraft() {
  const record = state.memoryDraftRestoreCandidate;
  if (!record?.data) return;
  const draft = record.data;
  state.memoryDraftRestoring = true;
  try {
    resetForm();
    if (elements.memoryFolder) {
      const folderExists = [...elements.memoryFolder.options].some((option) => option.value === draft.folderId);
      elements.memoryFolder.value = folderExists ? draft.folderId : "";
    }
    if (elements.description) elements.description.value = draft.description || "";
    if (elements.memoryDate) elements.memoryDate.value = draft.memoryDate || "";
    state.selectedFiles = [];
    let missingFiles = Number(draft.missingFileCount || 0);
    for (const saved of Array.isArray(draft.files) ? draft.files : []) {
      if (!(saved.blob instanceof Blob)) {
        missingFiles += 1;
        continue;
      }
      const file = new File([saved.blob], saved.name || "archivo", {
        type: saved.type || saved.blob.type || "application/octet-stream",
        lastModified: Number(saved.lastModified || Date.now()),
      });
      const previewKind = getSelectedPreviewKind(file);
      state.selectedFiles.push({
        id: saved.id || createId(),
        file,
        fileName: saved.name || file.name,
        description: saved.description || "",
        previewUrl: previewKind === "image" || previewKind === "video" ? URL.createObjectURL(file) : "",
        uploadMemoryId: saved.uploadMemoryId || createId(),
        uploadIdempotencyKey: saved.uploadIdempotencyKey || createId(),
        uploadStatus: "pending",
        uploadError: saved.uploadError || "",
        uploadWarning: "",
        uploadMetadata: saved.uploadMetadata || null,
        exifDatePromise: isJpegImage(file) ? readJpegExifDate(file) : Promise.resolve(""),
      });
    }
    updateSelectedFiles();
    state.memoryDraftMissingFileCount = missingFiles;
    state.memoryDateManuallyEdited = Boolean(draft.memoryDate);
    state.autoSuggestedMemoryDate = "";
    state.isNewMemoryComposerOpen = false;
    state.memoryDraftRestoreCandidate = null;
    if (elements.memoryDraftRestoreDialog.open) elements.memoryDraftRestoreDialog.close();
    if (elements.cancelEditButton) {
      elements.cancelEditButton.hidden = false;
      elements.cancelEditButton.textContent = "Cancelar carga";
    }
    if (hasNewMemoryDraft()) openNewMemoryComposerOverlay();
    if (elements.memoryDraftStatus) {
      elements.memoryDraftStatus.textContent = missingFiles
        ? `Recuperamos los datos del borrador. ${missingFiles} archivo(s) deben seleccionarse nuevamente.`
        : "Borrador recuperado. Podés continuar donde lo dejaste ♥";
      elements.memoryDraftStatus.hidden = false;
    }
    scheduleMemoryDraftSave(0);
  } finally {
    state.memoryDraftRestoring = false;
  }
}

async function discardSavedMemoryDraft() {
  state.memoryDraftRestoreCandidate = null;
  if (elements.memoryDraftRestoreDialog?.open) elements.memoryDraftRestoreDialog.close();
  await clearStoredMemoryDraft();
}

elements.memoryDraftRestoreButton?.addEventListener("click", () => { void restoreSavedMemoryDraft(); });
elements.memoryDraftDiscardButton?.addEventListener("click", () => { void discardSavedMemoryDraft(); });
elements.memoryDraftRestoreDialog?.addEventListener("cancel", (event) => {
  event.preventDefault();
  void discardSavedMemoryDraft();
});

async function dataUrlToBlob(dataUrl) {
  if (!dataUrl) throw new Error("No se recibió contenido de imagen.");
  const response = await fetch(dataUrl);
  if (!response.ok) throw new Error("No se pudo convertir la imagen recibida.");
  return response.blob();
}

function decodeBase64ToBytes(base64) {
  const binary = atob(String(base64 || ""));
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return bytes;
}

async function downloadMemoryBlobFromDrive(memory, onProgress = null) {
  const fileId = String(memory?.driveFileId || "");
  if (!fileId) throw new Error("No encontramos el archivo original de este recuerdo.");

  const pending = driveMediaDownloadPromises.get(fileId);
  if (pending) return pending;

  const promise = (async () => {
    onProgress?.(0, 0, 0, 0, 0, "connecting");
    const metadata = await callDriveBridge("get-media-info", { fileId });
    const totalBytes = Number(metadata?.size || 0);
    const mimeType = String(metadata?.mimeType || memory.fileType || "application/octet-stream");
    const fileName = String(metadata?.fileName || memory.fileName || "archivo");

    if (!Number.isSafeInteger(totalBytes) || totalBytes <= 0) {
      throw new Error(`Google Drive no devolvió un tamaño válido para «${fileName}».`);
    }
    if (totalBytes > MAX_FILE_BYTES) {
      throw new Error(`«${fileName}» pesa ${formatBytes(totalBytes)} y supera el límite de 200 MB que maneja Nuestros recuerdos.`);
    }
    const plannedChunks = totalBytes <= DIRECT_MEDIA_DOWNLOAD_MAX_BYTES
      ? 1
      : Math.ceil(totalBytes / MEDIA_DOWNLOAD_CHUNK_BYTES);
    onProgress?.(0, 0, totalBytes, 0, plannedChunks, "drive");

    if (totalBytes <= DIRECT_MEDIA_DOWNLOAD_MAX_BYTES) {
      const media = await callDriveBridge("get-media", { fileId });
      const blob = await dataUrlToBlob(media?.dataUrl);
      if (blob.size !== totalBytes) {
        throw new Error(`La descarga de «${fileName}» llegó incompleta. Volvé a intentarlo.`);
      }
      onProgress?.(1, totalBytes, totalBytes, 1, 1, "drive");
      return blob;
    }

    const chunks = [];
    let downloadedBytes = 0;
    let chunkIndex = 0;
    const totalChunks = Math.ceil(totalBytes / MEDIA_DOWNLOAD_CHUNK_BYTES);

    while (downloadedBytes < totalBytes) {
      const start = downloadedBytes;
      const endExclusive = Math.min(totalBytes, start + MEDIA_DOWNLOAD_CHUNK_BYTES);
      let result = null;
      let lastError = null;

      for (let attempt = 1; attempt <= 3; attempt += 1) {
        try {
          result = await callDriveBridge("get-media-chunk", {
            fileId,
            start,
            end: endExclusive - 1,
            totalBytes,
          });
          break;
        } catch (error) {
          lastError = error;
          if (attempt < 3) {
            await new Promise((resolve) => window.setTimeout(resolve, 350 * attempt));
          }
        }
      }

      if (!result?.base64) {
        throw lastError || new Error(`No pudimos recuperar la parte ${chunkIndex + 1} de «${fileName}».`);
      }

      const bytes = decodeBase64ToBytes(result.base64);
      const expectedBytes = endExclusive - start;
      if (bytes.byteLength !== expectedBytes || Number(result.start) !== start) {
        throw new Error(`La parte ${chunkIndex + 1} de «${fileName}» llegó incompleta. Volvé a intentar la descarga.`);
      }

      chunks.push(bytes);
      downloadedBytes += bytes.byteLength;
      chunkIndex += 1;
      onProgress?.(downloadedBytes / totalBytes, downloadedBytes, totalBytes, chunkIndex, totalChunks, "drive");
    }

    const blob = new Blob(chunks, { type: mimeType });
    if (blob.size !== totalBytes) {
      throw new Error(`La descarga de «${fileName}» quedó incompleta. No se utilizará el archivo dañado.`);
    }
    return blob;
  })();

  driveMediaDownloadPromises.set(fileId, promise);
  try {
    return await promise;
  } finally {
    if (driveMediaDownloadPromises.get(fileId) === promise) {
      driveMediaDownloadPromises.delete(fileId);
    }
  }
}

function getThumbnailCacheKey(memory) {
  return `thumbnail:${memory.driveFileId}`;
}

function getOptimizedCacheKey(memory, optimizedFileId = memory.optimizedDriveFileId || "") {
  return `optimized:${memory.driveFileId}:${optimizedFileId || "local"}`;
}

// Obtiene una vista previa liviana para el visor y comparte solicitudes simultáneas
// entre la tarjeta, la precarga vecina y la navegación por deslizamiento.
const photoViewerPreviewPromises = new Map();

async function ensurePhotoViewerPreview(memory) {
  if (!memory?.driveFileId) return "";

  const existingUrl = memory.thumbnailUrl || memory.optimizedUrl || memory.originalUrl || memory.fileUrl || "";
  if (existingUrl) return existingUrl;

  const pending = photoViewerPreviewPromises.get(memory.id);
  if (pending) return pending;

  const promise = (async () => {
    let cachedThumbnail = await getCachedImageObjectUrl(getThumbnailCacheKey(memory));
    if (cachedThumbnail) {
      memory.thumbnailUrl = cachedThumbnail;
      return cachedThumbnail;
    }

    if (memory.optimizedDriveFileId) {
      const cachedOptimized = await getCachedImageObjectUrl(getOptimizedCacheKey(memory));
      if (cachedOptimized) {
        memory.optimizedUrl = cachedOptimized;
        return cachedOptimized;
      }
    }

    const thumbnail = await callDriveBridge("get-thumbnail", { fileId: memory.driveFileId });
    if (thumbnail?.available === true && thumbnail.dataUrl) {
      const thumbnailBlob = await dataUrlToBlob(thumbnail.dataUrl);
      const current = state.memories.find((item) => item.id === memory.id) || memory;
      const thumbnailUrl = await cacheImageBlobAndGetUrl(getThumbnailCacheKey(current), thumbnailBlob);
      current.thumbnailUrl = thumbnailUrl;
      return thumbnailUrl;
    }

    // Respaldo para formatos o archivos en los que Drive no entrega miniatura.
    if (memory.optimizedDriveFileId) {
      const optimized = await callDriveBridge("get-optimized-media", { fileId: memory.driveFileId });
      if (optimized?.dataUrl) {
        const optimizedBlob = await dataUrlToBlob(optimized.dataUrl);
        const current = state.memories.find((item) => item.id === memory.id) || memory;
        const optimizedUrl = await cacheImageBlobAndGetUrl(getOptimizedCacheKey(current), optimizedBlob);
        current.optimizedUrl = optimizedUrl;
        return optimizedUrl;
      }
    }

    return "";
  })();

  photoViewerPreviewPromises.set(memory.id, promise);
  try {
    return await promise;
  } finally {
    if (photoViewerPreviewPromises.get(memory.id) === promise) {
      photoViewerPreviewPromises.delete(memory.id);
    }
  }
}


function getMediaType(file) {

  if (file.type.startsWith("image/")) return "image";

  if (file.type.startsWith("video/")) return "video";

  if (file.type.startsWith("audio/")) return "audio";

  return "file";

}



function splitFileName(fileName) {
  const value = String(fileName || "");
  const dot = value.lastIndexOf(".");
  if (dot > 0 && dot < value.length - 1) {
    return { base: value.slice(0, dot), extension: value.slice(dot) };
  }
  return { base: value, extension: "" };
}

function composeFileName(baseName, extension = "") {
  let base = String(baseName || "")
    .replace(/[\\/\r\n]/g, "-")
    .replace(/[\u0000-\u001f]/g, "")
    .trim();
  const ext = String(extension || "");
  if (ext && base.toLowerCase().endsWith(ext.toLowerCase())) {
    base = base.slice(0, -ext.length).trim();
  }
  if (!base) return "";
  const maxBaseLength = Math.max(1, 180 - ext.length);
  return `${base.slice(0, maxBaseLength)}${ext}`;
}

function selectedFileName(entry) {
  return typeof entry.fileName === "string" ? entry.fileName : entry.file.name;
}

function releaseSelectedFilePreview(entry) {
  if (entry?.previewUrl) {
    URL.revokeObjectURL(entry.previewUrl);
    entry.previewUrl = "";
  }
}

function releaseAllSelectedFilePreviews() {
  state.selectedFiles.forEach(releaseSelectedFilePreview);
}

function getSelectedPreviewKind(file) {
  const type = String(file.type || "").toLowerCase();
  const name = String(file.name || "").toLowerCase();
  if (type.startsWith("image/") || /\.(jpe?g|png|gif|webp|bmp|heic|heif|avif)$/i.test(name)) return "image";
  if (type.startsWith("video/") || /\.(mp4|mov|m4v|webm|3gp|avi|mkv)$/i.test(name)) return "video";
  if (type.startsWith("audio/") || /\.(mp3|m4a|aac|wav|ogg|opus|flac)$/i.test(name)) return "audio";
  return "file";
}

function updateExistingFileNameEditor() {
  const memory = state.editingMemory;
  const croppedReplacement = state.isEditing && memory?.id
    ? state.selectedFiles.find((entry) => entry.replacesMemoryId === memory.id && entry.previewUrl)
    : null;
  const showEditor = Boolean(
    state.isEditing &&
    memory?.driveFileId &&
    state.selectedFiles.length === 0 &&
    elements.existingFileNameEditor &&
    elements.existingFileName &&
    elements.existingFileExtension
  );

  if (elements.existingFileNameEditor) {
    elements.existingFileNameEditor.hidden = !showEditor;
  }

  if (showEditor) {
    const parts = splitFileName(memory.fileName || "");
    elements.existingFileExtension.textContent = parts.extension;
  }
  if (elements.existingPhotoCropButton) {
    const canCropExisting = Boolean(showEditor && memory?.mediaType === "image" && !/\.gif$/i.test(memory.fileName || ""));
    elements.existingPhotoCropButton.hidden = !canCropExisting;
  }
  if (elements.existingPhotoCropResult) {
    elements.existingPhotoCropResult.hidden = !croppedReplacement;
    if (croppedReplacement && elements.existingPhotoCropResultImage) {
      elements.existingPhotoCropResultImage.src = croppedReplacement.previewUrl;
    } else if (elements.existingPhotoCropResultImage) {
      elements.existingPhotoCropResultImage.removeAttribute("src");
    }
  }
  if (elements.existingPhotoCropResultButton) {
    elements.existingPhotoCropResultButton.disabled = !croppedReplacement || ["preparing", "uploading", "optimizing", "uploaded"].includes(croppedReplacement.uploadStatus);
  }
}

function updateSelectedFiles() {
  elements.selectedFiles.replaceChildren();

  if (state.selectedFiles.length === 0) {
    const message = document.createElement("p");
    message.className = "muted-text";
    message.textContent = "Todavía no seleccionaste ningún archivo.";
    elements.selectedFiles.append(message);
    updateExistingFileNameEditor();
    return;
  }

  state.selectedFiles.forEach((entry) => {
    const row = document.createElement("article");
    row.className = "selected-file-item";

    const previewKind = getSelectedPreviewKind(entry.file);
    const preview = document.createElement("div");
    preview.className = `selected-file-preview selected-file-preview-${previewKind}`;
    preview.setAttribute("aria-hidden", "true");

    if (entry.previewUrl && previewKind === "image") {
      const image = document.createElement("img");
      image.className = "selected-file-thumbnail";
      image.src = entry.previewUrl;
      image.alt = "";
      image.loading = "lazy";
      image.addEventListener("error", () => {
        preview.replaceChildren(makeElement("span", "selected-file-preview-icon", "▧"));
      }, { once: true });
      preview.append(image);
    } else if (entry.previewUrl && previewKind === "video") {
      const video = document.createElement("video");
      video.className = "selected-file-thumbnail selected-file-thumbnail-video";
      video.src = entry.previewUrl;
      video.muted = true;
      video.playsInline = true;
      video.preload = "metadata";
      preview.append(video, makeElement("span", "selected-file-preview-badge", "VIDEO"));
    } else {
      const icon = previewKind === "audio" ? "♫" : previewKind === "video" ? "▷" : "▧";
      preview.append(makeElement("span", "selected-file-preview-icon", icon));
    }

    const content = document.createElement("div");
    content.className = "selected-file-content";
    const mediaLabel = previewKind === "image" ? "Foto" : previewKind === "video" ? "Video" : previewKind === "audio" ? "Audio" : "Archivo";
    content.append(makeElement("p", "selected-file-meta", `${formatBytes(entry.file.size)} · ${mediaLabel}`));

    const nameParts = splitFileName(selectedFileName(entry));
    const nameLabel = document.createElement("label");
    nameLabel.className = "selected-file-name-label";
    nameLabel.textContent = "Nombre del archivo";
    const nameGroup = document.createElement("div");
    nameGroup.className = "filename-input-group";
    const nameInput = document.createElement("input");
    nameInput.className = "selected-file-name-input";
    nameInput.type = "text";
    nameInput.maxLength = 180;
    nameInput.autocomplete = "off";
    nameInput.value = nameParts.base;
    nameInput.disabled = ["preparing", "uploading", "optimizing", "uploaded"].includes(entry.uploadStatus);
    nameInput.setAttribute("aria-label", `Nombre del archivo ${entry.file.name}`);
    nameInput.addEventListener("input", () => {
      entry.fileName = composeFileName(nameInput.value, nameParts.extension);
    });
    const extension = makeElement("span", "filename-extension", nameParts.extension);
    extension.setAttribute("aria-hidden", "true");
    nameGroup.append(nameInput, extension);
    nameLabel.append(nameGroup);

    const descriptionLabel = document.createElement("label");
    descriptionLabel.className = "selected-file-description-label";
    descriptionLabel.textContent = "Descripción de este archivo (opcional)";
    const descriptionInput = document.createElement("textarea");
    descriptionInput.className = "selected-file-description";
    descriptionInput.rows = 2;
    descriptionInput.maxLength = 2000;
    descriptionInput.placeholder = "Describí este archivo...";
    descriptionInput.value = entry.description || "";
    descriptionInput.disabled = ["preparing", "uploading", "optimizing", "uploaded"].includes(entry.uploadStatus);
    descriptionInput.addEventListener("input", () => { entry.description = descriptionInput.value; });
    descriptionLabel.append(descriptionInput);

    const uploadStatusLabels = {
      pending: "Pendiente",
      preparing: "Preparando archivo...",
      uploading: "Enviando a Google Drive...",
      optimizing: "Generando versión optimizada...",
      uploaded: entry.uploadWarning ? "Guardado; optimización pendiente" : "Guardado correctamente",
      error: "No se pudo guardar",
    };
    const uploadStatus = makeElement("span", `selected-file-upload-status${entry.uploadStatus ? ` is-${entry.uploadStatus}` : ""}`, uploadStatusLabels[entry.uploadStatus] || "Pendiente");
    uploadStatus.setAttribute("role", entry.uploadStatus === "error" ? "alert" : "status");
    content.append(uploadStatus);
    if (entry.uploadError) content.append(makeElement("span", "selected-file-upload-error", entry.uploadError));
    if (entry.uploadWarning) content.append(makeElement("span", "selected-file-upload-warning", entry.uploadWarning));

    if (entry.uploadStatus === "error" && !state.isEditing) {
      const retryButton = makeElement("button", "button button-secondary selected-file-retry", "Reintentar este archivo");
      retryButton.type = "button";
      retryButton.addEventListener("click", () => { void retrySelectedFileUpload(entry.id); });
      content.append(retryButton);
    }

    if (previewKind === "image" && isCropablePhoto(entry.file)) {
      const cropButton = makeElement("button", "button button-quiet selected-file-crop photo-crop-trigger", "");
      cropButton.type = "button";
      cropButton.setAttribute("aria-label", `Recortar ${selectedFileName(entry)}`);
      cropButton.title = "Recortar fotografía antes de guardarla";
      cropButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="6" r="2.5"></circle><circle cx="6" cy="18" r="2.5"></circle><path d="M8 7.5 20 19M8 16.5 20 5M14 12l6 7"></path></svg>';
      cropButton.disabled = ["preparing", "uploading", "optimizing", "uploaded"].includes(entry.uploadStatus);
      cropButton.addEventListener("click", () => { void cropSelectedPhoto(entry.id); });
      content.append(cropButton);
    }

    const removeButton = document.createElement("button");
    removeButton.className = "button button-quiet selected-file-remove";
    removeButton.type = "button";
    removeButton.textContent = entry.uploadStatus === "uploaded" ? "Quitar de la lista" : "Quitar";
    removeButton.disabled = ["preparing", "uploading", "optimizing"].includes(entry.uploadStatus);
    removeButton.title = entry.uploadStatus === "uploaded"
      ? "Quita este elemento de la lista de subida; el recuerdo guardado no se elimina."
      : "Quitar archivo de la selección";
    removeButton.setAttribute("aria-label", `Quitar ${selectedFileName(entry)} de la lista`);
    removeButton.addEventListener("click", () => {
      releaseSelectedFilePreview(entry);
      state.selectedFiles = state.selectedFiles.filter((item) => item.id !== entry.id);
      updateSelectedFiles();
      void updateMemoryDateSuggestion();
      scheduleMemoryDraftSave();
    });

    content.append(nameLabel, descriptionLabel, removeButton);
    row.append(preview, content);
    elements.selectedFiles.append(row);
  });

  updateExistingFileNameEditor();
}

function formatBytes(bytes) {

  if (!Number.isFinite(bytes) || bytes < 0) return "";

  if (bytes < 1024) return `${bytes} B`;

  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;

  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

  return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`;

}



// ---------- Fecha automática desde metadatos EXIF de fotos JPEG ----------

function isJpegImage(file) {
  if (!file) return false;
  const mimeType = String(file.type || "").toLowerCase();
  const fileName = String(file.name || "").toLowerCase();
  return mimeType === "image/jpeg" || mimeType === "image/pjpeg" || /\.(jpe?g)$/.test(fileName);
}

function formatExifDateForInput(value) {
  const match = /^(\d{4}):(\d{2}):(\d{2})(?:\s|$)/.exec(String(value || "").trim());
  if (!match) return "";

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1 || month < 1 || month > 12 || day < 1 || day > 31) return "";

  const checkedDate = new Date(0);
  checkedDate.setUTCFullYear(year, month - 1, day);
  checkedDate.setUTCHours(0, 0, 0, 0);
  if (
    checkedDate.getUTCFullYear() !== year ||
    checkedDate.getUTCMonth() !== month - 1 ||
    checkedDate.getUTCDate() !== day
  ) {
    return "";
  }

  return `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function parseExifDateFromJpegBuffer(buffer) {
  const view = new DataView(buffer);
  const bytes = new Uint8Array(buffer);
  if (view.byteLength < 4 || view.getUint16(0, false) !== 0xffd8) return "";

  function parseExifSegment(segmentStart, segmentLength) {
    const payloadStart = segmentStart + 2;
    const payloadEnd = segmentStart + segmentLength;
    if (payloadStart + 14 > payloadEnd) return "";

    // El segmento APP1 de EXIF comienza con los seis bytes "Exif\0\0".
    if (
      bytes[payloadStart] !== 0x45 ||
      bytes[payloadStart + 1] !== 0x78 ||
      bytes[payloadStart + 2] !== 0x69 ||
      bytes[payloadStart + 3] !== 0x66 ||
      bytes[payloadStart + 4] !== 0x00 ||
      bytes[payloadStart + 5] !== 0x00
    ) {
      return "";
    }

    const tiffStart = payloadStart + 6;
    const littleEndian = bytes[tiffStart] === 0x49 && bytes[tiffStart + 1] === 0x49;
    const bigEndian = bytes[tiffStart] === 0x4d && bytes[tiffStart + 1] === 0x4d;
    if (!littleEndian && !bigEndian) return "";
    if (tiffStart + 8 > payloadEnd) return "";

    const getUint16 = (offset) => {
      if (offset < tiffStart || offset + 2 > payloadEnd) throw new Error("EXIF fuera de rango");
      return view.getUint16(offset, littleEndian);
    };
    const getUint32 = (offset) => {
      if (offset < tiffStart || offset + 4 > payloadEnd) throw new Error("EXIF fuera de rango");
      return view.getUint32(offset, littleEndian);
    };

    try {
      if (getUint16(tiffStart + 2) !== 42) return "";
      const firstIfdOffset = getUint32(tiffStart + 4);

      function readIfdEntries(ifdOffset) {
        const ifdStart = tiffStart + ifdOffset;
        const entryCount = getUint16(ifdStart);
        if (entryCount > 512) return [];
        const entries = [];

        for (let index = 0; index < entryCount; index += 1) {
          const entryOffset = ifdStart + 2 + index * 12;
          if (entryOffset + 12 > payloadEnd) return [];
          entries.push({
            tag: getUint16(entryOffset),
            type: getUint16(entryOffset + 2),
            count: getUint32(entryOffset + 4),
            valueOffset: entryOffset + 8,
          });
        }
        return entries;
      }

      function readAscii(entry) {
        if (!entry || entry.type !== 2 || entry.count < 1 || entry.count > 256) return "";
        const byteLength = entry.count;
        const dataOffset = byteLength <= 4
          ? entry.valueOffset
          : tiffStart + getUint32(entry.valueOffset);
        if (dataOffset < tiffStart || dataOffset + byteLength > payloadEnd) return "";

        let value = "";
        for (let index = 0; index < byteLength; index += 1) {
          const code = bytes[dataOffset + index];
          if (code === 0) break;
          value += String.fromCharCode(code);
        }
        return value.trim();
      }

      const ifd0Entries = readIfdEntries(firstIfdOffset);
      const exifIfdEntry = ifd0Entries.find((entry) => entry.tag === 0x8769);
      let originalDate = "";
      let digitizedDate = "";

      if (exifIfdEntry && exifIfdEntry.type === 4 && exifIfdEntry.count === 1) {
        const exifIfdOffset = getUint32(exifIfdEntry.valueOffset);
        const exifEntries = readIfdEntries(exifIfdOffset);
        originalDate = readAscii(exifEntries.find((entry) => entry.tag === 0x9003));
        digitizedDate = readAscii(exifEntries.find((entry) => entry.tag === 0x9004));
      }

      const generalDate = readAscii(ifd0Entries.find((entry) => entry.tag === 0x0132));
      return [originalDate, digitizedDate, generalDate]
        .map(formatExifDateForInput)
        .find(Boolean) || "";
    } catch (_) {
      return "";
    }
  }

  let offset = 2;
  while (offset + 1 < view.byteLength) {
    if (bytes[offset] !== 0xff) {
      offset += 1;
      continue;
    }

    while (offset < view.byteLength && bytes[offset] === 0xff) offset += 1;
    if (offset >= view.byteLength) break;
    const marker = bytes[offset];
    offset += 1;

    if (marker === 0xd9 || marker === 0xda) break;
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue;
    if (offset + 2 > view.byteLength) break;

    const segmentLength = view.getUint16(offset, false);
    if (segmentLength < 2 || offset + segmentLength > view.byteLength) break;

    if (marker === 0xe1) {
      const date = parseExifSegment(offset, segmentLength);
      if (date) return date;
    }

    offset += segmentLength;
  }

  return "";
}

async function readJpegExifDate(file) {
  try {
    // Los metadatos JPEG se encuentran al comienzo del archivo; no hace falta leer la foto completa.
    const header = await file.slice(0, Math.min(file.size, 1024 * 1024)).arrayBuffer();
    return parseExifDateFromJpegBuffer(header);
  } catch (_) {
    // La ausencia o lectura fallida de metadatos no debe interrumpir la carga.
    return "";
  }
}

async function updateMemoryDateSuggestion() {
  if (state.memoryDateManuallyEdited || state.isEditing || !elements.memoryDate) return;

  const currentValue = elements.memoryDate.value;
  if (currentValue && currentValue !== state.autoSuggestedMemoryDate) {
    state.memoryDateManuallyEdited = true;
    state.autoSuggestedMemoryDate = "";
    return;
  }

  const requestId = ++state.exifSuggestionRequest;
  const jpegEntries = state.selectedFiles.filter((entry) => isJpegImage(entry.file));
  let suggestedDate = "";

  if (jpegEntries.length > 0) {
    const dates = await Promise.all(
      jpegEntries.map((entry) => entry.exifDatePromise || readJpegExifDate(entry.file)),
    );

    if (requestId !== state.exifSuggestionRequest) return;
    const allHaveDate = dates.every(Boolean);
    const sameDate = allHaveDate && dates.every((date) => date === dates[0]);
    if (sameDate) suggestedDate = dates[0];
  }

  if (requestId !== state.exifSuggestionRequest || state.memoryDateManuallyEdited || state.isEditing) return;

  const latestValue = elements.memoryDate.value;
  if (latestValue && latestValue !== state.autoSuggestedMemoryDate) {
    state.memoryDateManuallyEdited = true;
    state.autoSuggestedMemoryDate = "";
    return;
  }

  if (suggestedDate) {
    elements.memoryDate.value = suggestedDate;
    state.autoSuggestedMemoryDate = suggestedDate;
    scheduleMemoryDraftSave();
  } else {
    if (state.autoSuggestedMemoryDate && latestValue === state.autoSuggestedMemoryDate) {
      elements.memoryDate.value = "";
      scheduleMemoryDraftSave();
    }
    state.autoSuggestedMemoryDate = "";
  }
}


function addFiles(fileList) {
  const files = Array.from(fileList || []);
  if (files.length === 0) return;
  let addedCount = 0;

  for (const file of files) {
    const duplicate = state.selectedFiles.some(
      (entry) =>
        entry.file.name === file.name &&
        entry.file.size === file.size &&
        entry.file.lastModified === file.lastModified,
    );

    if (!duplicate) {
      const previewKind = getSelectedPreviewKind(file);
      const previewUrl = previewKind === "image" || previewKind === "video"
        ? URL.createObjectURL(file)
        : "";
      state.selectedFiles.push({
        id: createId(),
        file,
        fileName: file.name,
        description: "",
        previewUrl,
        uploadMemoryId: createId(),
        uploadIdempotencyKey: createId(),
        uploadStatus: "pending",
        uploadError: "",
        uploadWarning: "",
        uploadMetadata: null,
        exifDatePromise: isJpegImage(file) ? readJpegExifDate(file) : Promise.resolve(""),
      });
      addedCount += 1;
    }
  }

  if (state.memoryDraftMissingFileCount > 0 && addedCount > 0) {
    state.memoryDraftMissingFileCount = Math.max(0, state.memoryDraftMissingFileCount - addedCount);
  }
  updateSelectedFiles();
  void updateMemoryDateSuggestion();
  setMessage(elements.formMessage, "");
  maybeOpenNewMemoryComposerOverlay();
  scheduleMemoryDraftSave();
}

function clearFileInputs() {

  elements.photoInput.value = "";

  elements.videoInput.value = "";

  elements.audioInput.value = "";

}



function stopStream(stream) {

  stream?.getTracks().forEach((track) => track.stop());

}



function setButtonDisabled(button, disabled) {

  if (button) button.disabled = disabled;

}



// ---------- Autenticación con Firebase ----------

const AUTHORIZED_EMAILS = [

  "mauricio.ariel.buda@gmail.com",

  "wakeuprodiaz@gmail.com",

].map((email) => email.trim().toLocaleLowerCase("es-AR"));

state.pendingSharedNavigation = captureSharedNavigationFromUrl();



let isSigningIn = false;



async function showAuthenticatedApp(user) {

  elements.loginSection.hidden = true;

  elements.privateApp.hidden = false;

  elements.currentUser.hidden = false;

  elements.currentUser.textContent = user.displayName || user.email || "Sesión iniciada";

  elements.signOutButton.hidden = false;



  if (state.backendReady && state.backendUserUid === user.uid) {

    renderFolders();

    renderMemories();

    handlePendingSharedNavigation();
    void checkForSavedMemoryDraft();

    return;

  }

  if (state.backendLoadPromise) {

    try { await state.backendLoadPromise; } catch (_) { /* el primer intento ya mostró el error */ }

    return;

  }

  state.backendLoadPromise = refreshDataFromDrive();

  try {

    await state.backendLoadPromise;

  } catch (_) {

    // El detalle ya se muestra en la sección de recuerdos y en la consola.

  } finally {

    state.backendLoadPromise = null;

  }

}



function showLogin() {

  setMemoryEditingMode(false);

  stopCamera();

  stopAudioRecording();

  elements.privateApp.hidden = true;

  elements.loginSection.hidden = false;

  elements.currentUser.hidden = true;

  elements.signOutButton.hidden = true;

  state.backendReady = false;
  state.memoryDraftRestoreChecked = false;
  state.memoryDraftRestoreCandidate = null;

  state.backendUserUid = null;

}



if (elements.signInButton) {

  elements.signInButton.textContent = "Iniciar sesión con Google";

}



elements.signInButton?.addEventListener("click", async () => {

  if (isSigningIn) return;

  isSigningIn = true;

  elements.signInButton.disabled = true;

  setMessage(elements.loginMessage, "Abriendo el inicio de sesión de Google...");



  try {

    const result = await signInWithPopup(auth, googleProvider);

    const email = result.user.email?.trim().toLocaleLowerCase("es-AR");

    if (!email || !AUTHORIZED_EMAILS.includes(email)) {

      await signOut(auth);

      showLogin();

      setMessage(elements.loginMessage, "Esta cuenta de Google no está autorizada. Usá una de las dos cuentas habilitadas.", "error");

      return;

    }

    await showAuthenticatedApp(result.user);

  } catch (error) {

    console.error("Error al iniciar sesión o conectar con Google Drive:", error);

    if (auth.currentUser && AUTHORIZED_EMAILS.includes((auth.currentUser.email || "").trim().toLowerCase())) {

      // No cerramos una sesión válida si el problema está solamente en el backend.

      setMessage(elements.loginMessage, "La sesión inició, pero no se pudo conectar con Drive. Consultá el mensaje en «Ver recuerdos».", "error");

    } else {

      let message = "No se pudo iniciar sesión. Volvé a intentarlo.";

      if (error?.code === "auth/popup-closed-by-user") message = "Se cerró la ventana de inicio de sesión antes de completar el acceso.";

      else if (error?.code === "auth/unauthorized-domain") message = "Este dominio no está autorizado en Firebase Authentication. Revisá los dominios autorizados del proyecto.";

      else if (error?.code === "auth/popup-blocked") message = "El navegador bloqueó la ventana emergente. Permití las ventanas emergentes para este sitio y volvé a intentarlo.";
      else if (error?.code === "auth/network-request-failed") message = "No pudimos comunicarnos con Google para iniciar sesión. Revisá tu conexión a internet y volvé a intentarlo.";
      else if (error?.code === "auth/too-many-requests") message = "Google recibió demasiados intentos de acceso. Esperá unos minutos antes de volver a iniciar sesión.";
      else if (error?.code === "auth/cancelled-popup-request") message = "Ya hay una ventana de inicio de sesión abierta. Completala o cerrala antes de volver a intentar.";

      setMessage(elements.loginMessage, message, "error");

    }

  } finally {

    isSigningIn = false;

    if (elements.signInButton) elements.signInButton.disabled = false;

  }

});



elements.signOutButton?.addEventListener("click", async () => {

  try {

    await signOut(auth);

    showLogin();

    setMessage(elements.loginMessage, "Cerraste la sesión correctamente.");

  } catch (error) {

    console.error("Error al cerrar sesión:", error);

    setMessage(elements.loginMessage, "No se pudo cerrar la sesión. Volvé a intentarlo.", "error");

  }

});



onAuthStateChanged(auth, async (user) => {

  if (!user) {

    showLogin();

    return;

  }

  const email = user.email?.trim().toLowerCase();

  if (!email || !AUTHORIZED_EMAILS.includes(email)) {

    try { await signOut(auth); } catch (error) { console.error("No se pudo cerrar la sesión de una cuenta no autorizada:", error); }

    showLogin();

    setMessage(elements.loginMessage, "Esta cuenta de Google no está autorizada. Usá una de las dos cuentas habilitadas.", "error");

    return;

  }

  await showAuthenticatedApp(user);

});



// ---------- Selección de archivos ----------



function preserveManuallyEnteredMemoryDate() {
  state.memoryDateManuallyEdited = true;
  state.autoSuggestedMemoryDate = "";
}

elements.memoryDate?.addEventListener("input", preserveManuallyEnteredMemoryDate);
elements.memoryDate?.addEventListener("change", preserveManuallyEnteredMemoryDate);

elements.photoInput?.addEventListener("change", (event) => {

  addFiles(event.currentTarget.files);

  event.currentTarget.value = "";

});



elements.videoInput?.addEventListener("change", (event) => {

  addFiles(event.currentTarget.files);

  event.currentTarget.value = "";

});



elements.audioInput?.addEventListener("change", (event) => {

  addFiles(event.currentTarget.files);

  event.currentTarget.value = "";

});



// ---------- Cámara: foto y video ----------



async function startCamera() {

  if (!navigator.mediaDevices?.getUserMedia) {

    setMessage(elements.formMessage, "Este navegador no permite acceder a la cámara.", "error");

    return;

  }



  try {

    stopCamera();
    openCaptureWidgetOverlay("camera", "Preparando la cámara…");

    state.cameraStream = await navigator.mediaDevices.getUserMedia({

      video: { facingMode: { ideal: "environment" } },

      audio: false,

    });



    elements.cameraPreview.srcObject = state.cameraStream;

    elements.cameraCapturePreview.hidden = false;
    elements.cameraPreview.hidden = false;

    elements.cameraPlaceholder.hidden = true;



    setButtonDisabled(elements.startCameraButton, true);

    setButtonDisabled(elements.takePhotoButton, false);

    setButtonDisabled(elements.startVideoButton, false);

    setButtonDisabled(elements.stopCameraButton, false);

    setMessage(elements.formMessage, "Cámara activada.");

  } catch (error) {

    console.error("No se pudo activar la cámara:", error);
    stopCamera();

    const cameraMessage = error?.name === "NotAllowedError"
      ? "El navegador bloqueó el acceso a la cámara. Permití el permiso de cámara para este sitio y volvé a intentarlo."
      : error?.name === "NotFoundError"
        ? "No encontramos una cámara disponible en este dispositivo. Conectá una cámara o probá desde otro dispositivo."
        : error?.name === "NotReadableError"
          ? "La cámara está siendo utilizada por otra aplicación o no pudo iniciarse. Cerrá otras aplicaciones que la usen y volvé a intentar."
          : "No pudimos iniciar la cámara. Comprobá que el navegador tenga permiso y que la cámara esté disponible.";
    setMessage(elements.formMessage, cameraMessage, "error");

  }

}



function takePhoto() {

  const video = elements.cameraPreview;

  if (!state.cameraStream || !video.videoWidth || !video.videoHeight) {

    setMessage(elements.formMessage, "Esperá a que la cámara muestre la imagen y volvé a intentar.", "error");

    return;

  }



  const canvas = elements.photoCanvas;

  canvas.width = video.videoWidth;

  canvas.height = video.videoHeight;



  const context = canvas.getContext("2d");

  if (!context) {

    setMessage(elements.formMessage, "El navegador no pudo preparar la fotografía tomada. Volvé a activar la cámara e intentá capturarla otra vez.", "error");

    return;

  }



  context.drawImage(video, 0, 0, canvas.width, canvas.height);

  canvas.toBlob(

    (blob) => {

      if (!blob) {

        setMessage(elements.formMessage, "La cámara tomó la imagen, pero el navegador no pudo convertirla en un archivo. Volvé a intentarlo; si se repite, reiniciá la cámara.", "error");

        return;

      }



      const file = new File([blob], `foto-${new Date().toISOString().replaceAll(":", "-")}.jpg`, {

        type: "image/jpeg",

        lastModified: Date.now(),

      });

      addFiles([file]);
      stopCamera();
      maybeOpenNewMemoryComposerOverlay();

      setMessage(elements.formMessage, "Foto agregada a los archivos seleccionados.");

    },

    "image/jpeg",

    0.92,

  );

}



function startVideoRecording() {

  if (!state.cameraStream) {

    setMessage(elements.formMessage, "Primero activá la cámara.", "error");

    return;

  }



  if (typeof MediaRecorder === "undefined") {

    setMessage(elements.formMessage, "Este navegador no permite grabar video desde esta página.", "error");

    return;

  }



  try {

    state.videoChunks = [];

    const options = {};

    if (MediaRecorder.isTypeSupported?.("video/webm;codecs=vp9")) {

      options.mimeType = "video/webm;codecs=vp9";

    } else if (MediaRecorder.isTypeSupported?.("video/webm")) {

      options.mimeType = "video/webm";

    }



    state.videoRecorder = new MediaRecorder(state.cameraStream, options);

    state.videoRecorder.addEventListener("dataavailable", (event) => {

      if (event.data?.size) state.videoChunks.push(event.data);

    });



    state.videoRecorder.addEventListener("stop", () => {

      if (state.videoChunks.length) {

        const mimeType = state.videoRecorder?.mimeType || "video/webm";

        const blob = new Blob(state.videoChunks, { type: mimeType });

        const extension = mimeType.includes("mp4") ? "mp4" : "webm";

        const file = new File([blob], `video-${Date.now()}.${extension}`, {

          type: mimeType,

          lastModified: Date.now(),

        });

        addFiles([file]);

        setMessage(elements.formMessage, "Video agregado a los archivos seleccionados.");

      }

      state.videoChunks = [];

      state.videoRecorder = null;

      setButtonDisabled(elements.startVideoButton, false);

      setButtonDisabled(elements.stopVideoButton, true);
      stopCamera();
      maybeOpenNewMemoryComposerOverlay();

    });



    state.videoRecorder.start();

    setButtonDisabled(elements.startVideoButton, true);

    setButtonDisabled(elements.stopVideoButton, false);

    setMessage(elements.formMessage, "Grabando video...");

  } catch (error) {

    console.error("No se pudo iniciar la grabación de video:", error);

    const videoRecordingMessage = error?.name === "NotAllowedError"
      ? "El navegador no permitió iniciar la grabación. Revisá los permisos de cámara y micrófono."
      : error?.name === "NotSupportedError"
        ? "Este navegador o dispositivo no admite el formato de grabación solicitado. Probá con otro navegador actualizado."
        : error?.name === "InvalidStateError"
          ? "La cámara todavía no está lista para grabar. Esperá a que se active y volvé a intentar."
          : "No pudimos iniciar la grabación de video. Comprobá que la cámara esté activa y que el navegador permita grabar.";
    setMessage(elements.formMessage, videoRecordingMessage, "error");

  }

}



function stopVideoRecording() {

  if (state.videoRecorder && state.videoRecorder.state !== "inactive") {

    state.videoRecorder.stop();

  }

}



function stopCamera() {

  if (state.videoRecorder && state.videoRecorder.state !== "inactive") {

    state.videoRecorder.stop();

  }



  stopStream(state.cameraStream);

  state.cameraStream = null;



  if (elements.cameraPreview) {

    elements.cameraPreview.pause();

    elements.cameraPreview.srcObject = null;

    elements.cameraPreview.hidden = true;

  }

  if (elements.cameraCapturePreview) elements.cameraCapturePreview.hidden = true;
  if (elements.cameraPlaceholder) elements.cameraPlaceholder.hidden = false;



  setButtonDisabled(elements.startCameraButton, false);

  setButtonDisabled(elements.takePhotoButton, true);

  setButtonDisabled(elements.startVideoButton, true);

  setButtonDisabled(elements.stopVideoButton, true);

  setButtonDisabled(elements.stopCameraButton, true);
  closeCameraWidgetOverlay();

}



elements.startCameraButton?.addEventListener("click", startCamera);
elements.closeCameraWidgetButton?.addEventListener("click", stopCamera);

elements.takePhotoButton?.addEventListener("click", takePhoto);

elements.startVideoButton?.addEventListener("click", startVideoRecording);

elements.stopVideoButton?.addEventListener("click", stopVideoRecording);

elements.stopCameraButton?.addEventListener("click", stopCamera);



// ---------- Grabación de audio ----------



async function startAudioRecording() {

  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {

    setMessage(elements.formMessage, "Este navegador no permite grabar audio desde esta página.", "error");

    return;

  }



  try {

    openCaptureWidgetOverlay("audio", "Preparando la grabación de audio…");
    state.audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });

    state.audioChunks = [];



    const options = {};

    if (MediaRecorder.isTypeSupported?.("audio/webm;codecs=opus")) {

      options.mimeType = "audio/webm;codecs=opus";

    } else if (MediaRecorder.isTypeSupported?.("audio/webm")) {

      options.mimeType = "audio/webm";

    }



    state.audioRecorder = new MediaRecorder(state.audioStream, options);

    state.audioRecorder.addEventListener("dataavailable", (event) => {

      if (event.data?.size) state.audioChunks.push(event.data);

    });



    state.audioRecorder.addEventListener("stop", () => {

      if (state.audioChunks.length) {

        const mimeType = state.audioRecorder?.mimeType || "audio/webm";

        const blob = new Blob(state.audioChunks, { type: mimeType });

        const extension = mimeType.includes("mp4") ? "m4a" : "webm";

        const file = new File([blob], `audio-${Date.now()}.${extension}`, {

          type: mimeType,

          lastModified: Date.now(),

        });



        addFiles([file]);

        const previewUrl = registerObjectUrl(blob);

        elements.audioPreview.src = previewUrl;

        elements.audioPreview.hidden = false;

        setMessage(elements.formMessage, "Audio agregado a los archivos seleccionados.");

      }



      state.audioChunks = [];

      state.audioRecorder = null;

      stopStream(state.audioStream);

      state.audioStream = null;

      setButtonDisabled(elements.startAudioButton, false);

      setButtonDisabled(elements.stopAudioButton, true);

      elements.audioStatusIndicator.classList.remove("is-recording");

      elements.audioStatusText.textContent = "Grabación terminada";
      closeAudioWidgetOverlay();
      maybeOpenNewMemoryComposerOverlay();

    });



    state.audioRecorder.start();

    setButtonDisabled(elements.startAudioButton, true);

    setButtonDisabled(elements.stopAudioButton, false);

    elements.audioStatusIndicator.classList.add("is-recording");

    elements.audioStatusText.textContent = "Grabando audio...";

    setMessage(elements.formMessage, "");

  } catch (error) {

    console.error("No se pudo iniciar la grabación de audio:", error);

    stopStream(state.audioStream);

    state.audioStream = null;
    closeAudioWidgetOverlay();

    const microphoneMessage = error?.name === "NotAllowedError"
      ? "El navegador bloqueó el acceso al micrófono. Permití el permiso de micrófono para este sitio y volvé a intentarlo."
      : error?.name === "NotFoundError"
        ? "No encontramos un micrófono disponible en este dispositivo."
        : error?.name === "NotReadableError"
          ? "El micrófono está siendo utilizado por otra aplicación o no pudo iniciarse. Cerrá otras aplicaciones que lo usen y volvé a intentar."
          : "No pudimos iniciar el micrófono. Comprobá los permisos del navegador y que el dispositivo esté disponible.";
    setMessage(elements.formMessage, microphoneMessage, "error");

  }

}



function stopAudioRecording() {

  if (state.audioRecorder && state.audioRecorder.state !== "inactive") {

    state.audioRecorder.stop();

  } else {

    stopStream(state.audioStream);

    state.audioStream = null;

    setButtonDisabled(elements.startAudioButton, false);

    setButtonDisabled(elements.stopAudioButton, true);

  }

}



elements.startAudioButton?.addEventListener("click", startAudioRecording);

elements.stopAudioButton?.addEventListener("click", stopAudioRecording);
elements.closeAudioWidgetButton?.addEventListener("click", () => {
  if (state.audioRecorder && state.audioRecorder.state !== "inactive") {
    stopAudioRecording();
    return;
  }
  closeAudioWidgetOverlay();
});



// ---------- Carpetas (sin categorías) ----------

// Busca cada palabra por separado, sin exigir que estén pegadas en el título o la descripción.
function containsSearchTerms(text, query) {
  const normalizedText = String(text || "").toLocaleLowerCase("es-AR");
  const terms = String(query || "").toLocaleLowerCase("es-AR").split(/\s+/).filter(Boolean);
  return terms.every((term) => normalizedText.includes(term));
}

function refreshFolderOptions() {
  const selected = elements.memoryFolder?.value || "";
  if (elements.memoryFolder) {
    elements.memoryFolder.replaceChildren(new Option("Archivos sin carpeta asignada", ""));
    state.folders.forEach((folder) => elements.memoryFolder.add(new Option(folder.title, folder.id)));
    elements.memoryFolder.value = [...elements.memoryFolder.options].some((option) => option.value === selected) ? selected : "";
  }

  if (elements.bulkMoveFolder) {
    const bulkSelected = elements.bulkMoveFolder.value || "";
    elements.bulkMoveFolder.replaceChildren(new Option("Archivos sin carpeta asignada", ""));
    state.folders.forEach((folder) => elements.bulkMoveFolder.add(new Option(folder.title, folder.id)));
    elements.bulkMoveFolder.value = [...elements.bulkMoveFolder.options].some((option) => option.value === bulkSelected) ? bulkSelected : "";
  }
}

function getFolderAppearancePayload() {
  const selection = elements.folderCoverMemory?.value || "";
  const editingFolder = state.folders.find((folder) => folder.id === state.editingFolderId);
  return {
    icon: elements.folderIcon?.value || "🖼️",
    color: elements.folderColor?.value || "",
    coverMemoryId: selection && !["__device__", "__stored__"].includes(selection) ? selection : "",
    coverDriveFileId: selection === "__stored__" ? (editingFolder?.coverDriveFileId || "") : "",
    coverPositionX: state.folderCoverPositionX,
    coverPositionY: state.folderCoverPositionY,
    coverCollage: state.pendingFolderCoverFile && state.pendingFolderCoverCollage
      ? state.pendingFolderCoverCollage
      : (selection === "__stored__" ? (editingFolder?.coverCollage || null) : null),
  };
}

function updateFolderCoverOptionLabel() {
  const icon = elements.folderIcon?.value || "🖼️";
  const iconOption = [...(elements.folderCoverMemory?.options || [])].find((option) => option.value === "");
  if (iconOption) iconOption.textContent = `Usar icono seleccionado: ${icon}`;
}

function updateFolderIconControl() {
  if (!elements.folderIcon) return;
  const selection = elements.folderCoverMemory?.value || "";
  elements.folderIcon.disabled = Boolean(selection);
  elements.folderIcon.setAttribute("aria-disabled", String(Boolean(selection)));
  updateFolderCoverOptionLabel();
}

function setFolderCoverPosition(x = 50, y = 50) {
  state.folderCoverPositionX = Math.max(0, Math.min(100, Number.isFinite(Number(x)) ? Number(x) : 50));
  state.folderCoverPositionY = Math.max(0, Math.min(100, Number.isFinite(Number(y)) ? Number(y) : 50));
  if (elements.folderCoverPreviewImage) {
    elements.folderCoverPreviewImage.style.objectPosition = `${state.folderCoverPositionX}% ${state.folderCoverPositionY}%`;
  }
}

function resetFolderCoverPosition() {
  setFolderCoverPosition(50, 50);
}

function clearPendingFolderCover() {
  state.folderCoverCollageMode = false;
  state.folderCoverCollagePreviewMode = false;
  state.folderCoverCollageSelection.clear();
  state.folderCoverCollageImages = [];
  state.folderCoverCollageTransforms.clear();
  if (elements.folderCoverCollageEditGrid) elements.folderCoverCollageEditGrid.replaceChildren();
  updateFolderCoverCollageControls();
  if (state.pendingFolderCoverPreviewUrl) {
    URL.revokeObjectURL(state.pendingFolderCoverPreviewUrl);
    state.pendingFolderCoverPreviewUrl = "";
  }
  state.pendingFolderCoverFile = null;
  state.pendingFolderCoverCollage = null;
  if (elements.folderCoverFileName) elements.folderCoverFileName.textContent = "";
  if (elements.folderCoverPreviewImage) elements.folderCoverPreviewImage.removeAttribute("src");
  if (elements.folderCoverPreview) elements.folderCoverPreview.hidden = true;
  if (elements.folderCoverFile) elements.folderCoverFile.value = "";
}

function showFolderCoverPreview(source, name) {
  if (!source || !elements.folderCoverPreviewImage || !elements.folderCoverPreview) return;
  elements.folderCoverPreviewImage.src = source;
  elements.folderCoverPreviewImage.style.objectPosition = `${state.folderCoverPositionX}% ${state.folderCoverPositionY}%`;
  if (elements.folderCoverFileName) elements.folderCoverFileName.textContent = name || "Fotografía seleccionada";
  elements.folderCoverPreview.hidden = false;
}

function setFolderCoverGalleryOpen(open) {
  if (!elements.folderCoverGallery) return;
  const isOpen = Boolean(open);
  elements.folderCoverGallery.hidden = !isOpen;
  elements.folderCoverGalleryToggle?.setAttribute("aria-expanded", String(isOpen));
  if (elements.folderCoverGalleryToggle) {
    elements.folderCoverGalleryToggle.textContent = isOpen ? "Ocultar fotografías guardadas" : "Elegir o cambiar foto ya guardada…";
  }
  if (isOpen) {
    refreshFolderCoverGalleryFolders();
    renderFolderCoverGallery();
  } else {
    state.folderCoverCollageMode = false;
    state.folderCoverCollageSelection.clear();
    updateFolderCoverCollageControls();
    if (state.folderCoverGalleryObserver) {
    state.folderCoverGalleryObserver.disconnect();
    state.folderCoverGalleryObserver = null;
    }
  }
}

function updateFolderCoverCollageControls() {
  const mode = state.folderCoverCollageMode;
  const preview = state.folderCoverCollagePreviewMode;
  if (elements.folderCoverCollageDialogTitle) {
    elements.folderCoverCollageDialogTitle.textContent = preview ? "Acomodá cada fotografía" : "Elegí las fotografías";
  }
  if (elements.folderCoverCollageDialogDescription) {
    elements.folderCoverCollageDialogDescription.textContent = preview
      ? "Arrastrá cada foto para moverla. Pellizcá con dos dedos para acercar o alejar sin modificar las demás."
      : "Elegí una carpeta y seleccioná entre 2 y 4 fotos. Después vas a ajustar el encuadre de cada una.";
  }
  if (elements.folderCoverCollageMode) elements.folderCoverCollageMode.hidden = mode;
  if (elements.folderCoverCollageActions) elements.folderCoverCollageActions.hidden = !mode;
  if (elements.folderCoverCollageCount) {
    const count = state.folderCoverCollageSelection.size;
    elements.folderCoverCollageCount.textContent = preview
      ? "Ajustá cada fotografía a tu gusto"
      : `${count} de 4 fotos seleccionadas`;
  }
  if (elements.folderCoverCollageCreate) {
    elements.folderCoverCollageCreate.hidden = preview;
    elements.folderCoverCollageCreate.textContent = "Vista previa y ajustar";
    elements.folderCoverCollageCreate.disabled = state.folderCoverCollageBusy || state.folderCoverCollageSelection.size < 2 || state.folderCoverCollageSelection.size > 4;
  }
  if (elements.folderCoverCollageBack) {
    elements.folderCoverCollageBack.hidden = !preview;
    elements.folderCoverCollageBack.disabled = state.folderCoverCollageBusy;
  }
  if (elements.folderCoverCollageApply) {
    elements.folderCoverCollageApply.hidden = !preview;
    elements.folderCoverCollageApply.disabled = state.folderCoverCollageBusy;
  }
  if (elements.folderCoverCollageCancel) elements.folderCoverCollageCancel.disabled = state.folderCoverCollageBusy;
  if (elements.folderCoverGalleryList) elements.folderCoverGalleryList.inert = state.folderCoverCollageBusy || preview;
  if (elements.folderCoverCollageEditor) elements.folderCoverCollageEditor.hidden = !preview;
  if (elements.folderCoverGallery) elements.folderCoverGallery.hidden = preview;
}

function moveFolderCoverCollageNodesIntoDialog() {
  const gallery = elements.folderCoverGallery;
  const actions = elements.folderCoverCollageActions;
  const dialogBody = elements.folderCoverCollageDialogBody;
  const dialogFooter = elements.folderCoverCollageDialogFooter;
  const dialog = elements.folderCoverCollageDialog;
  if (!gallery || !actions || !dialogBody || !dialogFooter || !dialog) return false;

  if (!state.folderCoverCollageDialogPlaceholder && dialog.parentNode !== document.body && dialog.parentNode) {
    state.folderCoverCollageDialogPlaceholder = document.createComment("folder-cover-collage-dialog-position");
    dialog.parentNode.insertBefore(state.folderCoverCollageDialogPlaceholder, dialog);
  }
  if (dialog.parentNode !== document.body) document.body.append(dialog);

  if (!state.folderCoverGalleryPlaceholder && gallery.parentNode) {
    state.folderCoverGalleryPlaceholder = document.createComment("folder-cover-gallery-position");
    gallery.parentNode.insertBefore(state.folderCoverGalleryPlaceholder, gallery);
  }
  if (!state.folderCoverCollageActionsPlaceholder && actions.parentNode) {
    state.folderCoverCollageActionsPlaceholder = document.createComment("folder-cover-collage-actions-position");
    actions.parentNode.insertBefore(state.folderCoverCollageActionsPlaceholder, actions);
  }

  dialogBody.append(gallery);
  dialogFooter.append(actions);
  gallery.hidden = false;
  return true;
}

function restoreFolderCoverCollageNodes() {
  const gallery = elements.folderCoverGallery;
  const actions = elements.folderCoverCollageActions;
  const galleryPlaceholder = state.folderCoverGalleryPlaceholder;
  const actionsPlaceholder = state.folderCoverCollageActionsPlaceholder;

  if (gallery && galleryPlaceholder?.parentNode) {
    galleryPlaceholder.parentNode.insertBefore(gallery, galleryPlaceholder);
    galleryPlaceholder.remove();
  }
  if (actions && actionsPlaceholder?.parentNode) {
    actionsPlaceholder.parentNode.insertBefore(actions, actionsPlaceholder);
    actionsPlaceholder.remove();
  }
  const dialog = elements.folderCoverCollageDialog;
  const dialogPlaceholder = state.folderCoverCollageDialogPlaceholder;
  if (dialog && dialogPlaceholder?.parentNode) {
    dialogPlaceholder.parentNode.insertBefore(dialog, dialogPlaceholder);
    dialogPlaceholder.remove();
  }

  state.folderCoverGalleryPlaceholder = null;
  state.folderCoverCollageActionsPlaceholder = null;
  state.folderCoverCollageDialogPlaceholder = null;
}

function closeFolderCoverCollageDialog({ keepGalleryOpen = true } = {}) {
  if (elements.folderCoverCollageDialog?.open) elements.folderCoverCollageDialog.close();
  restoreFolderCoverCollageNodes();
  state.folderCoverCollageMode = false;
  state.folderCoverCollagePreviewMode = false;
  state.folderCoverCollageBusy = false;
  state.folderCoverCollageSelection.clear();
  state.folderCoverCollageImages = [];
  state.folderCoverCollageTransforms.clear();
  if (elements.folderCoverCollageEditGrid) elements.folderCoverCollageEditGrid.replaceChildren();
  if (elements.folderCoverCollageDialogStatus) {
    elements.folderCoverCollageDialogStatus.hidden = true;
    elements.folderCoverCollageDialogStatus.textContent = "";
  }
  elements.folderCoverCollageDialog?.classList.remove("is-processing");
  if (elements.folderCoverGalleryList) elements.folderCoverGalleryList.inert = false;
  updateFolderCoverCollageControls();
  setFolderCoverGalleryOpen(Boolean(keepGalleryOpen));
}

function startFolderCoverCollageMode() {
  if (!elements.folderCoverCollageDialog || typeof elements.folderCoverCollageDialog.showModal !== "function") {
    showFavoriteToast("Este navegador no permite abrir el selector de collage. Actualizá el navegador e intentá nuevamente.", true);
    return;
  }
  if (elements.folderCoverGallery?.hidden) setFolderCoverGalleryOpen(true);

  state.folderCoverCollageMode = true;
  state.folderCoverCollagePreviewMode = false;
  state.folderCoverCollageBusy = false;
  state.folderCoverCollageSelection.clear();
  state.folderCoverCollageTransforms.clear();

  // Si la carpeta ya tiene un collage creado con encuadres editables,
  // recuperar sus fotografías y posiciones para poder modificarlo.
  const currentFolder = state.folders.find((folder) => folder.id === state.editingFolderId);
  const savedLayout = state.pendingFolderCoverCollage || currentFolder?.coverCollage || null;
  if (Array.isArray(savedLayout?.items)) {
    let sourceFolderId = null;
    savedLayout.items.forEach((item) => {
      const memory = state.memories.find((entry) => entry.id === item.memoryId && entry.mediaType === "image");
      if (!memory || state.folderCoverCollageSelection.size >= 4) return;
      state.folderCoverCollageSelection.add(memory.id);
      state.folderCoverCollageTransforms.set(memory.id, normalizeFolderCollageTransform(item));
      if (sourceFolderId === null) sourceFolderId = memory.folderId || "__unassigned__";
    });
    if (sourceFolderId && elements.folderCoverFolder) {
      elements.folderCoverFolder.value = sourceFolderId;
    }
  }

  updateFolderCoverCollageControls();
  renderFolderCoverGallery();
  if (elements.folderCoverGalleryEmpty) {
    elements.folderCoverGalleryEmpty.hidden = false;
    elements.folderCoverGalleryEmpty.textContent = elements.folderCoverFolder?.value
      ? "Elegí entre 2 y 4 fotografías. Después vas a poder ajustar cada encuadre por separado."
      : "Primero elegí una carpeta; después vas a poder seleccionar entre 2 y 4 fotografías.";
  }

  if (!moveFolderCoverCollageNodesIntoDialog()) {
    state.folderCoverCollageMode = false;
    updateFolderCoverCollageControls();
    showFavoriteToast("No pudimos abrir el selector de collage. Cerrá la personalización y volvé a intentarlo.", true);
    return;
  }

  if (elements.folderCoverCollageDialogStatus) {
    elements.folderCoverCollageDialogStatus.hidden = true;
    elements.folderCoverCollageDialogStatus.textContent = "";
  }
  try {
    if (!elements.folderCoverCollageDialog.open) elements.folderCoverCollageDialog.showModal();
    window.requestAnimationFrame(() => elements.folderCoverFolder?.focus({ preventScroll: true }));
  } catch (error) {
    console.error("No se pudo abrir el selector de collage:", error);
    closeFolderCoverCollageDialog({ keepGalleryOpen: true });
    showFavoriteToast("No pudimos abrir el selector de collage. Volvé a intentarlo.", true);
  }
}

function cancelFolderCoverCollageMode() {
  closeFolderCoverCollageDialog({ keepGalleryOpen: true });
  renderFolderCoverGallery();
}

function toggleFolderCoverCollagePhoto(memory) {
  if (!state.folderCoverCollageMode || !memory?.id) return;
  if (state.folderCoverCollageSelection.has(memory.id)) {
    state.folderCoverCollageSelection.delete(memory.id);
  } else if (state.folderCoverCollageSelection.size < 4) {
    state.folderCoverCollageSelection.add(memory.id);
  } else {
    showFavoriteToast("Podés elegir hasta cuatro fotografías para el collage.", true);
    return;
  }
  updateFolderCoverCollageControls();
  renderFolderCoverGallery();
}

function loadImageForCollage(url) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("No se pudo preparar una de las fotografías del collage."));
    image.src = url;
  });
}

// Para editar encuadres con zoom se prefiere la versión optimizada o el original,
// no la miniatura pequeña que utiliza la galería para cargar rápido.
async function ensureFolderCollageEditorImage(memory) {
  if (!memory?.driveFileId) throw new Error("No encontramos el archivo original de esta fotografía.");
  if (memory.optimizedUrl) return memory.optimizedUrl;

  if (memory.optimizedDriveFileId) {
    const cachedOptimizedUrl = await getCachedImageObjectUrl(getOptimizedCacheKey(memory));
    if (cachedOptimizedUrl) {
      memory.optimizedUrl = cachedOptimizedUrl;
      return cachedOptimizedUrl;
    }

    try {
      const result = await callDriveBridge("get-optimized-media", { fileId: memory.driveFileId });
      if (result?.dataUrl) {
        const optimizedBlob = await dataUrlToBlob(result.dataUrl);
        const optimizedUrl = await cacheImageBlobAndGetUrl(getOptimizedCacheKey(memory), optimizedBlob);
        if (optimizedUrl) {
          memory.optimizedUrl = optimizedUrl;
          return optimizedUrl;
        }
      }
    } catch (error) {
      console.warn("No se pudo recuperar la versión optimizada para el collage; se intentará con el original.", error);
    }
  }

  const existingOriginalUrl = memory.originalUrl || memory.fileUrl || "";
  if (existingOriginalUrl) return existingOriginalUrl;

  const originalBlob = await getOriginalBlobForMemory(memory);
  if (!(originalBlob instanceof Blob) || originalBlob.size <= 0) {
    throw new Error(`No pudimos recuperar la fotografía original «${memory.fileName || "sin nombre"}».`);
  }
  const originalUrl = originalBlob.size <= MAX_OPTIMIZED_IMAGE_BYTES
    ? await cacheImageBlobAndGetUrl(`original:${memory.driveFileId}`, originalBlob)
    : registerObjectUrl(originalBlob);
  if (!originalUrl) throw new Error("No pudimos preparar una versión de buena calidad para el collage.");
  memory.originalUrl = originalUrl;

  if (!memory.optimizedDriveFileId) {
    void ensureOptimizedCopyForLegacyMemory(memory, originalBlob);
  }
  return originalUrl;
}

function normalizeFolderCollageTransform(value = {}) {
  const zoom = Number(value.zoom);
  const offsetX = Number(value.offsetX);
  const offsetY = Number(value.offsetY);
  return {
    zoom: Number.isFinite(zoom) ? Math.max(1, Math.min(4, zoom)) : 1,
    offsetX: Number.isFinite(offsetX) ? Math.max(0, Math.min(1, offsetX)) : 0.5,
    offsetY: Number.isFinite(offsetY) ? Math.max(0, Math.min(1, offsetY)) : 0.5,
  };
}

function drawCollageImage(context, image, cell, transform = {}) {
  const crop = normalizeFolderCollageTransform(transform);
  const scale = Math.max(cell.width / image.naturalWidth, cell.height / image.naturalHeight) * crop.zoom;
  const width = image.naturalWidth * scale;
  const height = image.naturalHeight * scale;
  const extraX = Math.max(0, width - cell.width);
  const extraY = Math.max(0, height - cell.height);
  const x = cell.x - extraX * crop.offsetX;
  const y = cell.y - extraY * crop.offsetY;
  context.save();
  context.beginPath();
  context.rect(cell.x, cell.y, cell.width, cell.height);
  context.clip();
  context.drawImage(image, x, y, width, height);
  context.restore();
}

function getFolderCollageCells(count, width, height, gap = 10) {
  if (count === 2) {
    const cellWidth = (width - gap) / 2;
    return [
      { x: 0, y: 0, width: cellWidth, height },
      { x: cellWidth + gap, y: 0, width: cellWidth, height },
    ];
  }
  if (count === 3) {
    const leftWidth = (width - gap) * 0.58;
    const rightWidth = width - gap - leftWidth;
    const halfHeight = (height - gap) / 2;
    return [
      { x: 0, y: 0, width: leftWidth, height },
      { x: leftWidth + gap, y: 0, width: rightWidth, height: halfHeight },
      { x: leftWidth + gap, y: halfHeight + gap, width: rightWidth, height: halfHeight },
    ];
  }
  const cellWidth = (width - gap) / 2;
  const cellHeight = (height - gap) / 2;
  return [
    { x: 0, y: 0, width: cellWidth, height: cellHeight },
    { x: cellWidth + gap, y: 0, width: cellWidth, height: cellHeight },
    { x: 0, y: cellHeight + gap, width: cellWidth, height: cellHeight },
    { x: cellWidth + gap, y: cellHeight + gap, width: cellWidth, height: cellHeight },
  ];
}

function getFolderCollagePreviewCells(count) {
  return getFolderCollageCells(count, 1200, 800, 12);
}

function getFolderCollageItem(index) {
  return state.folderCoverCollageImages[index] || null;
}

function getFolderCollageTransform(memoryId) {
  if (!state.folderCoverCollageTransforms.has(memoryId)) {
    state.folderCoverCollageTransforms.set(memoryId, normalizeFolderCollageTransform());
  }
  return state.folderCoverCollageTransforms.get(memoryId);
}

function getFolderCollageCellMetrics(index, zoomOverride = null) {
  const item = getFolderCollageItem(index);
  const cell = elements.folderCoverCollageEditGrid?.querySelector(`[data-collage-index="${index}"]`);
  if (!item?.image || !cell) return null;
  const rect = cell.getBoundingClientRect();
  if (!rect.width || !rect.height) return null;
  const transform = getFolderCollageTransform(item.memory.id);
  const zoom = zoomOverride === null ? transform.zoom : zoomOverride;
  const baseScale = Math.max(rect.width / item.image.naturalWidth, rect.height / item.image.naturalHeight);
  const scale = baseScale * zoom;
  const width = item.image.naturalWidth * scale;
  const height = item.image.naturalHeight * scale;
  return {
    rect,
    width,
    height,
    extraX: Math.max(0, width - rect.width),
    extraY: Math.max(0, height - rect.height),
  };
}

function renderFolderCollageEditorCell(index) {
  const item = getFolderCollageItem(index);
  const cell = elements.folderCoverCollageEditGrid?.querySelector(`[data-collage-index="${index}"]`);
  if (!item?.image || !cell) return;
  const metrics = getFolderCollageCellMetrics(index);
  if (!metrics) return;
  const transform = getFolderCollageTransform(item.memory.id);
  const image = cell.querySelector("img");
  if (!image) return;
  image.style.width = `${metrics.width}px`;
  image.style.height = `${metrics.height}px`;
  image.style.left = `${-metrics.extraX * transform.offsetX}px`;
  image.style.top = `${-metrics.extraY * transform.offsetY}px`;
  cell.classList.toggle("is-active", state.folderCoverCollageActiveIndex === index);
  cell.setAttribute("aria-pressed", String(state.folderCoverCollageActiveIndex === index));
}

function renderFolderCollageEditorCells() {
  state.folderCoverCollageImages.forEach((_, index) => renderFolderCollageEditorCell(index));
  const item = getFolderCollageItem(state.folderCoverCollageActiveIndex);
  if (elements.folderCoverCollageActiveLabel && item) {
    const name = item.memory.fileName || item.memory.description || `Fotografía ${state.folderCoverCollageActiveIndex + 1}`;
    elements.folderCoverCollageActiveLabel.textContent = `Foto ${state.folderCoverCollageActiveIndex + 1} de ${state.folderCoverCollageImages.length}: ${name}`;
  }
}

function setActiveFolderCollageCell(index) {
  if (index < 0 || index >= state.folderCoverCollageImages.length) return;
  state.folderCoverCollageActiveIndex = index;
  renderFolderCollageEditorCells();
}

function getFolderCollageAnchor(index, clientX, clientY) {
  const item = getFolderCollageItem(index);
  const metrics = getFolderCollageCellMetrics(index);
  if (!item || !metrics) return { x: 0.5, y: 0.5 };
  const transform = getFolderCollageTransform(item.memory.id);
  const imageLeft = metrics.rect.left - metrics.extraX * transform.offsetX;
  const imageTop = metrics.rect.top - metrics.extraY * transform.offsetY;
  return {
    x: Math.max(0, Math.min(1, (clientX - imageLeft) / metrics.width)),
    y: Math.max(0, Math.min(1, (clientY - imageTop) / metrics.height)),
  };
}

function applyFolderCollageZoomAt(index, zoom, anchor, clientX, clientY) {
  const item = getFolderCollageItem(index);
  if (!item) return;
  const nextZoom = Math.max(1, Math.min(4, Number(zoom) || 1));
  const metrics = getFolderCollageCellMetrics(index, nextZoom);
  if (!metrics) return;
  const transform = getFolderCollageTransform(item.memory.id);
  transform.zoom = nextZoom;
  transform.offsetX = metrics.extraX > 0
    ? Math.max(0, Math.min(1, (anchor.x * metrics.width - (clientX - metrics.rect.left)) / metrics.extraX))
    : 0.5;
  transform.offsetY = metrics.extraY > 0
    ? Math.max(0, Math.min(1, (anchor.y * metrics.height - (clientY - metrics.rect.top)) / metrics.extraY))
    : 0.5;
  renderFolderCollageEditorCell(index);
}

function resetFolderCollageTransform(index) {
  const item = getFolderCollageItem(index);
  if (!item) return;
  state.folderCoverCollageTransforms.set(item.memory.id, normalizeFolderCollageTransform());
  setActiveFolderCollageCell(index);
}

function handleFolderCollageCellPointerDown(event, index, cell) {
  if (state.folderCoverCollageBusy || !state.folderCoverCollagePreviewMode) return;
  if (event.pointerType === "mouse" && event.button !== 0) return;
  event.preventDefault();
  setActiveFolderCollageCell(index);
  try { cell.setPointerCapture(event.pointerId); } catch (_) { /* captura opcional */ }

  const pointers = cell._collagePointers || (cell._collagePointers = new Map());
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

  if (pointers.size >= 2) {
    const firstTwo = [...pointers.entries()].slice(0, 2);
    const a = firstTwo[0][1];
    const b = firstTwo[1][1];
    const midpoint = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    const item = getFolderCollageItem(index);
    const transform = getFolderCollageTransform(item.memory.id);
    cell._collageGesture = {
      type: "pinch",
      pointerIds: firstTwo.map(([id]) => id),
      startDistance: Math.max(1, Math.hypot(b.x - a.x, b.y - a.y)),
      startZoom: transform.zoom,
      anchor: getFolderCollageAnchor(index, midpoint.x, midpoint.y),
    };
  } else {
    cell._collageGesture = { type: "pan", pointerId: event.pointerId, lastX: event.clientX, lastY: event.clientY };
  }

}

function handleFolderCollageCellPointerMove(event, index, cell) {
  const pointers = cell._collagePointers;
  const gesture = cell._collageGesture;
  if (!pointers?.has(event.pointerId) || !gesture) return;
  event.preventDefault();
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

  if (gesture.type === "pinch" && gesture.pointerIds.every((id) => pointers.has(id))) {
    const a = pointers.get(gesture.pointerIds[0]);
    const b = pointers.get(gesture.pointerIds[1]);
    const distance = Math.max(1, Math.hypot(b.x - a.x, b.y - a.y));
    const midpoint = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    const nextZoom = gesture.startZoom * (distance / gesture.startDistance);
    applyFolderCollageZoomAt(index, nextZoom, gesture.anchor, midpoint.x, midpoint.y);
    return;
  }

  if (gesture.type === "pan" && gesture.pointerId === event.pointerId) {
    const item = getFolderCollageItem(index);
    const metrics = getFolderCollageCellMetrics(index);
    if (!item || !metrics) return;
    const transform = getFolderCollageTransform(item.memory.id);
    const deltaX = event.clientX - gesture.lastX;
    const deltaY = event.clientY - gesture.lastY;
    if (metrics.extraX > 0) transform.offsetX = Math.max(0, Math.min(1, transform.offsetX - deltaX / metrics.extraX));
    if (metrics.extraY > 0) transform.offsetY = Math.max(0, Math.min(1, transform.offsetY - deltaY / metrics.extraY));
    gesture.lastX = event.clientX;
    gesture.lastY = event.clientY;
    renderFolderCollageEditorCell(index);
  }
}

function handleFolderCollageCellPointerEnd(event, index, cell) {
  const pointers = cell._collagePointers;
  if (!pointers?.has(event.pointerId)) return;
  pointers.delete(event.pointerId);
  if (pointers.size === 1) {
    const [pointerId, point] = [...pointers.entries()][0];
    cell._collageGesture = { type: "pan", pointerId, lastX: point.x, lastY: point.y };
  } else if (!pointers.size) {
    cell._collageGesture = null;
  }
}

function renderFolderCoverCollageEditor() {
  const grid = elements.folderCoverCollageEditGrid;
  if (!grid) return;
  grid.replaceChildren();
  const count = state.folderCoverCollageImages.length;
  grid.dataset.count = String(count);
  state.folderCoverCollageActiveIndex = Math.min(state.folderCoverCollageActiveIndex, Math.max(0, count - 1));

  state.folderCoverCollageImages.forEach((item, index) => {
    const cell = makeElement("div", "folder-cover-collage-edit-cell");
    cell.dataset.collageIndex = String(index);
    cell.tabIndex = 0;
    cell.setAttribute("role", "button");
    cell.setAttribute("aria-label", `Ajustar fotografía ${index + 1}: ${item.memory.fileName || "sin nombre"}. Arrastrá para mover y pellizcá para acercar.`);
    const image = document.createElement("img");
    image.src = item.previewUrl;
    image.alt = item.memory.fileName || `Fotografía ${index + 1}`;
    image.draggable = false;
    image.decoding = "async";
    cell.append(image);
    cell.addEventListener("pointerdown", (event) => handleFolderCollageCellPointerDown(event, index, cell));
    cell.addEventListener("pointermove", (event) => handleFolderCollageCellPointerMove(event, index, cell));
    cell.addEventListener("pointerup", (event) => handleFolderCollageCellPointerEnd(event, index, cell));
    cell.addEventListener("pointercancel", (event) => handleFolderCollageCellPointerEnd(event, index, cell));
    cell.addEventListener("lostpointercapture", (event) => handleFolderCollageCellPointerEnd(event, index, cell));
    cell.addEventListener("wheel", (event) => {
      event.preventDefault();
      setActiveFolderCollageCell(index);
      const itemAtCell = getFolderCollageItem(index);
      if (!itemAtCell) return;
      const transform = getFolderCollageTransform(itemAtCell.memory.id);
      const anchor = getFolderCollageAnchor(index, event.clientX, event.clientY);
      const factor = Math.exp(-Math.max(-500, Math.min(500, event.deltaY)) * 0.0015);
      applyFolderCollageZoomAt(index, transform.zoom * factor, anchor, event.clientX, event.clientY);
    }, { passive: false });
    cell.addEventListener("dblclick", (event) => {
      event.preventDefault();
      resetFolderCollageTransform(index);
    });
    cell.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        setActiveFolderCollageCell(index);
      }
    });
    grid.append(cell);
  });

  window.requestAnimationFrame(() => renderFolderCollageEditorCells());
}

function backFolderCoverCollageToSelection() {
  if (!state.folderCoverCollagePreviewMode || state.folderCoverCollageBusy) return;
  state.folderCoverCollagePreviewMode = false;
  if (elements.folderCoverCollageEditor) elements.folderCoverCollageEditor.hidden = true;
  if (elements.folderCoverGallery) elements.folderCoverGallery.hidden = false;
  if (elements.folderCoverCollageDialogStatus) {
    elements.folderCoverCollageDialogStatus.hidden = true;
    elements.folderCoverCollageDialogStatus.textContent = "";
  }
  updateFolderCoverCollageControls();
  renderFolderCoverGallery();
}

async function createFolderCoverCollage() {
  const ids = [...state.folderCoverCollageSelection];
  if (ids.length < 2 || ids.length > 4 || state.isSavingFolder || state.folderCoverCollageBusy) return;
  const selected = ids.map((id) => state.memories.find((memory) => memory.id === id)).filter(Boolean);
  if (selected.length !== ids.length || selected.some((memory) => memory.mediaType !== "image")) {
    if (elements.folderCoverCollageDialogStatus) {
      elements.folderCoverCollageDialogStatus.textContent = "Una de las fotografías ya no está disponible. Volvé a seleccionarlas.";
      elements.folderCoverCollageDialogStatus.hidden = false;
    }
    return;
  }

  state.folderCoverCollageBusy = true;
  if (elements.folderCoverCollageDialogStatus) {
    elements.folderCoverCollageDialogStatus.textContent = "Preparando las fotografías para que puedas acomodarlas…";
    elements.folderCoverCollageDialogStatus.hidden = false;
  }
  elements.folderCoverCollageDialog?.classList.add("is-processing");
  updateFolderCoverCollageControls();

  try {
    const images = [];
    for (let index = 0; index < selected.length; index += 1) {
      const memory = selected[index];
      if (elements.folderCoverCollageDialogStatus) {
        elements.folderCoverCollageDialogStatus.textContent = `Preparando la foto ${index + 1} de ${selected.length} en buena calidad…`;
      }
      const previewUrl = await ensureFolderCollageEditorImage(memory);
      if (!previewUrl) throw new Error(`No pudimos preparar «${memory.fileName || "una fotografía"}».`);
      images.push({ memory, previewUrl, image: await loadImageForCollage(previewUrl) });
      if (!state.folderCoverCollageTransforms.has(memory.id)) {
        state.folderCoverCollageTransforms.set(memory.id, normalizeFolderCollageTransform());
      }
    }

    state.folderCoverCollageImages = images;
    state.folderCoverCollagePreviewMode = true;
    if (elements.folderCoverGallery) elements.folderCoverGallery.hidden = true;
    if (elements.folderCoverCollageEditor) elements.folderCoverCollageEditor.hidden = false;
    if (elements.folderCoverCollageDialogStatus) {
      elements.folderCoverCollageDialogStatus.hidden = true;
      elements.folderCoverCollageDialogStatus.textContent = "";
    }
    renderFolderCoverCollageEditor();
    updateFolderCoverCollageControls();
  } catch (error) {
    console.error("No se pudo preparar la vista previa del collage:", error);
    const friendlyMessage = getFriendlyErrorMessage(error, { action: "create-folder-collage" });
    if (elements.folderCoverCollageDialogStatus) {
      elements.folderCoverCollageDialogStatus.textContent = friendlyMessage;
      elements.folderCoverCollageDialogStatus.hidden = false;
    }
    showFavoriteToast(friendlyMessage, true);
  } finally {
    state.folderCoverCollageBusy = false;
    elements.folderCoverCollageDialog?.classList.remove("is-processing");
    if (elements.folderCoverGalleryList) elements.folderCoverGalleryList.inert = false;
    updateFolderCoverCollageControls();
  }
}

async function applyFolderCoverCollage() {
  if (!state.folderCoverCollagePreviewMode || state.folderCoverCollageBusy) return;
  const images = state.folderCoverCollageImages;
  if (images.length < 2 || images.length > 4) return;
  state.folderCoverCollageBusy = true;
  if (elements.folderCoverCollageDialogStatus) {
    elements.folderCoverCollageDialogStatus.textContent = "Guardando los encuadres de nuestros momentos…";
    elements.folderCoverCollageDialogStatus.hidden = false;
  }
  elements.folderCoverCollageDialog?.classList.add("is-processing");
  updateFolderCoverCollageControls();

  try {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 800;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("El navegador no pudo preparar el collage.");
    context.fillStyle = "#f7f5f0";
    context.fillRect(0, 0, canvas.width, canvas.height);
    const cells = getFolderCollageCells(images.length, canvas.width, canvas.height, 12);
    images.forEach((item, index) => {
      drawCollageImage(context, item.image, cells[index], getFolderCollageTransform(item.memory.id));
    });

    let blob = await canvasToBlob(canvas, "image/webp", 0.9);
    let extension = "webp";
    if (blob.size > MAX_FOLDER_COVER_BYTES || !blob.type.includes("webp")) {
      blob = await canvasToBlob(canvas, "image/jpeg", 0.82);
      extension = "jpg";
    }
    if (blob.size > MAX_FOLDER_COVER_BYTES) throw new Error("El collage quedó demasiado pesado. Elegí otras fotografías e intentá nuevamente.");

    const collageLayout = {
      version: 1,
      items: images.map((item) => ({
        memoryId: item.memory.id,
        ...normalizeFolderCollageTransform(getFolderCollageTransform(item.memory.id)),
      })),
    };

    closeFolderCoverCollageDialog({ keepGalleryOpen: false });
    clearPendingFolderCover();
    const fileName = `collage-recuerdos-${Date.now()}.${extension}`;
    state.pendingFolderCoverFile = new File([blob], fileName, { type: blob.type || "image/jpeg", lastModified: Date.now() });
    state.pendingFolderCoverCollage = collageLayout;
    state.pendingFolderCoverPreviewUrl = URL.createObjectURL(blob);
    if (elements.folderCoverMemory) elements.folderCoverMemory.value = "__device__";
    state.lastFolderCoverSelection = "__device__";
    updateFolderIconControl();
    setFolderCoverGalleryOpen(false);
    showFolderCoverPreview(state.pendingFolderCoverPreviewUrl, `Collage de ${images.length} fotografías`);
    if (elements.folderCoverFileName) elements.folderCoverFileName.textContent = `Collage de ${images.length} fotografías`;
    setFolderCoverPosition(50, 50);
    setMessage(elements.folderFormMessage, "¡Collage listo! Para aplicarlo, presioná «Guardar personalización».", "success");
    showFavoriteToast("¡Collage listo! ♥ Falta guardar la personalización para aplicarlo.");
  } catch (error) {
    console.error("No se pudo aplicar el collage de portada:", error);
    const friendlyMessage = getFriendlyErrorMessage(error, { action: "create-folder-collage" });
    if (elements.folderCoverCollageDialogStatus) {
      elements.folderCoverCollageDialogStatus.textContent = friendlyMessage;
      elements.folderCoverCollageDialogStatus.hidden = false;
    }
    showFavoriteToast(friendlyMessage, true);
  } finally {
    state.folderCoverCollageBusy = false;
    elements.folderCoverCollageDialog?.classList.remove("is-processing");
    updateFolderCoverCollageControls();
  }
}

function refreshFolderCoverGalleryFolders() {
  const select = elements.folderCoverFolder;
  if (!select) return;
  const previous = select.value || "";
  const selectedMemory = state.memories.find((memory) => memory.id === elements.folderCoverMemory?.value);
  select.replaceChildren(new Option("Elegí una carpeta…", ""));
  state.folders.forEach((folder) => select.add(new Option(folder.title, folder.id)));
  select.add(new Option("Archivos sin carpeta asignada", "__unassigned__"));

  const defaultFolder = selectedMemory
    ? (selectedMemory.folderId || "__unassigned__")
    : (state.editingFolderId || "");
  const desired = previous || defaultFolder;
  select.value = [...select.options].some((option) => option.value === desired) ? desired : "";
}

function renderFolderCoverGallery() {
  const list = elements.folderCoverGalleryList;
  const empty = elements.folderCoverGalleryEmpty;
  const folderId = elements.folderCoverFolder?.value || "";
  if (!list || !empty) return;

  if (state.folderCoverGalleryObserver) {
    state.folderCoverGalleryObserver.disconnect();
    state.folderCoverGalleryObserver = null;
  }
  list.replaceChildren();

  if (!folderId) {
    empty.hidden = false;
    empty.textContent = "Elegí una carpeta para ver únicamente sus fotografías.";
    return;
  }

  const photos = sortMemories(state.memories.filter((memory) =>
    memory.mediaType === "image" && memory.driveFileId &&
    (folderId === "__unassigned__" ? !memory.folderId : memory.folderId === folderId)
  ));

  if (!photos.length) {
    empty.hidden = false;
    empty.textContent = "Esta carpeta no tiene fotografías disponibles para usar como portada.";
    return;
  }

  empty.hidden = true;
  const selectedId = elements.folderCoverMemory?.value || "";
  const pendingLoads = [];

  photos.forEach((memory) => {
    const collageIndex = [...state.folderCoverCollageSelection].indexOf(memory.id);
    const isCollageSelected = collageIndex >= 0;
    const button = makeElement("button", `folder-cover-gallery-item${selectedId === memory.id ? " is-selected" : ""}${isCollageSelected ? " is-collage-selected" : ""}`);
    button.type = "button";
    button.dataset.memoryId = memory.id;
    button.setAttribute("aria-pressed", String(state.folderCoverCollageMode ? isCollageSelected : selectedId === memory.id));
    button.setAttribute("aria-label", state.folderCoverCollageMode
      ? `${isCollageSelected ? "Quitar" : "Agregar"} ${memory.fileName || memory.description || "fotografía"} ${state.folderCoverCollageSelection.size + (isCollageSelected ? 0 : 1)} de 4`
      : `Usar ${memory.fileName || memory.description || "fotografía"} como portada`);

    const thumbnail = document.createElement("img");
    thumbnail.className = "folder-cover-gallery-thumbnail";
    thumbnail.alt = "";
    thumbnail.loading = "lazy";
    thumbnail.decoding = "async";
    const immediateUrl = memory.thumbnailUrl || memory.optimizedUrl || memory.originalUrl || memory.fileUrl || "";
    if (immediateUrl) thumbnail.src = immediateUrl;
    else thumbnail.dataset.loadMemoryId = memory.id;

    const name = makeElement("span", "folder-cover-gallery-name", memory.fileName || memory.description || "Fotografía sin título");
    const date = makeElement("small", "folder-cover-gallery-date", memory.memoryDate || "");
    const text = makeElement("span", "folder-cover-gallery-text");
    text.append(name);
    if (date.textContent) text.append(date);
    button.append(thumbnail, text);
    if (state.folderCoverCollageMode) {
      const badge = makeElement("span", "folder-cover-collage-index", isCollageSelected ? String(collageIndex + 1) : "+");
      button.append(badge);
    }

    button.addEventListener("click", () => {
      if (state.folderCoverCollageMode) toggleFolderCoverCollagePhoto(memory);
      else selectExistingFolderCover(memory);
    });
    list.append(button);

    if (!immediateUrl) pendingLoads.push({ button, thumbnail, memory });
  });

  const loadThumbnail = ({ button, thumbnail, memory }) => {
    if (!button.isConnected || thumbnail.dataset.loading === "true") return;
    thumbnail.dataset.loading = "true";
    void ensurePhotoViewerPreview(memory).then((url) => {
      if (url && thumbnail.isConnected) thumbnail.src = url;
    }).catch((error) => {
      console.warn("No se pudo cargar la miniatura del selector de portadas:", error);
    }).finally(() => {
      delete thumbnail.dataset.loading;
    });
  };

  if ("IntersectionObserver" in window) {
    state.folderCoverGalleryObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const target = entry.target;
        observer.unobserve(target);
        const item = pendingLoads.find((candidate) => candidate.thumbnail === target);
        if (item) loadThumbnail(item);
      });
    }, { root: list, rootMargin: "100px" });
    pendingLoads.forEach(({ thumbnail }) => state.folderCoverGalleryObserver.observe(thumbnail));
  } else {
    pendingLoads.slice(0, 12).forEach(loadThumbnail);
  }
}

function addFolderCoverMemoryOption(memory) {
  const select = elements.folderCoverMemory;
  if (!select || !memory) return;
  let option = [...select.options].find((item) => item.value === memory.id);
  if (!option) {
    option = new Option(`Foto de la galería: ${memory.fileName || memory.description || "Fotografía"}`, memory.id);
    select.add(option);
  }
  select.value = memory.id;
}

async function showExistingMemoryCoverPreview(memory, { resetPosition = true } = {}) {
  if (!memory) return;
  const selectedId = memory.id;
  if (resetPosition) resetFolderCoverPosition();
  const immediateUrl = memory.thumbnailUrl || memory.optimizedUrl || memory.originalUrl || memory.fileUrl || "";
  if (immediateUrl) showFolderCoverPreview(immediateUrl, memory.fileName || memory.description || "Fotografía seleccionada");
  else {
    if (elements.folderCoverPreview) elements.folderCoverPreview.hidden = false;
    if (elements.folderCoverFileName) elements.folderCoverFileName.textContent = "Cargando vista previa…";
  }
  try {
    const url = await ensurePhotoViewerPreview(memory);
    if (url && elements.folderCoverMemory?.value === selectedId) {
      showFolderCoverPreview(url, memory.fileName || memory.description || "Fotografía seleccionada");
    }
  } catch (error) {
    console.warn("No se pudo preparar la vista previa de portada:", error);
    if (elements.folderCoverMemory?.value === selectedId && elements.folderCoverFileName) {
      elements.folderCoverFileName.textContent = "No pudimos mostrar la vista previa. Comprobá tu conexión y volvé a elegir la fotografía.";
    }
  }
}

async function showStoredFolderCoverPreview() {
  const folderId = state.editingFolderId;
  if (!folderId) return;
  const folder = state.folders.find((item) => item.id === folderId);
  if (!folder?.coverDriveFileId) return;
  const cached = state.folderCoverDataUrls.get(folderId);
  if (cached) {
    showFolderCoverPreview(cached, "Portada personalizada actual");
    return;
  }
  if (elements.folderCoverPreview) elements.folderCoverPreview.hidden = false;
  if (elements.folderCoverFileName) elements.folderCoverFileName.textContent = "Cargando portada actual…";
  try {
    const result = await callDriveBridge("get-folder-cover", { folderId });
    if (result?.dataUrl && elements.folderCoverMemory?.value === "__stored__") {
      state.folderCoverDataUrls.set(folderId, result.dataUrl);
      showFolderCoverPreview(result.dataUrl, "Portada personalizada actual");
    }
  } catch (error) {
    console.warn("No se pudo cargar la portada actual para recortarla:", error);
    if (elements.folderCoverMemory?.value === "__stored__" && elements.folderCoverFileName) {
      elements.folderCoverFileName.textContent = `No pudimos recuperar la portada actual. ${getFriendlyErrorMessage(error, { action: "get-folder-cover" })}`;
    }
  }
}

function restoreFolderCoverSelectionAfterPickerCancel() {
  if (!elements.folderCoverMemory) return;
  const previous = state.previousFolderCoverSelection || "";
  if (elements.folderCoverFile) elements.folderCoverFile.value = "";
  elements.folderCoverMemory.value = previous;
  state.lastFolderCoverSelection = previous;
  state.previousFolderCoverSelection = "";
  updateFolderIconControl();
  if (previous === "__stored__") void showStoredFolderCoverPreview();
  else if (previous && !["__device__"].includes(previous)) {
    const memory = state.memories.find((item) => item.id === previous);
    if (memory) void showExistingMemoryCoverPreview(memory, { resetPosition: false });
  } else if (!previous) {
    clearPendingFolderCover();
    setFolderCoverGalleryOpen(false);
  }
}

function refreshFolderCoverOptions() {
  const select = elements.folderCoverMemory;
  if (!select) return;

  const currentFolder = state.folders.find((folder) => folder.id === state.editingFolderId);
  const selected = state.pendingFolderCoverFile
    ? "__device__"
    : (currentFolder?.coverDriveFileId ? "__stored__" : (currentFolder?.coverMemoryId || ""));

  select.replaceChildren();
  select.add(new Option(`Usar icono seleccionado: ${elements.folderIcon?.value || "🖼️"}`, ""));
  select.add(new Option("Elegir o cambiar una foto de tus recuerdos…", "__gallery__"));
  select.add(new Option("Elegir una foto de este dispositivo…", "__device__"));
  if (currentFolder?.coverDriveFileId) {
    select.add(new Option("Mantener foto personalizada actual", "__stored__"));
  }
  if (currentFolder?.coverMemoryId) {
    const currentMemory = state.memories.find((memory) => memory.id === currentFolder.coverMemoryId);
    if (currentMemory) addFolderCoverMemoryOption(currentMemory);
  }

  select.value = selected;
  state.lastFolderCoverSelection = select.value;
  updateFolderIconControl();
  updateFolderCoverCollageControls();

  if (elements.folderCoverFolder) {
    elements.folderCoverFolder.value = "";
    refreshFolderCoverGalleryFolders();
  }
  // Si ya hay una portada personalizada (incluido un collage), dejar a mano
  // la galería para poder reemplazarla o crear otro collage.
  setFolderCoverGalleryOpen(Boolean(currentFolder?.coverMemoryId || currentFolder?.coverDriveFileId));
}

function resetFolderForm() {
  clearPendingFolderCover();
  elements.folderForm?.reset();
  state.editingFolderId = null;
  state.previousFolderCoverSelection = "";
  state.lastFolderCoverSelection = "";
  resetFolderCoverPosition();
  if (elements.folderIcon) elements.folderIcon.value = "🖼️";
  if (elements.folderIcon) elements.folderIcon.disabled = false;
  if (elements.folderColor) elements.folderColor.value = "";
  if (elements.folderCoverMemory) elements.folderCoverMemory.value = "";
  if (elements.folderCoverFolder) elements.folderCoverFolder.value = "";
  if (elements.folderCoverGalleryList) elements.folderCoverGalleryList.replaceChildren();
  setFolderCoverGalleryOpen(false);
  if (elements.folderSubmitButton) elements.folderSubmitButton.textContent = "Crear carpeta";
  if (elements.folderAppearanceDetails) elements.folderAppearanceDetails.open = false;
  updateFolderCoverOptionLabel();
}

function openNewFolderForm() {
  resetFolderForm();
  refreshFolderCoverOptions();
  setMessage(elements.folderFormMessage, "");
  setFolderFormOpen(true, false);
  openFolderEditorOverlay("Creando una carpeta nueva…");
}

function editFolderAppearance(folderId) {
  const folder = state.folders.find((item) => item.id === folderId);
  if (!folder) return;
  clearPendingFolderCover();
  state.editingFolderId = folderId;
  elements.folderTitle.value = folder.title || "";
  if (elements.folderIcon) elements.folderIcon.value = folder.icon || "🖼️";
  if (elements.folderColor) elements.folderColor.value = folder.color || "";
  setFolderCoverPosition(folder.coverPositionX ?? 50, folder.coverPositionY ?? 50);
  refreshFolderCoverOptions();
  if (elements.folderCoverMemory) {
    elements.folderCoverMemory.value = folder.coverDriveFileId ? "__stored__" : (folder.coverMemoryId || "");
    state.lastFolderCoverSelection = elements.folderCoverMemory.value;
  }
  updateFolderIconControl();
  if (folder.coverMemoryId) {
    const memory = state.memories.find((item) => item.id === folder.coverMemoryId);
    if (memory) void showExistingMemoryCoverPreview(memory, { resetPosition: false });
  } else if (folder.coverDriveFileId) {
    void showStoredFolderCoverPreview();
  }
  if (elements.folderSubmitButton) elements.folderSubmitButton.textContent = "Guardar personalización";
  if (elements.folderAppearanceDetails) elements.folderAppearanceDetails.open = true;
  setMessage(elements.folderFormMessage, `Personalizando «${folder.title}». Podés cambiar también su nombre.`, "");
  setFolderFormOpen(true, false);
  openFolderEditorOverlay(`Personalizando «${folder.title}»…`);
}

function selectExistingFolderCover(memory) {
  if (!memory || memory.mediaType !== "image" || !memory.driveFileId) return;
  state.folderCoverCollageMode = false;
  state.folderCoverCollageSelection.clear();
  updateFolderCoverCollageControls();
  clearPendingFolderCover();
  addFolderCoverMemoryOption(memory);
  if (elements.folderCoverMemory) elements.folderCoverMemory.value = memory.id;
  state.lastFolderCoverSelection = memory.id;
  state.folderCoverPositionX = 50;
  state.folderCoverPositionY = 50;
  updateFolderIconControl();
  renderFolderCoverGallery();
  void showExistingMemoryCoverPreview(memory);
}

function handleFolderCoverCropPointerDown(event) {
  if (event.button !== undefined && event.button !== 0) return;
  const image = elements.folderCoverPreviewImage;
  const stage = elements.folderCoverCropper;
  if (!image?.complete || !image.naturalWidth || !stage) return;

  const rect = stage.getBoundingClientRect();
  const scale = Math.max(rect.width / image.naturalWidth, rect.height / image.naturalHeight);
  const overflowX = Math.max(0, image.naturalWidth * scale - rect.width);
  const overflowY = Math.max(0, image.naturalHeight * scale - rect.height);
  if (overflowX < 1 && overflowY < 1) return;

  state.folderCoverDrag = {
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    positionX: state.folderCoverPositionX,
    positionY: state.folderCoverPositionY,
    overflowX,
    overflowY,
  };
  stage.classList.add("is-dragging");
  stage.setPointerCapture?.(event.pointerId);
  event.preventDefault();
}

function handleFolderCoverCropPointerMove(event) {
  const drag = state.folderCoverDrag;
  if (!drag || drag.pointerId !== event.pointerId) return;
  const deltaX = event.clientX - drag.startX;
  const deltaY = event.clientY - drag.startY;
  const nextX = drag.overflowX > 0 ? drag.positionX - (deltaX / drag.overflowX) * 100 : drag.positionX;
  const nextY = drag.overflowY > 0 ? drag.positionY - (deltaY / drag.overflowY) * 100 : drag.positionY;
  setFolderCoverPosition(nextX, nextY);
  event.preventDefault();
}

function finishFolderCoverCropPointer(event) {
  if (state.folderCoverDrag?.pointerId !== event.pointerId) return;
  state.folderCoverDrag = null;
  elements.folderCoverCropper?.classList.remove("is-dragging");
}

async function createFolderCoverPayload(file) {
  if (!(file instanceof File) || !file.type.startsWith("image/")) {
    throw new Error("Elegí un archivo de imagen válido para la portada.");
  }
  if (file.size > 20 * 1024 * 1024) {
    throw new Error("La foto de portada supera los 20 MB. Elegí una imagen más liviana.");
  }

  let bitmap;
  let image;
  let width;
  let height;
  if (typeof createImageBitmap === "function") {
    bitmap = await createImageBitmap(file);
    image = bitmap;
    width = bitmap.width;
    height = bitmap.height;
  } else {
    const url = URL.createObjectURL(file);
    try {
      image = await new Promise((resolve, reject) => {
        const loaded = new Image();
        loaded.onload = () => resolve(loaded);
        loaded.onerror = () => reject(new Error("No se pudo leer la fotografía elegida."));
        loaded.src = url;
      });
      width = image.naturalWidth;
      height = image.naturalHeight;
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  try {
    if (!width || !height) throw new Error("La fotografía no tiene dimensiones válidas.");
    const maxDimension = 1400;
    const scale = Math.min(1, maxDimension / Math.max(width, height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    const context = canvas.getContext("2d", { alpha: false });
    if (!context) throw new Error("El navegador no pudo preparar la foto de portada.");
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);

    let blob = await canvasToBlob(canvas, "image/webp", 0.84);
    if (!blob.type || !blob.type.startsWith("image/")) {
      blob = await canvasToBlob(canvas, "image/jpeg", 0.84);
    }
    if (blob.size > 5 * 1024 * 1024) {
      blob = await canvasToBlob(canvas, "image/jpeg", 0.72);
    }
    if (blob.size > 5 * 1024 * 1024) throw new Error("No se pudo reducir la portada por debajo de 5 MB.");

    const extension = blob.type === "image/webp" ? ".webp" : (blob.type === "image/png" ? ".png" : ".jpg");
    const baseName = (file.name || "portada").replace(/\.[^.]+$/, "").slice(0, 120) || "portada";
    const optimizedFile = new File([blob], `${baseName}${extension}`, { type: blob.type || "image/jpeg" });
    return {
      name: optimizedFile.name,
      mimeType: optimizedFile.type,
      size: optimizedFile.size,
      base64: await fileToBase64(optimizedFile),
    };
  } finally {
    bitmap?.close?.();
  }
}

async function createFolder(event) {
  event.preventDefault();
  if (state.isSavingFolder) return;
  const title = elements.folderTitle.value.trim();
  const editingFolderId = state.editingFolderId;

  if (!state.backendReady) {
    setMessage(elements.folderFormMessage, "Todavía no hay conexión con Google Drive. No se guardaron los cambios.", "error");
    return;
  }
  if (!title) {
    setMessage(elements.folderFormMessage, "Ingresá un nombre para la carpeta.", "error");
    elements.folderTitle.focus();
    return;
  }
  if (state.folders.some((folder) => folder.id !== editingFolderId && String(folder.title || "").toLocaleLowerCase("es-AR") === title.toLocaleLowerCase("es-AR"))) {
    setMessage(elements.folderFormMessage, "Ya existe una carpeta con ese nombre.", "error");
    return;
  }
  if (elements.folderCoverMemory?.value === "__device__" && !state.pendingFolderCoverFile) {
    setMessage(elements.folderFormMessage, "Seleccioná una fotografía de tu dispositivo o elegí otra opción de portada.", "error");
    return;
  }

  closeFolderEditorOverlay();
  state.isSavingFolder = true;
  const submitButton = elements.folderSubmitButton;
  if (submitButton) submitButton.disabled = true;
  const stopLoading = beginGlobalLoading(editingFolderId ? "Guardando personalización de la carpeta…" : "Creando carpeta…");
  let savedFolderId = "";
  let shouldScrollToFolder = false;

  try {
    const appearance = getFolderAppearancePayload();
    if (state.pendingFolderCoverFile) {
      setMessage(elements.folderFormMessage, "Preparando la foto de portada…");
      appearance.coverFile = await createFolderCoverPayload(state.pendingFolderCoverFile);
      appearance.coverMemoryId = "";
      appearance.coverDriveFileId = "";
    }

    if (editingFolderId) {
      setMessage(elements.folderFormMessage, "Guardando personalización de la carpeta…");
      const updated = await callDriveBridge("update-folder", { id: editingFolderId, title, ...appearance });
      state.folders = state.folders.map((folder) => folder.id === editingFolderId ? { ...folder, ...updated } : folder);
      state.folderCoverDataUrls.delete(editingFolderId);
      savedFolderId = editingFolderId;
      shouldScrollToFolder = true;
      setMessage(elements.folderFormMessage, "Apariencia de la carpeta actualizada.", "success");
    } else {
      setMessage(elements.folderFormMessage, "Guardando carpeta en Google Drive…");
      const folder = await callDriveBridge("save-folder", { id: createId(), title, ...appearance });
      state.folders.push({
        id: folder.id,
        title: folder.title,
        createdAt: folder.createdAt || new Date().toISOString(),
        icon: folder.icon || appearance.icon,
        color: folder.color || appearance.color,
        coverMemoryId: folder.coverMemoryId || appearance.coverMemoryId,
        coverDriveFileId: folder.coverDriveFileId || "",
        coverPositionX: Number(folder.coverPositionX ?? appearance.coverPositionX ?? 50),
        coverPositionY: Number(folder.coverPositionY ?? appearance.coverPositionY ?? 50),
        coverCollage: folder.coverCollage || appearance.coverCollage || null,
      });
      savedFolderId = folder.id;
      state.folderCoverDataUrls.delete(folder.id);
      setMessage(elements.folderFormMessage, "Carpeta guardada en Google Drive.", "success");
    }

    refreshFolderOptions();
    refreshFolderCoverOptions();
    renderFolders();
    renderMemories();
    resetFolderForm();
    setFolderFormOpen(false);
  } catch (error) {
    console.error("No se pudo guardar la carpeta:", error);
    setMessage(elements.folderFormMessage, `No se pudieron guardar los cambios. ${error.message || error}`, "error");
  } finally {
    if (submitButton) submitButton.disabled = false;
    state.isSavingFolder = false;
    stopLoading();
    if (state.folderFormOpen && elements.folderForm && !elements.folderForm.hidden && !folderEditorOverlayRelease) {
      openFolderEditorOverlay(editingFolderId ? "Seguimos personalizando la carpeta…" : "Terminemos de crear la carpeta…");
    }
    if (shouldScrollToFolder && savedFolderId) {
      window.requestAnimationFrame(() => {
        let card = [...(elements.foldersGrid?.querySelectorAll("[data-folder-id]") || [])]
          .find((item) => item.dataset.folderId === savedFolderId);

        // Si el nombre nuevo ya no coincide con una búsqueda activa, se limpia
        // ese texto para que la carpeta personalizada siga visible y accesible.
        if (!card && elements.search?.value.trim()) {
          elements.search.value = "";
          renderFolders();
          card = [...(elements.foldersGrid?.querySelectorAll("[data-folder-id]") || [])]
            .find((item) => item.dataset.folderId === savedFolderId);
        }

        card?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }
  }
}

function handleFolderCoverSelectionChange() {
  if (!elements.folderCoverMemory) return;
  const selection = elements.folderCoverMemory.value || "";
  if (selection === "__device__") {
    state.previousFolderCoverSelection = state.lastFolderCoverSelection || "";
    elements.folderCoverFile?.click();
    return;
  }

  if (selection === "__gallery__") {
    // Es una acción de navegación, no una selección de portada: conservar
    // el icono/foto actual mientras se abre la galería para reemplazarla.
    const previous = state.lastFolderCoverSelection || "";
    elements.folderCoverMemory.value = previous;
    setFolderCoverGalleryOpen(true);
    refreshFolderCoverGalleryFolders();
    const currentMemory = state.memories.find((memory) => memory.id === previous);
    if (currentMemory && elements.folderCoverFolder) {
      elements.folderCoverFolder.value = currentMemory.folderId || "__unassigned__";
    }
    renderFolderCoverGallery();
    if (elements.folderFormMessage) {
      setMessage(elements.folderFormMessage, "Elegí una fotografía de la galería para reemplazar la portada actual. También podés crear un collage.", "");
    }
    return;
  }

  clearPendingFolderCover();
  state.lastFolderCoverSelection = selection;
  updateFolderIconControl();

  if (!selection) {
    resetFolderCoverPosition();
    setFolderCoverGalleryOpen(false);
    return;
  }
  if (selection === "__stored__") {
    const folder = state.folders.find((item) => item.id === state.editingFolderId);
    setFolderCoverPosition(folder?.coverPositionX ?? 50, folder?.coverPositionY ?? 50);
    setFolderCoverGalleryOpen(true);
    void showStoredFolderCoverPreview();
    return;
  }

  const memory = state.memories.find((item) => item.id === selection);
  if (memory) {
    setFolderCoverGalleryOpen(true);
    refreshFolderCoverGalleryFolders();
    const targetFolder = memory.folderId || "__unassigned__";
    if (elements.folderCoverFolder) elements.folderCoverFolder.value = targetFolder;
    renderFolderCoverGallery();
    void showExistingMemoryCoverPreview(memory);
  }
}

elements.folderCoverMemory?.addEventListener("change", handleFolderCoverSelectionChange);
elements.folderIcon?.addEventListener("change", updateFolderCoverOptionLabel);
elements.folderCoverGalleryToggle?.addEventListener("click", () => {
  const open = elements.folderCoverGallery?.hidden !== false;
  setFolderCoverGalleryOpen(open);
});
elements.folderCoverFolder?.addEventListener("change", () => {
  // La selección se conserva aunque se cambie de carpeta: así se pueden
  // combinar fotografías de distintas carpetas y volver a ver las marcadas.
  updateFolderCoverCollageControls();
  renderFolderCoverGallery();
});
elements.folderCoverCollageDialog?.addEventListener("cancel", (event) => {
  event.preventDefault();
  if (!state.folderCoverCollageBusy) cancelFolderCoverCollageMode();
});
elements.folderCoverCollageDialog?.addEventListener("click", (event) => {
  if (event.target === elements.folderCoverCollageDialog && !state.folderCoverCollageBusy) {
    cancelFolderCoverCollageMode();
  }
});
elements.folderCoverCollageMode?.addEventListener("click", startFolderCoverCollageMode);
elements.folderCoverCollageCancel?.addEventListener("click", cancelFolderCoverCollageMode);
elements.folderCoverCollageCreate?.addEventListener("click", () => { void createFolderCoverCollage(); });
elements.folderCoverCollageBack?.addEventListener("click", backFolderCoverCollageToSelection);
elements.folderCoverCollageApply?.addEventListener("click", () => { void applyFolderCoverCollage(); });
elements.folderCoverCollageResetActive?.addEventListener("click", () => resetFolderCollageTransform(state.folderCoverCollageActiveIndex));
window.addEventListener("resize", () => {
  if (state.folderCoverCollagePreviewMode) renderFolderCollageEditorCells();
});


elements.folderCoverFile?.addEventListener("change", () => {
  const file = elements.folderCoverFile.files?.[0];
  if (!file) {
    restoreFolderCoverSelectionAfterPickerCancel();
    return;
  }
  if (!file.type.startsWith("image/")) {
    restoreFolderCoverSelectionAfterPickerCancel();
    setMessage(elements.folderFormMessage, "El archivo seleccionado no es una imagen.", "error");
    return;
  }
  if (file.size > 20 * 1024 * 1024) {
    restoreFolderCoverSelectionAfterPickerCancel();
    setMessage(elements.folderFormMessage, "La foto de portada supera los 20 MB.", "error");
    return;
  }
  clearPendingFolderCover();
  state.pendingFolderCoverFile = file;
  state.pendingFolderCoverPreviewUrl = URL.createObjectURL(file);
  if (elements.folderCoverMemory) elements.folderCoverMemory.value = "__device__";
  state.lastFolderCoverSelection = "__device__";
  resetFolderCoverPosition();
  setFolderCoverGalleryOpen(false);
  showFolderCoverPreview(state.pendingFolderCoverPreviewUrl, file.name);
  updateFolderIconControl();
  setMessage(elements.folderFormMessage, "Foto de portada seleccionada. Arrastrá la imagen para ajustar el encuadre.", "");
});

elements.folderCoverFile?.addEventListener("cancel", restoreFolderCoverSelectionAfterPickerCancel);
elements.folderCoverClear?.addEventListener("click", () => {
  clearPendingFolderCover();
  if (elements.folderCoverMemory) elements.folderCoverMemory.value = "";
  state.lastFolderCoverSelection = "";
  resetFolderCoverPosition();
  updateFolderIconControl();
  // Dejar visible la galería permite elegir otra foto o generar un collage
  // inmediatamente, sin tener que volver a descubrir el selector.
  setFolderCoverGalleryOpen(true);
  refreshFolderCoverGalleryFolders();
  renderFolderCoverGallery();
});

elements.folderCoverResetPosition?.addEventListener("click", resetFolderCoverPosition);
elements.folderCoverCropper?.addEventListener("pointerdown", handleFolderCoverCropPointerDown);
elements.folderCoverCropper?.addEventListener("pointermove", handleFolderCoverCropPointerMove);
elements.folderCoverCropper?.addEventListener("pointerup", finishFolderCoverCropPointer);
elements.folderCoverCropper?.addEventListener("pointercancel", finishFolderCoverCropPointer);
elements.folderCoverCropper?.addEventListener("lostpointercapture", () => {
  state.folderCoverDrag = null;
  elements.folderCoverCropper?.classList.remove("is-dragging");
});

elements.folderForm?.addEventListener("submit", createFolder);
elements.folderOrderOpenButton?.addEventListener("click", openFolderOrderMode);
elements.folderOrderCloseButton?.addEventListener("click", closeFolderOrderMode);
elements.folderOrderCancelButton?.addEventListener("click", closeFolderOrderMode);
elements.folderOrderSaveButton?.addEventListener("click", saveFolderOrder);

elements.folderOrderOverlay?.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    closeFolderOrderMode();
  }
});

function setFolderFormOpen(open, focusInput = false) {
  state.folderFormOpen = Boolean(open);
  if (elements.folderForm) elements.folderForm.hidden = !state.folderFormOpen;

  if (state.folderFormOpen && focusInput) {
    window.requestAnimationFrame(() => {
      elements.folderForm?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }
}

elements.cancelFolderButton?.addEventListener("click", () => {
  closeFolderEditorOverlay();
  resetFolderForm();
  setMessage(elements.folderFormMessage, "");
  setFolderFormOpen(false);
});

elements.filtersToggle?.addEventListener("click", () => {
  const expanded = elements.filtersToggle.getAttribute("aria-expanded") !== "true";
  elements.filtersToggle.setAttribute("aria-expanded", String(expanded));
  if (elements.filtersContent) elements.filtersContent.hidden = !expanded;
  if (elements.filtersToggleIcon) elements.filtersToggleIcon.textContent = expanded ? "−" : "+";
});

function openFolder(folderId) {
  state.activeFolderId = folderId;
  // Al abrir una carpeta, mostrar sus archivos y mantener visible el panel de carpetas.
  // La selección de búsqueda global "Archivos" sigue disponible desde el filtro.
  elements.filterScope.value = "all";
  elements.search.value = "";
  renderMemories();

  // Llevar la vista al comienzo de los archivos, no al encabezado de la sección.
  // Si la carpeta está vacía, enfocar el mensaje que informa que no hay recuerdos.
  const resultsTarget = elements.activeFolderHeading && !elements.activeFolderHeading.hidden
    ? elements.activeFolderHeading
    : elements.memoriesEmpty.hidden
      ? elements.memoriesGrid
      : elements.memoriesEmpty;

  window.requestAnimationFrame(() => {
    if (!resultsTarget || resultsTarget.hidden) return;

    const headerHeight = $(".site-header")?.getBoundingClientRect().height || 0;
    const navigationHeight = $(".main-navigation")?.getBoundingClientRect().height || 0;
    const stickyOffset = headerHeight + navigationHeight + 12;
    const targetTop = window.scrollY + resultsTarget.getBoundingClientRect().top - stickyOffset;

    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior: "smooth",
    });
  });
}

function handlePendingSharedNavigation() {
  if (!state.backendReady || state.sharedNavigationHandled || !state.pendingSharedNavigation) return;

  const navigation = state.pendingSharedNavigation;
  state.pendingSharedNavigation = null;
  state.sharedNavigationHandled = true;

  if (navigation.type === "invalid") {
    showFavoriteToast("El enlace no es válido: contiene más de un destino.", true);
    return;
  }

  if (navigation.type === "memory") {
    const memory = state.memories.find((item) => item.id === navigation.id);
    if (!memory || memory.mediaType !== "image" || !memory.driveFileId) {
      showFavoriteToast("No se encontró la fotografía compartida o ya no está disponible.", true);
      return;
    }

    void openPhotoViewer(memory);
    return;
  }

  if (navigation.type === "folder") {
    const exists = navigation.id === "unorganized" || state.folders.some((folder) => folder.id === navigation.id);
    if (!exists) {
      showFavoriteToast("La carpeta compartida ya no existe o no está disponible.", true);
      return;
    }

    openFolder(navigation.id);
  }
}

async function renameFolder(folderId) {
  const folder = state.folders.find((item) => item.id === folderId);
  if (!folder) return;
  const proposed = window.prompt("Nuevo nombre de la carpeta:", folder.title);
  if (proposed === null) return;
  const title = proposed.trim();
  if (!title) {
    setMessage(elements.folderFormMessage, "El nombre de la carpeta no puede quedar vacío.", "error");
    return;
  }
  if (title.toLocaleLowerCase("es-AR") !== String(folder.title || "").toLocaleLowerCase("es-AR") &&
      state.folders.some((item) => item.id !== folderId && String(item.title || "").toLocaleLowerCase("es-AR") === title.toLocaleLowerCase("es-AR"))) {
    setMessage(elements.folderFormMessage, "Ya existe una carpeta con ese nombre.", "error");
    return;
  }
  if (!state.backendReady) {
    setMessage(elements.folderFormMessage, "No hay conexión con Google Drive. No se cambió el nombre.", "error");
    return;
  }

  const stopLoading = beginGlobalLoading("Actualizando nombre de la carpeta…");
  try {
    setMessage(elements.folderFormMessage, "Actualizando nombre de la carpeta...");
    const updated = await callDriveBridge("rename-folder", { id: folderId, title });
    state.folders = state.folders.map((item) => item.id === folderId
      ? { ...item, id: updated.id, title: updated.title, createdAt: updated.createdAt || item.createdAt }
      : item);
    refreshFolderOptions();
    renderFolders();
    renderMemories();
    setMessage(elements.folderFormMessage, "Nombre de carpeta actualizado.", "success");
  } catch (error) {
    console.error("No se pudo renombrar la carpeta:", error);
    setMessage(elements.folderFormMessage, `No se pudo cambiar el nombre. ${error.message || error}`, "error");
  } finally {
    stopLoading();
  }
}

async function deleteFolder(folderId) {
  const folder = state.folders.find((item) => item.id === folderId);
  if (!folder) return;
  const count = state.memories.filter((memory) => memory.folderId === folderId).length;
  const message = count
    ? `¿Eliminar la carpeta «${folder.title}»? Sus ${count} recuerdos pasarán a «Archivos sin carpeta asignada». Los archivos no se borrarán de Drive.`
    : `¿Eliminar la carpeta «${folder.title}»? No se eliminarán archivos de Drive.`;
  if (!window.confirm(message)) return;
  if (!state.backendReady) {
    setMessage(elements.folderFormMessage, "No hay conexión con Google Drive. No se eliminó la carpeta.", "error");
    return;
  }

  const stopLoading = beginGlobalLoading("Eliminando carpeta…");
  try {
    setMessage(elements.folderFormMessage, "Eliminando carpeta y conservando sus recuerdos...");
    const result = await callDriveBridge("delete-folder", { id: folderId });
    state.folders = state.folders.filter((item) => item.id !== folderId);
    state.folderCoverDataUrls.delete(folderId);
    state.memories = state.memories.map((memory) => memory.folderId === folderId
      ? { ...memory, folderId: "", updatedAt: result.updatedAt || memory.updatedAt }
      : memory);
    if (state.activeFolderId === folderId) {
      state.activeFolderId = "unorganized";
      elements.filterScope.value = "all";
      elements.search.value = "";
    }
    refreshFolderOptions();
    renderFolders();
    renderMemories();
    const moved = Number.isFinite(result.movedCount) ? result.movedCount : count;
    setMessage(elements.folderFormMessage, `Carpeta eliminada. ${moved} recuerdo(s) conservado(s) en «Archivos sin carpeta asignada».`, "success");
  } catch (error) {
    console.error("No se pudo eliminar la carpeta:", error);
    setMessage(elements.folderFormMessage, `No se pudo eliminar la carpeta. ${error.message || error}`, "error");
  } finally {
    stopLoading();
  }
}

function getFolderCardForeground(color) {
  const hex = /^#[0-9a-f]{6}$/i.test(String(color || "")) ? color.slice(1) : "";
  if (!hex) return "";
  const channels = [0, 2, 4].map((offset) => parseInt(hex.slice(offset, offset + 2), 16) / 255);
  const linear = channels.map((channel) => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
  const luminance = 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
  return luminance < 0.38 ? "#fffaf5" : "#302a25";
}

function createFolderCover(folder) {
  const cover = makeElement("span", "folder-card-cover");
  const icon = makeElement("span", "folder-card-icon", folder.icon || "🖼️");
  icon.setAttribute("aria-hidden", "true");
  cover.append(icon);

  if (folder.coverDriveFileId) {
    const cachedDataUrl = state.folderCoverDataUrls.get(folder.id);
    if (cachedDataUrl) {
      const image = document.createElement("img");
      image.className = "folder-card-cover-image";
      image.alt = "";
      image.loading = "lazy";
      image.style.objectPosition = `${folder.coverPositionX ?? 50}% ${folder.coverPositionY ?? 50}%`;
      image.src = cachedDataUrl;
      cover.replaceChildren(image);
      return cover;
    }

    if (!state.folderCoverRequests.has(folder.id)) {
      const request = callDriveBridge("get-folder-cover", { folderId: folder.id })
        .then((result) => {
          if (result?.dataUrl) state.folderCoverDataUrls.set(folder.id, result.dataUrl);
          return result?.dataUrl || "";
        })
        .catch((error) => {
          console.warn("No se pudo cargar la portada personalizada de la carpeta:", error);
          return "";
        })
        .finally(() => state.folderCoverRequests.delete(folder.id));
      state.folderCoverRequests.set(folder.id, request);
    }

    const request = state.folderCoverRequests.get(folder.id);
    void request?.then((url) => {
      if (!url || !cover.isConnected) return;
      const image = document.createElement("img");
      image.className = "folder-card-cover-image";
      image.alt = "";
      image.loading = "lazy";
      image.style.objectPosition = `${folder.coverPositionX ?? 50}% ${folder.coverPositionY ?? 50}%`;
      image.src = url;
      image.addEventListener("error", () => {
        image.remove();
        if (!cover.contains(icon)) cover.append(icon);
      }, { once: true });
      cover.replaceChildren(image);
    });
    return cover;
  }

  if (!folder.coverMemoryId) return cover;
  const memory = state.memories.find((item) => item.id === folder.coverMemoryId && item.mediaType === "image");
  if (!memory) return cover;

  const image = document.createElement("img");
  image.className = "folder-card-cover-image";
  image.alt = "";
  image.loading = "lazy";
  image.style.objectPosition = `${folder.coverPositionX ?? 50}% ${folder.coverPositionY ?? 50}%`;
  const immediateUrl = memory.thumbnailUrl || memory.optimizedUrl || memory.originalUrl || memory.fileUrl || "";
  if (immediateUrl) image.src = immediateUrl;
  image.addEventListener("error", () => {
    image.remove();
    if (!cover.contains(icon)) cover.append(icon);
  }, { once: true });
  cover.replaceChildren(image);

  if (!immediateUrl) {
    void ensurePhotoViewerPreview(memory).then((url) => {
      if (url && image.isConnected && cover.isConnected) image.src = url;
      else if (!url && image.isConnected) {
        image.remove();
        cover.append(icon);
      }
    }).catch((error) => {
      console.warn("No se pudo cargar la portada de la carpeta:", error);
      if (image.isConnected) {
        image.remove();
        cover.append(icon);
      }
    });
  }
  return cover;
}

function createFolderActionButton(kind, label, onClick) {
  const button = makeElement("button", `button button-quiet folder-card-action folder-card-action-${kind}`);
  button.type = "button";
  button.setAttribute("aria-label", label);
  button.title = label;

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  svg.classList.add("folder-card-action-icon");

  const paths = {
    share: [
      "M14 3H7a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4v-4",
      "M11 14.5c1.2-5.3 4.6-8.6 9-8.8V2.8L23 6l-3 3.2V7.6c-3.6.1-6.6 2.4-9 6.9Z",
    ],
    edit: [
      "M12 20h9",
      "M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z",
    ],
    delete: [
      "M3 6h18",
      "M8 6V4h8v2",
      "M19 6l-1 14H6L5 6",
      "M10 11v5M14 11v5",
    ],
  }[kind] || [];

  paths.forEach((definition) => {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", definition);
    svg.append(path);
  });
  button.append(svg);
  button.addEventListener("click", onClick);
  return button;
}

function createFolderOpenButton(folder, fallbackTitle = "") {
  const title = folder.title || fallbackTitle;
  const openButton = makeElement("button", "folder-card-open");
  openButton.type = "button";
  openButton.setAttribute("aria-pressed", String(state.activeFolderId === folder.id));
  openButton.setAttribute("aria-label", `Abrir ${title}`);
  openButton.append(createFolderCover(folder));
  openButton.addEventListener("click", () => openFolder(folder.id));
  return openButton;
}

function createFolderInfoButton(folder, count, fallbackTitle = "") {
  const title = folder.title || fallbackTitle;
  const infoButton = makeElement("button", "folder-card-info");
  infoButton.type = "button";
  infoButton.setAttribute("aria-label", `Abrir ${title}. ${count} ${count === 1 ? "archivo" : "archivos"}`);
  infoButton.append(
    makeElement("strong", "folder-card-title", title),
    makeElement("span", "folder-card-meta", `${count} ${count === 1 ? "archivo" : "archivos"}`),
  );
  infoButton.addEventListener("click", () => openFolder(folder.id));
  return infoButton;
}

function renderFolders() {
  if (!elements.foldersGrid) return 0;
  elements.foldersGrid.replaceChildren();

  const query = elements.search.value.trim().toLocaleLowerCase("es-AR");
  const scope = elements.filterScope.value || "all";
  const filterFolderCards = (scope === "folders" || (scope === "all" && query.length > 0));
  const visibleFolders = state.folders.filter((folder) =>
    !filterFolderCards || !query || containsSearchTerms(folder.title, query));
  const showUnorganized = !filterFolderCards || !query || containsSearchTerms("Archivos sin carpeta asignada", query);

  const createCard = makeElement("article", "folder-card folder-card-create");
  const createButton = makeElement("button", "folder-card-open folder-card-create-button");
  createButton.type = "button";
  createButton.setAttribute("aria-label", "Crear una carpeta nueva");
  createButton.append(
    makeElement("strong", "", "Crear carpeta"),
    makeElement("span", "folder-card-create-plus", "+"),
  );
  createButton.addEventListener("click", openNewFolderForm);
  createCard.append(createButton);
  elements.foldersGrid.append(createCard);

  const unorganizedCount = state.memories.filter((memory) => !memory.folderId).length;
  if (showUnorganized) {
    const unorganizedFolder = { id: "unorganized", title: "Archivos sin carpeta asignada", icon: "🖼️" };
    const card = makeElement("article", `folder-card folder-card-special${state.activeFolderId === "unorganized" ? " is-active" : ""}`);
    card.dataset.folderId = "unorganized";
    const openButton = createFolderOpenButton(unorganizedFolder);
    const detailsRow = makeElement("div", "folder-card-details-row");
    const infoButton = createFolderInfoButton(unorganizedFolder, unorganizedCount);
    const actions = makeElement("div", "folder-card-actions");
    const shareButton = createFolderActionButton("share", "Compartir archivos sin carpeta asignada", () => shareFolderLink("unorganized"));
    actions.append(shareButton);
    detailsRow.append(infoButton, actions);
    card.append(openButton, detailsRow);
    elements.foldersGrid.append(card);
  }

  visibleFolders.forEach((folder) => {
    const count = state.memories.filter((memory) => memory.folderId === folder.id).length;
    const card = makeElement("article", `folder-card${state.activeFolderId === folder.id ? " is-active" : ""}`);
    card.dataset.folderId = folder.id;
    if (/^#[0-9a-f]{6}$/i.test(String(folder.color || ""))) {
      card.style.backgroundColor = folder.color;
      card.style.color = getFolderCardForeground(folder.color);
      card.classList.add("has-custom-color");
    }
    const openButton = createFolderOpenButton(folder);
    const detailsRow = makeElement("div", "folder-card-details-row");
    const infoButton = createFolderInfoButton(folder, count);
    const actions = makeElement("div", "folder-card-actions");
    const shareButton = createFolderActionButton("share", `Compartir la carpeta ${folder.title}`, () => shareFolderLink(folder.id, folder.title));
    const customizeButton = createFolderActionButton("edit", `Personalizar la carpeta ${folder.title}`, () => editFolderAppearance(folder.id));
    const deleteButton = createFolderActionButton("delete", `Eliminar la carpeta ${folder.title}`, () => deleteFolder(folder.id));
    actions.append(shareButton, customizeButton, deleteButton);
    detailsRow.append(infoButton, actions);
    card.append(openButton, detailsRow);
    elements.foldersGrid.append(card);
  });

  if (elements.folderForm) elements.folderForm.hidden = !state.folderFormOpen;
  if (elements.folderOrderOpenButton) {
    elements.folderOrderOpenButton.hidden = state.folders.length < 2;
    elements.folderOrderOpenButton.disabled = !state.backendReady || state.folderFormOpen || state.isSavingFolder;
  }

  const totalVisible = visibleFolders.length + (showUnorganized ? 1 : 0);
  if (elements.foldersCount) {
    elements.foldersCount.textContent = `${totalVisible} ${totalVisible === 1 ? "carpeta" : "carpetas"}`;
  }
  return totalVisible;
}

// ---------- Orden manual y compartido de carpetas ----------

function isTouchFolderOrderMode() {
  return window.matchMedia?.("(hover: none) and (pointer: coarse)").matches === true;
}

function getFolderOrderById(folderId) {
  return state.folderOrderDraft.indexOf(folderId);
}

function updateFolderOrderSaveButton() {
  if (!elements.folderOrderSaveButton) return;
  const originalIds = state.folders.map((folder) => folder.id);
  const changed = state.folderOrderDraft.length === originalIds.length &&
    state.folderOrderDraft.some((id, index) => id !== originalIds[index]);
  elements.folderOrderSaveButton.disabled = !changed || !state.backendReady;
}

function renderFolderOrderList(focus = null) {
  if (!elements.folderOrderList) return;
  elements.folderOrderList.replaceChildren();
  const touchMode = isTouchFolderOrderMode();

  state.folderOrderDraft.forEach((folderId, index) => {
    const folder = state.folders.find((item) => item.id === folderId);
    if (!folder) return;

    const item = makeElement("div", "folder-order-item");
    item.dataset.folderOrderId = folder.id;
    item.setAttribute("role", "listitem");
    item.draggable = !touchMode;
    if (/^#[0-9a-f]{6}$/i.test(String(folder.color || ""))) {
      item.style.backgroundColor = folder.color;
      item.style.color = getFolderCardForeground(folder.color);
      item.classList.add("has-folder-order-color");
    }

    const grip = makeElement("span", "folder-order-grip", "⠿");
    grip.setAttribute("aria-hidden", "true");
    const title = makeElement("span", "folder-order-name", folder.title || "Carpeta sin nombre");
    const position = makeElement("span", "folder-order-position", `${index + 1}`);

    const controls = makeElement("div", "folder-order-mobile-controls");
    const upButton = makeElement("button", "folder-order-move-button folder-order-move-up", "↑");
    upButton.type = "button";
    upButton.disabled = index === 0;
    upButton.setAttribute("aria-label", `Mover ${folder.title} una posición hacia arriba`);
    upButton.title = "Subir una posición";
    upButton.dataset.folderOrderAction = "up";
    upButton.addEventListener("click", () => moveFolderInDraft(folder.id, -1));

    const downButton = makeElement("button", "folder-order-move-button folder-order-move-down", "↓");
    downButton.type = "button";
    downButton.disabled = index === state.folderOrderDraft.length - 1;
    downButton.setAttribute("aria-label", `Mover ${folder.title} una posición hacia abajo`);
    downButton.title = "Bajar una posición";
    downButton.dataset.folderOrderAction = "down";
    downButton.addEventListener("click", () => moveFolderInDraft(folder.id, 1));

    controls.append(upButton, downButton);
    item.append(grip, title, position, controls);
    elements.folderOrderList.append(item);

    if (!touchMode) {
      item.addEventListener("dragstart", (event) => {
        state.folderOrderDraggedId = folder.id;
        item.classList.add("is-dragging");
        if (event.dataTransfer) {
          event.dataTransfer.effectAllowed = "move";
          event.dataTransfer.setData("text/plain", folder.id);
        }
      });
      item.addEventListener("dragover", (event) => {
        if (!state.folderOrderDraggedId || state.folderOrderDraggedId === folder.id) return;
        event.preventDefault();
        if (event.dataTransfer) event.dataTransfer.dropEffect = "move";
        item.classList.add("is-drop-target");
      });
      item.addEventListener("dragleave", () => item.classList.remove("is-drop-target"));
      item.addEventListener("drop", (event) => {
        event.preventDefault();
        item.classList.remove("is-drop-target");
        const sourceId = state.folderOrderDraggedId || event.dataTransfer?.getData("text/plain");
        if (sourceId && sourceId !== folder.id) moveFolderDraftToTarget(sourceId, folder.id);
      });
      item.addEventListener("dragend", () => {
        state.folderOrderDraggedId = "";
        elements.folderOrderList?.querySelectorAll(".is-dragging, .is-drop-target").forEach((node) => {
          node.classList.remove("is-dragging", "is-drop-target");
        });
      });
    }
  });

  updateFolderOrderSaveButton();
  if (focus?.folderId) {
    const row = [...elements.folderOrderList.querySelectorAll("[data-folder-order-id]")]
      .find((item) => item.dataset.folderOrderId === focus.folderId);
    const preferredAction = focus.direction < 0 ? "up" : "down";
    const alternativeAction = preferredAction === "up" ? "down" : "up";
    const target = row?.querySelector(`[data-folder-order-action="${preferredAction}"]:not(:disabled)`) ||
      row?.querySelector(`[data-folder-order-action="${alternativeAction}"]:not(:disabled)`);
    target?.focus({ preventScroll: true });
  }
}

function moveFolderInDraft(folderId, direction) {
  const fromIndex = getFolderOrderById(folderId);
  const toIndex = fromIndex + direction;
  if (fromIndex < 0 || toIndex < 0 || toIndex >= state.folderOrderDraft.length) return;
  const next = [...state.folderOrderDraft];
  [next[fromIndex], next[toIndex]] = [next[toIndex], next[fromIndex]];
  state.folderOrderDraft = next;
  renderFolderOrderList({ folderId, direction });
}

function moveFolderDraftToTarget(sourceId, targetId) {
  const fromIndex = getFolderOrderById(sourceId);
  const toIndex = getFolderOrderById(targetId);
  if (fromIndex < 0 || toIndex < 0 || fromIndex === toIndex) return;
  const next = [...state.folderOrderDraft];
  const [moved] = next.splice(fromIndex, 1);
  // Soltar sobre una tarjeta la coloca justo antes de esa tarjeta.
  const insertionIndex = fromIndex < toIndex ? toIndex - 1 : toIndex;
  next.splice(insertionIndex, 0, moved);
  state.folderOrderDraft = next;
  state.folderOrderDraggedId = "";
  renderFolderOrderList();
}

function openFolderOrderMode() {
  if (!state.backendReady || state.folders.length < 2 || state.folderFormOpen || state.isSavingFolder) return;
  if (!elements.folderOrderOverlay || state.folderOrderOpen) return;

  state.folderOrderDraft = state.folders.map((folder) => folder.id);
  state.folderOrderDraggedId = "";
  state.folderOrderSnapshot = {
    scrollY: window.scrollY,
    appInert: elements.appRoot?.inert ?? false,
    appAriaBusy: elements.appRoot?.getAttribute("aria-busy"),
    focusElement: document.activeElement,
  };
  state.folderOrderOpen = true;

  if (elements.appRoot) {
    elements.appRoot.inert = true;
    elements.appRoot.setAttribute("aria-busy", "true");
  }
  document.documentElement.classList.add("is-folder-order-open");
  document.body.classList.add("is-folder-order-open");
  elements.folderOrderOverlay.hidden = false;
  if (elements.folderOrderMessage) {
    elements.folderOrderMessage.textContent = "";
    elements.folderOrderMessage.classList.remove("is-error");
  }
  if (elements.folderOrderDescription) {
    elements.folderOrderDescription.textContent = isTouchFolderOrderMode()
      ? "Usá las flechas para mover cada carpeta una posición. Guardá o cancelá cuando termines."
      : "Arrastrá las carpetas hasta la posición que prefieras. El nuevo orden se verá en los dos dispositivos.";
  }
  renderFolderOrderList();

  window.requestAnimationFrame(() => {
    const firstControl = elements.folderOrderList?.querySelector(
      isTouchFolderOrderMode() ? ".folder-order-move-down:not(:disabled)" : ".folder-order-item",
    );
    if (firstControl instanceof HTMLElement) {
      if (!isTouchFolderOrderMode()) firstControl.tabIndex = 0;
      firstControl.focus({ preventScroll: true });
    }
  });
}

function closeFolderOrderMode() {
  if (!state.folderOrderOpen || globalLoadingCount > 0) return;
  const snapshot = state.folderOrderSnapshot;
  state.folderOrderOpen = false;
  state.folderOrderDraft = [];
  state.folderOrderDraggedId = "";
  state.folderOrderSnapshot = null;
  if (elements.folderOrderOverlay) elements.folderOrderOverlay.hidden = true;
  document.documentElement.classList.remove("is-folder-order-open");
  document.body.classList.remove("is-folder-order-open");
  if (elements.appRoot) {
    elements.appRoot.inert = snapshot?.appInert ?? false;
    if (snapshot?.appAriaBusy == null) elements.appRoot.removeAttribute("aria-busy");
    else elements.appRoot.setAttribute("aria-busy", snapshot.appAriaBusy);
  }
  window.scrollTo(0, snapshot?.scrollY || 0);
  window.requestAnimationFrame(() => {
    if (snapshot?.focusElement instanceof HTMLElement && snapshot.focusElement.isConnected) {
      snapshot.focusElement.focus({ preventScroll: true });
    } else {
      elements.folderOrderOpenButton?.focus({ preventScroll: true });
    }
  });
}

async function saveFolderOrder() {
  if (!state.folderOrderOpen || !state.backendReady || !elements.folderOrderSaveButton) return;
  const folderIds = [...state.folderOrderDraft];
  const stopLoading = beginGlobalLoading("Guardando el orden de nuestras carpetas…");
  let saved = false;
  try {
    const result = await callDriveBridge("reorder-folders", { folderIds });
    if (!result?.ok) throw new Error("Google Drive no confirmó el nuevo orden.");

    const foldersById = new Map(state.folders.map((folder) => [folder.id, folder]));
    if (folderIds.length !== foldersById.size || folderIds.some((id) => !foldersById.has(id))) {
      throw new Error("La lista de carpetas cambió. Cancelá y volvé a abrir el ordenamiento.");
    }
    state.folders = folderIds.map((id) => foldersById.get(id));
    refreshFolderOptions();
    renderFolders();
    renderMemories();
    saved = true;
  } catch (error) {
    console.error("No se pudo guardar el orden de las carpetas:", error);
    if (elements.folderOrderMessage) {
      elements.folderOrderMessage.textContent = `No se pudo guardar el orden. ${getFriendlyErrorMessage(error, { action: "reorder-folders" })}`;
      elements.folderOrderMessage.classList.add("is-error");
    }
  } finally {
    stopLoading();
  }

  if (saved) closeFolderOrderMode();
}

// ---------- Guardar y editar (persistencia en Google Drive) ----------



function setMemoryEditingMode(active) {
  document.body.classList.toggle("is-editing-memory", active);
  elements.uploadSection?.classList.toggle("is-editing-active", active);

  // En modo edición no se permite seleccionar ni crear archivos nuevos.
  // Se conservan visibles los datos del recuerdo que sí se pueden modificar.
  if (elements.mediaSelectionFieldset) elements.mediaSelectionFieldset.hidden = active;
  if (elements.createSomethingFieldset) elements.createSomethingFieldset.hidden = active;

  const editingExistingFile = Boolean(active && state.editingMemory?.driveFileId);
  if (elements.existingFileDescriptionControl) {
    elements.existingFileDescriptionControl.hidden = !editingExistingFile;
  }
  if (elements.memoryDescriptionLabel) {
    elements.memoryDescriptionLabel.textContent = editingExistingFile
      ? "Descripción grupal"
      : "Texto del recuerdo (si no adjuntás archivos)";
  }
  if (elements.description) {
    elements.description.placeholder = editingExistingFile
      ? "Describí el contexto general de este recuerdo..."
      : "Escribí un recuerdo sin adjuntar archivos...";
  }

  // Bloquea también el foco por teclado fuera del editor, no solo los clics.
  document.querySelectorAll(".site-header, .main-navigation, #recuerdos, .site-footer")
    .forEach((element) => { element.inert = active; });

  const title = $("#upload-title");
  const eyebrow = $("#upload-eyebrow");
  if (title) title.textContent = active ? "Editar recuerdo" : "Sumá un recuerdo";
  if (eyebrow) eyebrow.textContent = active ? "Modificar un momento guardado" : "Guardar un momento";
}

function resetForm() {

  closeMemoryEditorOverlay();
  elements.memoryForm.reset();

  state.exifSuggestionRequest += 1;
  state.autoSuggestedMemoryDate = "";
  state.memoryDateManuallyEdited = false;

  elements.memoryId.value = "";
  if (elements.existingFileDescription) elements.existingFileDescription.value = "";

  releaseAllSelectedFilePreviews();
  state.selectedFiles = [];
  state.editingMemory = null;
  state.editingSaveKey = "";

  state.isEditing = false;
  state.isNewMemoryComposerOpen = false;
  state.memoryDraftMissingFileCount = 0;

  setMemoryEditingMode(false);

  clearFileInputs();

  updateSelectedFiles();

  elements.saveButton.textContent = "Guardar recuerdo";

  elements.cancelEditButton.hidden = true;
  elements.cancelEditButton.textContent = "Cancelar edición";

  stopUploadFriendlyMessages();
  elements.uploadFriendlyMessage && (elements.uploadFriendlyMessage.textContent = "Inmortalizando recuerdos ♥");
  elements.uploadProgressArea.hidden = true;
  elements.uploadProgressArea.classList.remove("has-error");
  setUploadDurationNotice([]);
  updateUploadProgress(0);
  setUploadSectionExpanded(false);

  setMessage(elements.formMessage, "");

}



function validateMemoryForm() {

  const description = elements.description.value.trim();

  const memoryDate = elements.memoryDate.value;

  const editingId = elements.memoryId.value;

  const invalidSelectedName = state.selectedFiles.find((entry) => !String(entry.fileName || "").trim());
  if (invalidSelectedName) {
    setMessage(elements.formMessage, `Ingresá un nombre para «${invalidSelectedName.file.name}».`, "error");
    elements.selectedFiles.querySelector(".selected-file-name-input")?.focus();
    return null;
  }

  if (state.isEditing && state.editingMemory?.driveFileId && state.selectedFiles.length === 0) {
    const parts = splitFileName(state.editingMemory.fileName || "");
    if (!composeFileName(elements.existingFileName?.value, parts.extension)) {
      setMessage(elements.formMessage, "El nombre del archivo no puede quedar vacío.", "error");
      elements.existingFileName?.focus();
      return null;
    }
  }

  if (state.selectedFiles.length === 0 && !description && !editingId) {

    setMessage(elements.formMessage, "Agregá al menos un archivo o escribí un recuerdo de texto.", "error");

    elements.description.focus();

    return null;

  }

  return { folderId: elements.memoryFolder.value || "", description, memoryDate, editingId };

}



async function uploadQueuedSelectedFile(entry, context, progressStart, progressEnd, queuePosition, queueTotal) {
  if (!entry || entry.uploadStatus === "uploaded") return true;

  entry.uploadMemoryId ||= createId();
  entry.uploadIdempotencyKey ||= createId();
  entry.uploadMetadata ||= {
    folderId: context.folderId || "",
    generalDescription: context.description || "",
    memoryDate: context.memoryDate || "",
  };
  entry.uploadStatus = "preparing";
  entry.uploadError = "";
  entry.uploadWarning = "";
  updateSelectedFiles();

  const file = entry.file;
  const segmentSize = Math.max(1, progressEnd - progressStart);
  const preparationEnd = progressStart + segmentSize * 0.43;
  const transferEnd = progressStart + segmentSize * 0.78;

  try {
    updateUploadProgress(progressStart, `Preparando archivo ${queuePosition} de ${queueTotal}: ${file.name}`);
    entry.uploadStatus = "uploading";
    updateSelectedFiles();
    const saved = await uploadMemoryFileWithProgress(file, {
      id: entry.uploadMemoryId,
      idempotencyKey: entry.uploadIdempotencyKey,
      folderId: entry.uploadMetadata.folderId,
      description: entry.description?.trim() || "",
      generalDescription: entry.uploadMetadata.generalDescription,
      memoryDate: entry.uploadMetadata.memoryDate,
      fileName: entry.fileName,
    }, progressStart, progressEnd, `archivo ${queuePosition} de ${queueTotal}`);

    const currentMemory = state.memories.find((item) => item.id === saved.id);
    const newMemory = {
      ...saved,
      file: currentMemory?.file || file,
      fileUrl: currentMemory?.fileUrl || registerObjectUrl(file),
    };
    if (currentMemory) {
      state.memories = state.memories.map((item) => item.id === saved.id ? newMemory : item);
    } else {
      state.memories.unshift(newMemory);
    }
    entry.uploadStatus = "uploaded";
    entry.uploadError = "";
    updateSelectedFiles();

    if (getSelectedPreviewKind(file) === "image" && !saved.optimizedDriveFileId) {
      entry.uploadStatus = "optimizing";
      updateSelectedFiles();
      updateUploadProgress(transferEnd, `Generando versión optimizada ${queuePosition} de ${queueTotal}: ${file.name}`);
      try {
        const optimized = await createOptimizedImageBlob(file, entry.fileName);
        if (optimized) {
          updateUploadProgress(Math.min(progressEnd - 1, transferEnd + 2), `Guardando versión optimizada ${queuePosition} de ${queueTotal}...`);
          await uploadOptimizedImage(saved.id, optimized, saved.driveFileId);
        }
      } catch (error) {
        entry.uploadWarning = `El original está guardado y está a salvo. La versión rápida para visualizarlo no pudo generarse: ${getFriendlyErrorMessage(error, { action: "save-optimized-media", fileName: entry.fileName || file.name, fileSize: file.size })}`;
        console.warn(`La fotografía «${entry.fileName}» quedó guardada sin versión optimizada:`, error);
      }
      // Un fallo de optimización nunca debe marcar el original como no guardado:
      // el reintento no debe pedir al usuario que vuelva a subirlo.
      entry.uploadStatus = "uploaded";
      updateSelectedFiles();
    }

    updateUploadProgress(progressEnd, `Archivo ${queuePosition} de ${queueTotal} guardado en Google Drive.`);
    scheduleMemoryDraftSave(0);
    return true;
  } catch (error) {
    entry.uploadStatus = "error";
    entry.uploadError = getFriendlyErrorMessage(error, {
      action: "save-memory",
      fileName: entry.fileName || file.name,
      fileSize: file.size,
    });
    updateSelectedFiles();
    scheduleMemoryDraftSave(0);
    console.error(`No se pudo guardar «${entry.fileName || file.name}»:`, error);
    return false;
  }
}

async function retrySelectedFileUpload(entryId) {
  if (state.isSavingMemory) return;
  const entry = state.selectedFiles.find((item) => item.id === entryId);
  if (!entry || entry.uploadStatus !== "error" || !entry.uploadMetadata) return;
  if (!state.backendReady) {
    showFavoriteToast("No hay conexión con Google Drive. No se pudo reintentar el archivo.", true);
    return;
  }

  if (state.isEditing || state.isNewMemoryComposerOpen) closeMemoryEditorOverlay();
  state.isSavingMemory = true;
  elements.uploadProgressArea.hidden = false;
  elements.uploadProgressArea.classList.remove("has-error");
  setUploadDurationNotice([entry]);
  setUploadInteractionLock(true);
  startUploadFriendlyMessages();
  try {
    const index = state.selectedFiles.indexOf(entry) + 1;
    await uploadQueuedSelectedFile(entry, entry.uploadMetadata, 8, 94, index, state.selectedFiles.length);
    const remaining = state.selectedFiles.filter((item) => item.uploadStatus !== "uploaded");
    if (remaining.length === 0) {
      updateUploadProgress(100, "Todos los archivos quedaron guardados.");
      await new Promise((resolve) => window.setTimeout(resolve, 250));
      renderFolders();
      renderMemories();
      await clearStoredMemoryDraft();
      resetForm();
      setMessage(elements.formMessage, "Listo. Todos los archivos quedaron guardados en Google Drive.", "success");
    } else {
      updateUploadProgress(100, `${remaining.length} archivo(s) todavía necesitan atención.`);
      setMessage(elements.formMessage, `El archivo se reintentó. Todavía quedan ${remaining.length} archivo(s) pendientes o con error.`, "error");
    }
  } finally {
    stopUploadFriendlyMessages();
    setUploadInteractionLock(false);
    elements.uploadProgressArea.hidden = true;
    setUploadDurationNotice([]);
    state.isSavingMemory = false;
    if ((state.isEditing || state.isNewMemoryComposerOpen) && !memoryEditorOverlayRelease) {
      openMemoryEditorOverlay(state.isEditing ? "El recuerdo sigue en edición…" : "Seguimos preparando tu recuerdo…");
    }
  }
}

async function saveMemory(event) {
  event.preventDefault();
  if (state.isSavingMemory) return;
  state.isSavingMemory = true;

  let uploadLockActive = false;
  let uploadStarted = false;
  let optimizationFailed = false;

  try {
    const formData = validateMemoryForm();
    if (!formData) return;

    if (!state.backendReady) {
      setMessage(elements.formMessage, "No hay conexión con Google Drive. El recuerdo no se guardó; reconectá y volvé a intentar.", "error");
      return;
    }

    const { folderId, description, editingId } = formData;
    const existing = editingId ? state.memories.find((item) => item.id === editingId) : null;
    const editedMemoryId = existing?.id || "";
    if (editingId && !existing) {
      setMessage(elements.formMessage, "No encontramos el recuerdo que querés editar. Actualizá la lista e intentá de nuevo.", "error");
      return;
    }

    if (memoryEditorOverlayRelease) closeMemoryEditorOverlay();

    elements.uploadProgressArea.hidden = false;
    elements.uploadProgressArea.classList.remove("has-error");
    setUploadDurationNotice(state.selectedFiles);
    updateUploadProgress(3, "Preparando el guardado...");
    setUploadInteractionLock(true);
    uploadLockActive = true;
    uploadStarted = true;
    startUploadFriendlyMessages();

    await updateMemoryDateSuggestion();
    const memoryDate = elements.memoryDate.value;

    if (existing) {
      const replacementEntry = state.selectedFiles[0] || null;
      const replacement = replacementEntry?.file || null;
      const payload = {
        id: existing.id,
        isEdit: true,
        folderId,
        description: existing.mediaType === "text"
          ? ""
          : (elements.existingFileDescription?.value.trim() ?? existing.description ?? ""),
        generalDescription: description,
        memoryDate,
      };

      if (replacementEntry) {
        payload.fileName = replacementEntry.fileName;
        payload.idempotencyKey = state.editingSaveKey || (state.editingSaveKey = createId());
        replacementEntry.uploadStatus = "preparing";
        replacementEntry.uploadError = "";
        updateSelectedFiles();
      } else if (existing.driveFileId) {
        const existingParts = splitFileName(existing.fileName || "");
        payload.fileName = composeFileName(elements.existingFileName?.value, existingParts.extension);
      }

      if (replacementEntry) {
        replacementEntry.uploadStatus = "uploading";
        updateSelectedFiles();
      }
      let saved;
      if (replacement) {
        saved = await uploadMemoryFileWithProgress(replacement, {
          ...payload,
          fileName: replacementEntry.fileName,
        }, 5, 76, "archivo de reemplazo");
      } else {
        updateUploadProgress(15, "Guardando cambios...");
        const stopEstimatedProgress = startEstimatedUploadProgress(15, 94);
        try {
          saved = await callDriveBridge("save-memory", payload);
        } finally {
          stopEstimatedProgress();
        }
      }

      if (replacement && existing.fileUrl) revokeObjectUrl(existing.fileUrl);
      const updated = {
        ...saved,
        file: replacement || existing.file || null,
        fileUrl: replacement ? registerObjectUrl(replacement) : existing.fileUrl || "",
      };
      state.memories = state.memories.map((item) => item.id === existing.id ? updated : item);
      if (replacementEntry) {
        replacementEntry.uploadStatus = "uploaded";
        replacementEntry.uploadError = "";
        updateSelectedFiles();
      }

      if (replacement && getSelectedPreviewKind(replacement) === "image") {
        updateUploadProgress(78, "Generando una versión optimizada de la fotografía...");
        const optimized = await createOptimizedImageBlob(replacement, replacementEntry.fileName);
        if (optimized) {
          updateUploadProgress(83, "Guardando la versión optimizada en Google Drive...");
          try {
            await uploadOptimizedImage(existing.id, optimized, saved.driveFileId);
          } catch (error) {
            optimizationFailed = true;
            if (replacementEntry) replacementEntry.uploadWarning = `El original está guardado y está a salvo. La versión rápida para visualizarlo no pudo generarse: ${getFriendlyErrorMessage(error, { action: "save-optimized-media", fileName: replacementEntry.fileName || file.name, fileSize: file.size })}`;
            updateSelectedFiles();
            console.warn("La fotografía original se guardó, pero falló la copia optimizada:", error);
          }
        }
      }

    } else if (state.selectedFiles.length) {
      const total = state.selectedFiles.length;
      const context = { folderId, description, memoryDate };
      let completed = state.selectedFiles.filter((entry) => entry.uploadStatus === "uploaded").length;
      const pendingEntries = state.selectedFiles.filter((entry) => entry.uploadStatus !== "uploaded");

      for (const entry of pendingEntries) {
        if (!entry.uploadMetadata) entry.uploadMetadata = { ...context };
        const originalIndex = state.selectedFiles.indexOf(entry);
        const segmentStart = 5 + (originalIndex / total) * 87;
        const segmentEnd = 5 + ((originalIndex + 1) / total) * 87;
        const saved = await uploadQueuedSelectedFile(
          entry,
          entry.uploadMetadata,
          segmentStart,
          segmentEnd,
          originalIndex + 1,
          total,
        );
        if (saved) completed += 1;
      }

      const failedEntries = state.selectedFiles.filter((entry) => entry.uploadStatus !== "uploaded");
      const optimizationWarnings = state.selectedFiles.filter((entry) => entry.uploadWarning).length;
      optimizationFailed = optimizationWarnings > 0;

      if (failedEntries.length) {
        updateUploadProgress(100, `${completed} de ${total} archivos guardados. ${failedEntries.length} requieren reintento.`);
      } else {
        updateUploadProgress(100, optimizationFailed
          ? "Todos los originales están guardados; algunas versiones optimizadas quedaron pendientes."
          : "Todos los archivos quedaron guardados en Google Drive.");
      }

    } else {
      updateUploadProgress(15, "Guardando texto en Drive...");
      const stopEstimatedProgress = startEstimatedUploadProgress(15, 94);
      let saved;
      try {
        saved = await callDriveBridge("save-memory", {
          id: createId(), folderId, description: "", generalDescription: description, memoryDate,
        });
      } finally {
        stopEstimatedProgress();
      }
      state.memories.unshift({ ...saved, file: null, fileUrl: "" });
    }

    updateUploadProgress(100, optimizationFailed
      ? "Recuerdo guardado. Una versión optimizada no pudo generarse; el original está intacto."
      : "Recuerdo guardado en Google Drive.");
    await new Promise((resolve) => window.setTimeout(resolve, 300));

    stopUploadFriendlyMessages();
    renderFolders();
    refreshFolderOptions();
    refreshFolderCoverOptions();
    renderMemories();

    if (uploadLockActive) {
      setUploadInteractionLock(false);
      uploadLockActive = false;
    }

    const failedQueueEntries = !existing && state.selectedFiles.filter((entry) => entry.uploadStatus !== "uploaded");
    if (failedQueueEntries && failedQueueEntries.length) {
      setMessage(elements.formMessage,
        `${state.selectedFiles.length - failedQueueEntries.length} archivo(s) guardados. ${failedQueueEntries.length} necesitan reintento individual desde su tarjeta.`,
        "error");
    } else {
      if (!existing) await clearStoredMemoryDraft();
      resetForm();
      setMessage(elements.formMessage,
        optimizationFailed
          ? "Listo. Los originales se guardaron; algunas versiones optimizadas no pudieron generarse."
          : "Listo. El recuerdo quedó guardado en Google Drive.",
        "success");
      if (editedMemoryId) {
        await scrollToMemoryCard(editedMemoryId);
      } else {
        document.querySelector("#recuerdos")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
    elements.uploadProgressArea.hidden = true;

  } catch (error) {
    if (state.isEditing && state.selectedFiles[0]) {
      state.selectedFiles[0].uploadStatus = "error";
      const failedEntry = state.selectedFiles[0];
      state.selectedFiles[0].uploadError = getFriendlyErrorMessage(error, {
        action: "save-memory",
        fileName: failedEntry.fileName || failedEntry.file?.name || "",
        fileSize: failedEntry.file?.size || 0,
      });
      updateSelectedFiles();
    }
    console.error("Error al guardar el recuerdo en Google Drive:", error);
    if (uploadStarted) {
      elements.uploadProgressArea.classList.add("has-error");
      if (elements.uploadFriendlyMessage) elements.uploadFriendlyMessage.textContent = "";
      updateUploadProgress(
        elements.uploadProgress?.getAttribute("aria-valuenow") || 0,
        "No se pudo completar el guardado.",
      );
    }
    setMessage(elements.formMessage, `No se confirmó el guardado en Google Drive. ${error.message || error}`, "error");
  } finally {
    stopUploadFriendlyMessages();
    if (uploadLockActive) setUploadInteractionLock(false);
    if (elements.uploadProgressArea?.classList.contains("has-error")) {
      elements.uploadProgressArea.hidden = true;
    }
    setUploadDurationNotice([]);
    state.isSavingMemory = false;
    if ((state.isEditing || state.isNewMemoryComposerOpen) && !memoryEditorOverlayRelease) {
      openMemoryEditorOverlay(state.isEditing
        ? "El recuerdo sigue en edición…"
        : "Seguimos preparando tu recuerdo…");
    }
  }
}

elements.memoryForm?.addEventListener("submit", saveMemory);

function handleNewMemoryDraftFieldChange(event) {
  if (state.isEditing || state.memoryDraftRestoring) return;
  const target = event.target;
  if (!(target instanceof HTMLElement) || !elements.memoryForm?.contains(target)) return;
  scheduleMemoryDraftSave();
  if (state.isSavingMemory || state.isNewMemoryComposerOpen) return;
  window.queueMicrotask(() => {
    if (hasNewMemoryDraft()) openNewMemoryComposerOverlay(target);
  });
}

elements.memoryForm?.addEventListener("input", handleNewMemoryDraftFieldChange);
elements.memoryForm?.addEventListener("change", handleNewMemoryDraftFieldChange);



elements.cancelEditButton?.addEventListener("click", () => {
  const wasNewMemory = !state.isEditing;
  if (wasNewMemory) void clearStoredMemoryDraft();
  resetForm();
});



function editMemory(id) {

  const memory = state.memories.find((item) => item.id === id);

  if (!memory) return;



  resetForm();
  state.memoryDateManuallyEdited = true;

  elements.memoryId.value = memory.id;

  // El campo del formulario edita únicamente la descripción general.

  // Para recuerdos de texto antiguos, description era el único campo disponible.

  elements.description.value = memory.generalDescription || (memory.mediaType === "text" ? memory.description : "");
  if (elements.existingFileDescription) {
    elements.existingFileDescription.value = memory.description || "";
  }

  elements.memoryDate.value = memory.memoryDate;

  elements.memoryFolder.value = memory.folderId || "";

  state.editingMemory = memory;
  state.editingSaveKey = createId();
  const existingNameParts = splitFileName(memory.fileName || "");
  if (elements.existingFileName) elements.existingFileName.value = existingNameParts.base;
  if (elements.existingFileExtension) elements.existingFileExtension.textContent = existingNameParts.extension;

  state.isEditing = true;
  updateSelectedFiles();

  setUploadSectionExpanded(true);
  setMemoryEditingMode(true);

  elements.saveButton.textContent = "Guardar cambios";

  elements.cancelEditButton.hidden = false;

  setMessage(

    elements.formMessage,

    "Editando este recuerdo. Podés modificar sus datos sin volver a subir el archivo.",

  );



  openMemoryEditorOverlay("Editando un recuerdo…");

}



// ---------- Filtrar, ordenar y renderizar recuerdos ----------



function matchesFilters(memory) {
  const scope = elements.filterScope.value || "all";
  if (scope === "folders") return false;

  const search = elements.search.value.trim().toLocaleLowerCase("es-AR");
  const type = elements.filterType.value;
  const searchableText = [memory.fileName, memory.description, memory.generalDescription]
    .filter(Boolean)
    .join(" ")
    .toLocaleLowerCase("es-AR");
  const matchesSearch = !search || containsSearchTerms(searchableText, search);
  const matchesFavorites = scope !== "favorites" || memory.isFavorite === true;
  // Favoritos es un filtro global; el resto respeta la carpeta abierta salvo búsqueda textual.
  const matchesFolder = scope === "favorites" || search
    ? true
    : (state.activeFolderId === "all" || (state.activeFolderId === "unorganized"
      ? !memory.folderId
      : memory.folderId === state.activeFolderId));
  return matchesFavorites && matchesSearch && matchesFolder && (!type || memory.mediaType === type);
}


function sortMemories(memories) {

  const sort = elements.sort.value;

  const sorted = [...memories];



  sorted.sort((a, b) => {

    switch (sort) {

      case "uploaded-asc":

        return new Date(a.uploadedAt) - new Date(b.uploadedAt);

      case "memory-desc":

        return (b.memoryDate || "").localeCompare(a.memoryDate || "");

      case "memory-asc":

        return (a.memoryDate || "").localeCompare(b.memoryDate || "");

      case "description-asc":

        return `${a.generalDescription || ""} ${a.description || ""}`.localeCompare(`${b.generalDescription || ""} ${b.description || ""}`, "es-AR");

      case "description-desc":

        return `${b.generalDescription || ""} ${b.description || ""}`.localeCompare(`${a.generalDescription || ""} ${a.description || ""}`, "es-AR");

      case "uploaded-desc":

      default:

        return new Date(b.uploadedAt) - new Date(a.uploadedAt);

    }

  });



  return sorted;

}



function makeElement(tag, className, text) {

  const element = document.createElement(tag);

  if (className) element.className = className;

  if (text !== undefined) element.textContent = text;

  return element;

}



// ---------- Visor de fotos ampliadas ----------

let photoZoom = 1;
let photoRotation = 0;
let photoViewerMessageTimer = null;

const MIN_PHOTO_ZOOM = 1;
const MAX_PHOTO_ZOOM = 5;
const PHOTO_ZOOM_STEP = 0.25;
const PHOTO_VIEWER_MESSAGE_INTERVAL_MS = 8000;
const PHOTO_VIEWER_LOADING_MESSAGES = [
  "Cargando recuerditos ♥",
  "Lo bueno se hace esperar!",
  "Ya casii ♥",
];

function stopPhotoViewerLoadingMessages() {
  if (photoViewerMessageTimer !== null) {
    window.clearInterval(photoViewerMessageTimer);
    photoViewerMessageTimer = null;
  }

  if (elements.photoViewerLoadingMessage) {
    elements.photoViewerLoadingMessage.hidden = true;
  }
}

function startPhotoViewerLoadingMessages() {
  stopPhotoViewerLoadingMessages();

  const message = elements.photoViewerLoadingMessage;
  if (!message) return;

  let messageIndex = 0;
  message.textContent = PHOTO_VIEWER_LOADING_MESSAGES[messageIndex];
  message.hidden = false;

  photoViewerMessageTimer = window.setInterval(() => {
    messageIndex += 1;

    if (messageIndex >= PHOTO_VIEWER_LOADING_MESSAGES.length) {
      window.clearInterval(photoViewerMessageTimer);
      photoViewerMessageTimer = null;
      return;
    }

    message.textContent = PHOTO_VIEWER_LOADING_MESSAGES[messageIndex];
  }, PHOTO_VIEWER_MESSAGE_INTERVAL_MS);
}

function updatePhotoZoom(nextZoom) {
  photoZoom = Math.min(MAX_PHOTO_ZOOM, Math.max(MIN_PHOTO_ZOOM, nextZoom));
  elements.photoViewerDialog?.classList.toggle("is-zoomed", photoZoom > MIN_PHOTO_ZOOM + 0.001);

  const image = elements.photoViewerImage;
  const imageFrame = elements.photoViewerImageFrame;
  const stage = elements.photoViewerStage;

  if (image && imageFrame && stage && image.naturalWidth && image.naturalHeight) {
    const availableWidth = Math.max(1, stage.clientWidth - 24);
    const availableHeight = Math.max(1, stage.clientHeight - 24);
    const isQuarterTurn = Math.abs(photoRotation % 180) === 90;
    const displayWidth = isQuarterTurn ? image.naturalHeight : image.naturalWidth;
    const displayHeight = isQuarterTurn ? image.naturalWidth : image.naturalHeight;

    // El marco usa las dimensiones visuales ya rotadas. La imagen conserva
    // sus dimensiones naturales y solo recibe una transformación CSS.
    const fitScale = Math.min(availableWidth / displayWidth, availableHeight / displayHeight);
    const imageWidth = image.naturalWidth * fitScale * photoZoom;
    const imageHeight = image.naturalHeight * fitScale * photoZoom;
    const frameWidth = (isQuarterTurn ? image.naturalHeight : image.naturalWidth) * fitScale * photoZoom;
    const frameHeight = (isQuarterTurn ? image.naturalWidth : image.naturalHeight) * fitScale * photoZoom;

    imageFrame.style.width = `${frameWidth}px`;
    imageFrame.style.height = `${frameHeight}px`;
    image.style.maxWidth = "none";
    image.style.maxHeight = "none";
    image.style.width = `${imageWidth}px`;
    image.style.height = `${imageHeight}px`;
    image.style.transform = `translate(-50%, -50%) rotate(${photoRotation}deg)`;
  }

  if (photoZoom > MIN_PHOTO_ZOOM && photoViewerCurrentMemoryId && !photoViewerOriginalDisplayed && !photoViewerOriginalAttempted) {
    void loadOriginalPhotoForCurrentViewer();
  }

  if (elements.photoZoomLevel) elements.photoZoomLevel.textContent = `${Math.round(photoZoom * 100)}%`;
  if (elements.photoZoomOut) elements.photoZoomOut.disabled = photoZoom <= MIN_PHOTO_ZOOM;
  if (elements.photoZoomIn) elements.photoZoomIn.disabled = photoZoom >= MAX_PHOTO_ZOOM;
  updatePhotoViewerNavigationUI();
}

function rotatePhotoClockwise() {
  if (!elements.photoViewerImage?.naturalWidth || !elements.photoViewerDialog?.open) return;

  photoRotation = (photoRotation + 90) % 360;
  updatePhotoZoom(photoZoom);

  // La vista vuelve al inicio del marco para que la foto rotada se vea completa
  // cuando está en el nivel sin zoom; con zoom, sigue pudiéndose desplazar.
  if (elements.photoViewerStage) {
    elements.photoViewerStage.scrollTop = 0;
    elements.photoViewerStage.scrollLeft = 0;
  }
}

let photoViewerRequestNumber = 0;
let photoViewerCurrentMemoryId = "";
let photoViewerOriginalDisplayed = false;
let photoViewerOriginalAttempted = false;
let photoViewerOriginalLoadPromise = null;
let photoViewerNavigationMemories = [];
let photoViewerCurrentIndex = -1;
let photoViewerSurpriseRevealPending = false;
let photoViewerSwipeStart = null;
const photoViewerPointers = new Map();
let photoViewerGestureMode = "";
let photoViewerGestureWasPinch = false;
let photoViewerPinchStartDistance = 0;
let photoViewerPinchStartZoom = 1;
let photoViewerLastTap = { time: 0, x: 0, y: 0 };
const PHOTO_VIEWER_SWIPE_THRESHOLD = 52;
const PHOTO_VIEWER_DOUBLE_TAP_MS = 320;
const PHOTO_VIEWER_DOUBLE_TAP_DISTANCE = 42;

function updatePhotoViewerNavigationUI() {
  const total = photoViewerNavigationMemories.length;
  const index = photoViewerCurrentIndex;
  const showNavigation = total > 1 && index >= 0;
  if (elements.photoViewerPosition) {
    elements.photoViewerPosition.textContent = showNavigation ? `${index + 1} / ${total}` : "";
    elements.photoViewerPosition.hidden = !showNavigation;
  }
  const canNavigate = showNavigation && photoZoom <= MIN_PHOTO_ZOOM + 0.001;
  if (elements.photoViewerPrevious) {
    elements.photoViewerPrevious.hidden = !showNavigation;
    elements.photoViewerPrevious.disabled = !canNavigate || index <= 0;
  }
  if (elements.photoViewerNext) {
    elements.photoViewerNext.hidden = !showNavigation;
    elements.photoViewerNext.disabled = !canNavigate || index >= total - 1;
  }
}

function buildPhotoViewerNavigationList(memory) {
  const folderId = memory.folderId || "";
  const photos = sortMemories(state.memories.filter((item) =>
    item.mediaType === "image" && (item.folderId || "") === folderId
  ));

  if (!photos.some((item) => item.id === memory.id)) {
    photos.push(memory);
    return sortMemories(photos);
  }

  return photos;
}

function prefetchAdjacentPhotoViewerPreviews() {
  if (photoViewerCurrentIndex < 0 || !photoViewerNavigationMemories.length) return;

  [-1, 1].forEach((offset) => {
    const adjacent = photoViewerNavigationMemories[photoViewerCurrentIndex + offset];
    if (adjacent) {
      void ensurePhotoViewerPreview(adjacent).catch((error) => {
        console.warn(`No se pudo precargar la vista previa de ${adjacent.fileName || adjacent.id}:`, error);
      });
    }
  });
}

function navigatePhotoViewer(direction) {
  if (!elements.photoViewerDialog?.open || photoZoom > MIN_PHOTO_ZOOM + 0.001) return;
  if (!canLeavePhotoVoiceNoteComposer()) return;

  const nextIndex = photoViewerCurrentIndex + direction;
  if (nextIndex < 0 || nextIndex >= photoViewerNavigationMemories.length) return;

  const nextMemory = photoViewerNavigationMemories[nextIndex];
  if (!nextMemory || nextMemory.id === photoViewerCurrentMemoryId) return;
  void openPhotoViewer(nextMemory, { preserveNavigation: true });
}

function photoViewerDistance(first, second) {
  return Math.hypot(first.x - second.x, first.y - second.y);
}

function photoViewerIsDoubleTap(x, y) {
  const now = performance.now();
  const previous = photoViewerLastTap;
  const isDoubleTap = now - previous.time <= PHOTO_VIEWER_DOUBLE_TAP_MS &&
    Math.hypot(x - previous.x, y - previous.y) <= PHOTO_VIEWER_DOUBLE_TAP_DISTANCE;
  photoViewerLastTap = isDoubleTap ? { time: 0, x: 0, y: 0 } : { time: now, x, y };
  return isDoubleTap;
}

function togglePhotoViewerDoubleTapZoom() {
  if (photoZoom <= MIN_PHOTO_ZOOM + 0.001) updatePhotoZoom(Math.min(2.5, MAX_PHOTO_ZOOM));
  else updatePhotoZoom(MIN_PHOTO_ZOOM);
  if (photoZoom <= MIN_PHOTO_ZOOM + 0.001 && elements.photoViewerStage) {
    elements.photoViewerStage.scrollLeft = 0;
    elements.photoViewerStage.scrollTop = 0;
  }
}

function handlePhotoViewerPointerDown(event) {
  if (!elements.photoViewerDialog?.open || !elements.photoViewerStage?.contains(event.target)) return;
  if (event.target.closest("button")) return;
  if (event.pointerType === "mouse" && event.button !== 0) return;

  const stage = elements.photoViewerStage;
  try { stage.setPointerCapture(event.pointerId); } catch (_) { /* Algunos navegadores no permiten capturar el puntero. */ }
  photoViewerPointers.set(event.pointerId, {
    x: event.clientX,
    y: event.clientY,
    lastX: event.clientX,
    lastY: event.clientY,
    startX: event.clientX,
    startY: event.clientY,
    pointerType: event.pointerType,
  });

  if (photoViewerPointers.size >= 2) {
    const points = [...photoViewerPointers.values()];
    photoViewerGestureMode = "pinch";
    photoViewerGestureWasPinch = true;
    photoViewerPinchStartDistance = Math.max(1, photoViewerDistance(points[0], points[1]));
    photoViewerPinchStartZoom = photoZoom;
    photoViewerLastTap = { time: 0, x: 0, y: 0 };
    return;
  }

  photoViewerGestureMode = photoZoom > MIN_PHOTO_ZOOM + 0.001 ? "pan" : "swipe";
}

function handlePhotoViewerPointerMove(event) {
  const pointer = photoViewerPointers.get(event.pointerId);
  if (!pointer || !elements.photoViewerDialog?.open) return;
  pointer.x = event.clientX;
  pointer.y = event.clientY;

  if (photoViewerPointers.size >= 2) {
    const points = [...photoViewerPointers.values()];
    const currentDistance = Math.max(1, photoViewerDistance(points[0], points[1]));
    if (photoViewerGestureMode !== "pinch") {
      photoViewerGestureMode = "pinch";
      photoViewerPinchStartDistance = currentDistance;
      photoViewerPinchStartZoom = photoZoom;
    }
    updatePhotoZoom(photoViewerPinchStartZoom * (currentDistance / photoViewerPinchStartDistance));
    return;
  }

  if (photoViewerGestureMode === "pan" && photoZoom > MIN_PHOTO_ZOOM + 0.001) {
    const deltaX = event.clientX - pointer.lastX;
    const deltaY = event.clientY - pointer.lastY;
    elements.photoViewerStage.scrollLeft -= deltaX;
    elements.photoViewerStage.scrollTop -= deltaY;
  }
  pointer.lastX = event.clientX;
  pointer.lastY = event.clientY;
}

function handlePhotoViewerPointerUp(event) {
  const pointer = photoViewerPointers.get(event.pointerId);
  if (!pointer) return;
  photoViewerPointers.delete(event.pointerId);

  if (photoViewerGestureMode === "pinch") {
    if (photoViewerPointers.size === 1) {
      const remaining = [...photoViewerPointers.values()][0];
      remaining.lastX = remaining.x;
      remaining.lastY = remaining.y;
      photoViewerGestureMode = photoZoom > MIN_PHOTO_ZOOM + 0.001 ? "pan" : "swipe";
    } else if (photoViewerPointers.size === 0) {
      photoViewerGestureMode = "";
      photoViewerGestureWasPinch = false;
    }
    return;
  }

  if (photoViewerGestureWasPinch) {
    if (photoViewerPointers.size === 0) {
      photoViewerGestureWasPinch = false;
      photoViewerGestureMode = "";
    }
    return;
  }

  const deltaX = event.clientX - pointer.startX;
  const deltaY = event.clientY - pointer.startY;
  const movedDistance = Math.hypot(deltaX, deltaY);

  if (photoViewerGestureMode === "swipe" && photoZoom <= MIN_PHOTO_ZOOM + 0.001) {
    if (Math.abs(deltaX) >= PHOTO_VIEWER_SWIPE_THRESHOLD && Math.abs(deltaX) >= Math.abs(deltaY) * 1.25) {
      photoViewerLastTap = { time: 0, x: 0, y: 0 };
      navigatePhotoViewer(deltaX < 0 ? 1 : -1);
    } else if (movedDistance < 12 && photoViewerIsDoubleTap(event.clientX, event.clientY)) {
      togglePhotoViewerDoubleTapZoom();
    }
  } else if (photoViewerGestureMode === "pan") {
    if (movedDistance < 12 && photoViewerIsDoubleTap(event.clientX, event.clientY)) {
      togglePhotoViewerDoubleTapZoom();
    }
  }

  photoViewerGestureMode = "";
  if (photoViewerPointers.size === 0) photoViewerSwipeStart = null;
}

function setPhotoViewerQualityLoading(visible) {
  if (elements.photoViewerQualitySpinner) elements.photoViewerQualitySpinner.hidden = !visible;
}

async function decodeImageUrl(url) {
  if (!url) throw new Error("No se recibió una dirección de imagen.");
  const probe = new Image();
  probe.src = url;
  if (typeof probe.decode === "function") {
    await probe.decode();
    return;
  }
  await new Promise((resolve, reject) => {
    probe.onload = resolve;
    probe.onerror = () => reject(new Error("El navegador no pudo decodificar la imagen."));
  });
}

async function showPhotoViewerImage(url, requestNumber) {
  if (!url) return false;
  await decodeImageUrl(url);
  if (requestNumber !== photoViewerRequestNumber || !elements.photoViewerDialog?.open) return false;

  const image = elements.photoViewerImage;
  image.src = url;
  image.hidden = false;
  if (elements.photoViewerImageFrame) elements.photoViewerImageFrame.hidden = false;

  if (photoViewerSurpriseRevealPending && elements.photoViewerImageFrame) {
    photoViewerSurpriseRevealPending = false;
    elements.photoViewerImageFrame.classList.remove("is-surprise-reveal");
    void elements.photoViewerImageFrame.offsetWidth;
    elements.photoViewerImageFrame.classList.add("is-surprise-reveal");
    elements.photoViewerImageFrame.addEventListener("animationend", (event) => {
      if (event.animationName === "surprise-photo-focus") {
        elements.photoViewerImageFrame?.classList.remove("is-surprise-reveal");
      }
    }, { once: true });
  }

  if (typeof image.decode === "function") {
    await image.decode();
  } else if (!image.complete || !image.naturalWidth) {
    await new Promise((resolve, reject) => {
      const onLoad = () => {
        cleanup();
        resolve();
      };
      const onError = () => {
        cleanup();
        reject(new Error("El navegador no pudo terminar de mostrar la fotografía."));
      };
      const cleanup = () => {
        image.removeEventListener("load", onLoad);
        image.removeEventListener("error", onError);
      };
      image.addEventListener("load", onLoad, { once: true });
      image.addEventListener("error", onError, { once: true });
    });
  }

  if (requestNumber !== photoViewerRequestNumber || !elements.photoViewerDialog?.open) return false;
  updatePhotoZoom(photoZoom);
  return true;
}

async function getOriginalBlobForMemory(memory, onProgress = null) {
  if (!memory?.driveFileId) throw new Error("No encontramos el archivo original de este recuerdo.");

  // Los recuerdos subidos en esta misma sesión pueden conservar el File
  // original en memoria; evita volver a descargarlo desde Drive.
  if (memory.file instanceof Blob && memory.file.size > 0) {
    onProgress?.(1, memory.file.size, memory.file.size, 1, 1, "cache");
    return memory.file;
  }

  // Reutiliza primero una URL que ya esté disponible en esta sesión. Si quedó
  // obsoleta (por ejemplo, después de liberar una URL temporal), continúa con
  // la caché persistente o Drive en lugar de dejar la operación detenida.
  const existingUrl = memory.originalUrl || memory.fileUrl || "";
  if (existingUrl) {
    try {
      const response = await fetch(existingUrl);
      if (!response.ok) throw new Error(`La copia local respondió HTTP ${response.status}.`);
      const blob = await response.blob();
      if (blob.size > 0) {
        onProgress?.(1, blob.size, blob.size, 1, 1, "cache");
        return blob;
      }
    } catch (error) {
      console.warn("La URL local de la fotografía ya no está disponible; se buscará otra copia.", error);
      memory.originalUrl = "";
    }
  }

  try {
    const cachedOriginalUrl = await getCachedImageObjectUrl(`original:${memory.driveFileId}`);
    if (cachedOriginalUrl) {
      const response = await fetch(cachedOriginalUrl);
      if (!response.ok) throw new Error(`La caché local respondió HTTP ${response.status}.`);
      const blob = await response.blob();
      if (blob.size > 0) {
        memory.originalUrl = cachedOriginalUrl;
        onProgress?.(1, blob.size, blob.size, 1, 1, "cache");
        return blob;
      }
    }
  } catch (error) {
    console.warn("No se pudo reutilizar la fotografía desde la caché; se recuperará desde Drive.", error);
  }

  return downloadMemoryBlobFromDrive(memory, onProgress);
}

async function loadOriginalPhotoForCurrentViewer() {
  if (!photoViewerCurrentMemoryId || photoViewerOriginalDisplayed || photoViewerOriginalAttempted) return photoViewerOriginalLoadPromise;
  if (photoViewerOriginalLoadPromise) return photoViewerOriginalLoadPromise;

  const requestNumber = photoViewerRequestNumber;
  const memoryId = photoViewerCurrentMemoryId;
  const memory = state.memories.find((item) => item.id === memoryId);
  if (!memory?.driveFileId) return null;

  photoViewerOriginalAttempted = true;
  setPhotoViewerQualityLoading(true);
  photoViewerOriginalLoadPromise = (async () => {
    try {
      const originalBlob = await getOriginalBlobForMemory(memory);
      const current = state.memories.find((item) => item.id === memoryId);
      if (!current) return;

      let cachedOriginalUrl = "";
      if (originalBlob.size <= MAX_OPTIMIZED_IMAGE_BYTES) {
        cachedOriginalUrl = await cacheImageBlobAndGetUrl(`original:${current.driveFileId}`, originalBlob);
      }
      const originalUrl = current.originalUrl || current.fileUrl || cachedOriginalUrl || registerObjectUrl(originalBlob);
      current.originalUrl = originalUrl;
      const isCurrentViewer = requestNumber === photoViewerRequestNumber &&
        photoViewerCurrentMemoryId === memoryId && elements.photoViewerDialog?.open;

      if (isCurrentViewer) {
        photoViewerOriginalDisplayed = true;
        await showPhotoViewerImage(originalUrl, requestNumber);
        setPhotoViewerQualityLoading(false);
      }

      // Los recuerdos antiguos no tienen una copia optimizada. Se crea una vez,
      // en segundo plano, sin bloquear la visualización de la foto original.
      if (!current.optimizedDriveFileId) {
        void ensureOptimizedCopyForLegacyMemory(current, originalBlob);
      }
    } catch (error) {
      console.error(`No se pudo cargar la fotografía original ${memory.fileName || memory.id}:`, error);
      if (requestNumber === photoViewerRequestNumber && elements.photoViewerDialog?.open) {
        setPhotoViewerQualityLoading(false);
        if (elements.photoViewerStatus) {
          elements.photoViewerStatus.textContent = `La vista previa sigue disponible, pero no pudimos cargar la fotografía en resolución completa. ${getFriendlyErrorMessage(error, { action: "get-media", fileName: memory.fileName })}`;
          elements.photoViewerStatus.hidden = false;
        }
      }
    } finally {
      if (requestNumber === photoViewerRequestNumber) photoViewerOriginalLoadPromise = null;
    }
  })();

  return photoViewerOriginalLoadPromise;
}

function formatVoiceNoteDuration(durationMs) {
  const totalSeconds = Math.max(0, Math.floor(Number(durationMs || 0) / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function updateVoiceNoteRecordingUI() {
  const recording = state.voiceNoteRecorder?.state === "recording";
  const composerOpen = Boolean(elements.photoVoiceNoteComposer && !elements.photoVoiceNoteComposer.hidden);
  const currentMemory = state.memories.find((item) => item.id === photoViewerCurrentMemoryId);
  if (elements.photoVoiceNoteStart) elements.photoVoiceNoteStart.disabled = recording || state.voiceNotePendingBlob instanceof Blob;
  if (elements.photoVoiceNoteStop) elements.photoVoiceNoteStop.disabled = !recording;
  if (elements.photoVoiceNoteSave) elements.photoVoiceNoteSave.disabled = !(state.voiceNotePendingBlob instanceof Blob) || state.voiceNotePendingBlob.size === 0;
  if (elements.photoAddVoiceNote) elements.photoAddVoiceNote.disabled = !currentMemory?.driveFileId || recording || composerOpen;
}

function renderPhotoVoiceNotes(memory) {
  const area = elements.photoVoiceNotesArea;
  const list = elements.photoVoiceNoteList;
  if (!area || !list) return;
  const notes = Array.isArray(memory?.voiceNotes) ? memory.voiceNotes : [];
  area.hidden = memory?.mediaType !== "image";
  list.replaceChildren();

  if (!notes.length) {
    list.append(makeElement("p", "photo-voice-note-empty", "Todavía no hay mensajes de voz asociados a esta foto."));
  }

  notes.forEach((note) => {
    const item = makeElement("article", "photo-voice-note-item");
    const details = makeElement("div", "photo-voice-note-details");
    details.append(
      makeElement("strong", "photo-voice-note-name", note.fileName || "Mensaje de voz"),
      makeElement("small", "photo-voice-note-meta", `${formatVoiceNoteDuration(note.durationMs)}${note.createdAt ? ` · ${formatDateTime(note.createdAt)}` : ""}`),
    );
    const actions = makeElement("div", "photo-voice-note-item-actions");
    const audio = document.createElement("audio");
    audio.controls = true;
    audio.preload = "none";
    audio.hidden = true;
    const playButton = makeElement("button", "button button-quiet photo-voice-note-play", "Escuchar");
    playButton.type = "button";
    playButton.addEventListener("click", async () => {
      playButton.disabled = true;
      playButton.textContent = "Preparando…";
      try {
        let url = state.voiceNoteObjectUrls.get(note.id) || "";
        if (!url) {
          const result = await callDriveBridge("get-voice-note", { memoryId: memory.id, noteId: note.id });
          if (!result?.dataUrl) throw new Error("Drive no devolvió el mensaje de voz.");
          const blob = await dataUrlToBlob(result.dataUrl);
          url = URL.createObjectURL(blob);
          state.voiceNoteObjectUrls.set(note.id, url);
        }
        audio.src = url;
        audio.hidden = false;
        playButton.hidden = true;
        await audio.play().catch(() => {});
      } catch (error) {
        console.error("No se pudo recuperar el mensaje de voz:", error);
        showFavoriteToast(`No pudimos reproducir el mensaje. ${getFriendlyErrorMessage(error, { action: "get-voice-note", fileName: note.fileName })}`, true);
        playButton.disabled = false;
        playButton.textContent = "Reintentar";
      }
    });

    const deleteButton = makeElement("button", "button button-quiet photo-voice-note-delete", "Eliminar");
    deleteButton.type = "button";
    deleteButton.addEventListener("click", async () => {
      if (!window.confirm(`¿Eliminar el mensaje de voz «${note.fileName || "Mensaje de voz"}»?`)) return;
      deleteButton.disabled = true;
      try {
        await callDriveBridge("delete-voice-note", { memoryId: memory.id, noteId: note.id });
        const current = state.memories.find((item) => item.id === memory.id);
        if (current) current.voiceNotes = (current.voiceNotes || []).filter((item) => item.id !== note.id);
        const objectUrl = state.voiceNoteObjectUrls.get(note.id);
        if (objectUrl) URL.revokeObjectURL(objectUrl);
        state.voiceNoteObjectUrls.delete(note.id);
        renderPhotoVoiceNotes(current || memory);
        showFavoriteToast("Mensaje de voz eliminado.");
      } catch (error) {
        console.error("No se pudo eliminar el mensaje de voz:", error);
        showFavoriteToast(`No pudimos eliminar el mensaje. ${getFriendlyErrorMessage(error, { action: "delete-voice-note" })}`, true);
        deleteButton.disabled = false;
      }
    });
    actions.append(playButton, deleteButton);
    item.append(details, actions, audio);
    list.append(item);
  });
  if (elements.photoVoiceNoteComposer) elements.photoVoiceNoteComposer.hidden = true;
  updateVoiceNoteRecordingUI();
}

function clearPhotoVoiceNoteComposer() {
  const activeRecorder = state.voiceNoteRecorder && state.voiceNoteRecorder.state !== "inactive";
  if (activeRecorder) {
    state.voiceNoteCancelRequested = true;
    try { state.voiceNoteRecorder.stop(); } catch (_) { /* Si ya se detuvo, el evento stop finalizará la limpieza. */ }
  } else {
    state.voiceNoteCancelRequested = false;
    state.voiceNoteRecorder = null;
    stopStream(state.voiceNoteStream);
    state.voiceNoteStream = null;
    state.voiceNoteChunks = [];
  }

  if (state.voiceNoteTimer) window.clearInterval(state.voiceNoteTimer);
  state.voiceNoteTimer = null;
  state.voiceNotePendingBlob = null;
  state.voiceNotePendingId = "";
  state.voiceNoteDurationMs = 0;
  state.voiceNoteStartedAt = 0;
  if (state.voiceNotePendingUrl) URL.revokeObjectURL(state.voiceNotePendingUrl);
  state.voiceNotePendingUrl = "";
  if (elements.photoVoiceNotePreview) {
    elements.photoVoiceNotePreview.pause();
    elements.photoVoiceNotePreview.removeAttribute("src");
    elements.photoVoiceNotePreview.hidden = true;
    elements.photoVoiceNotePreview.load();
  }
  if (elements.photoVoiceNoteComposer) elements.photoVoiceNoteComposer.hidden = true;
  updateVoiceNoteRecordingUI();
}

function openPhotoVoiceNoteComposer() {
  const memory = state.memories.find((item) => item.id === photoViewerCurrentMemoryId);
  if (!memory || memory.mediaType !== "image" || !memory.driveFileId) return;
  clearPhotoVoiceNoteComposer();
  state.voiceNoteTargetMemoryId = memory.id;
  if (elements.photoVoiceNoteComposer) elements.photoVoiceNoteComposer.hidden = false;
  if (elements.photoVoiceNoteStatus) elements.photoVoiceNoteStatus.textContent = "Podés grabar hasta 3 minutos. El mensaje quedará asociado a esta fotografía.";
  updateVoiceNoteRecordingUI();
  elements.photoVoiceNoteStart?.focus({ preventScroll: true });
}

async function startPhotoVoiceNoteRecording() {
  if (!state.voiceNoteTargetMemoryId || state.voiceNoteRecorder?.state === "recording" || state.voiceNotePendingBlob instanceof Blob) return;
  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
    if (elements.photoVoiceNoteStatus) elements.photoVoiceNoteStatus.textContent = "Este navegador no permite grabar audio. Probá desde Chrome o desde otro navegador compatible.";
    return;
  }

  try {
    state.voiceNoteStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const preferredTypes = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg;codecs=opus"];
    const mimeType = preferredTypes.find((type) => MediaRecorder.isTypeSupported?.(type)) || "";
    state.voiceNoteRecorder = new MediaRecorder(state.voiceNoteStream, mimeType ? { mimeType } : undefined);
    state.voiceNoteChunks = [];
    state.voiceNoteCancelRequested = false;
    state.voiceNoteStartedAt = Date.now();
    state.voiceNoteDurationMs = 0;

    state.voiceNoteRecorder.addEventListener("dataavailable", (event) => {
      if (event.data?.size) state.voiceNoteChunks.push(event.data);
    });

    state.voiceNoteRecorder.addEventListener("stop", () => {
      const recorder = state.voiceNoteRecorder;
      const wasCanceled = state.voiceNoteCancelRequested;
      const blob = new Blob(state.voiceNoteChunks, { type: recorder?.mimeType || "audio/webm" });
      state.voiceNoteRecorder = null;
      stopStream(state.voiceNoteStream);
      state.voiceNoteStream = null;
      state.voiceNoteChunks = [];
      if (state.voiceNoteTimer) window.clearInterval(state.voiceNoteTimer);
      state.voiceNoteTimer = null;
      state.voiceNoteCancelRequested = false;
      updateVoiceNoteRecordingUI();
      if (wasCanceled) return;
      state.voiceNoteDurationMs = Math.max(0, Date.now() - state.voiceNoteStartedAt);
      state.voiceNoteStartedAt = 0;
      if (!blob.size) {
        if (elements.photoVoiceNoteStatus) elements.photoVoiceNoteStatus.textContent = "No se grabó audio. Podés intentarlo nuevamente.";
        return;
      }
      if (blob.size > MAX_VOICE_NOTE_BYTES) {
        if (elements.photoVoiceNoteStatus) elements.photoVoiceNoteStatus.textContent = "El mensaje supera los 10 MB. Grabá uno más breve para poder guardarlo.";
        return;
      }
      state.voiceNotePendingBlob = blob;
      state.voiceNotePendingId = createId();
      state.voiceNotePendingUrl = URL.createObjectURL(blob);
      if (elements.photoVoiceNotePreview) {
        elements.photoVoiceNotePreview.src = state.voiceNotePendingUrl;
        elements.photoVoiceNotePreview.hidden = false;
      }
      if (elements.photoVoiceNoteStatus) {
        elements.photoVoiceNoteStatus.textContent = `Grabación lista (${formatVoiceNoteDuration(state.voiceNoteDurationMs)}). Escuchala antes de guardarla.`;
      }
      updateVoiceNoteRecordingUI();
    });

    state.voiceNoteRecorder.addEventListener("error", (event) => {
      console.error("Error del grabador de mensajes de voz:", event.error || event);
      if (elements.photoVoiceNoteStatus) elements.photoVoiceNoteStatus.textContent = "La grabación se interrumpió. Revisá el permiso del micrófono e intentá otra vez.";
      clearPhotoVoiceNoteComposer();
    });

    state.voiceNoteRecorder.start(1000);
    state.voiceNoteTimer = window.setInterval(() => {
      if (state.voiceNoteRecorder?.state !== "recording") return;
      const elapsed = Date.now() - state.voiceNoteStartedAt;
      if (elements.photoVoiceNoteStatus) elements.photoVoiceNoteStatus.textContent = `Grabando… ${formatVoiceNoteDuration(elapsed)} / 03:00`;
      if (elapsed >= MAX_VOICE_NOTE_DURATION_MS) stopPhotoVoiceNoteRecording();
    }, 500);
    if (elements.photoVoiceNoteStatus) elements.photoVoiceNoteStatus.textContent = "Grabando… 00:00 / 03:00";
    updateVoiceNoteRecordingUI();
  } catch (error) {
    console.error("No se pudo iniciar el mensaje de voz:", error);
    stopStream(state.voiceNoteStream);
    state.voiceNoteStream = null;
    const message = error?.name === "NotAllowedError"
      ? "El navegador no permitió usar el micrófono. Habilitá el permiso para este sitio."
      : error?.name === "NotFoundError"
        ? "No encontramos un micrófono disponible en este dispositivo."
        : "No pudimos iniciar la grabación. Comprobá el micrófono e intentá nuevamente.";
    if (elements.photoVoiceNoteStatus) elements.photoVoiceNoteStatus.textContent = message;
  }
}

function stopPhotoVoiceNoteRecording() {
  if (state.voiceNoteRecorder && state.voiceNoteRecorder.state === "recording") {
    try { state.voiceNoteRecorder.stop(); } catch (error) {
      console.warn("No se pudo detener la grabación:", error);
    }
  }
}

function cancelPhotoVoiceNote() {
  clearPhotoVoiceNoteComposer();
  state.voiceNoteTargetMemoryId = "";
}

async function savePhotoVoiceNote() {
  const blob = state.voiceNotePendingBlob;
  const memoryId = state.voiceNoteTargetMemoryId;
  if (!(blob instanceof Blob) || !blob.size || blob.size > MAX_VOICE_NOTE_BYTES || !memoryId) return;
  const memory = state.memories.find((item) => item.id === memoryId);
  if (!memory || memory.mediaType !== "image") return;
  if (elements.photoVoiceNoteSave) elements.photoVoiceNoteSave.disabled = true;
  if (elements.photoVoiceNoteStatus) elements.photoVoiceNoteStatus.textContent = "Guardando tu mensaje de voz…";

  try {
    const mimeType = blob.type || "audio/webm";
    const extension = mimeType.includes("mp4") ? "m4a" : mimeType.includes("ogg") ? "ogg" : "webm";
    const fileName = `mensaje-de-voz-${new Date().toISOString().replace(/[:.]/g, "-")}.${extension}`;
    const base64 = await fileToBase64(blob, null, MAX_VOICE_NOTE_BYTES);
    const note = await callDriveBridge("add-voice-note", {
      memoryId,
      noteId: state.voiceNotePendingId || createId(),
      fileName,
      mimeType,
      base64,
      durationMs: state.voiceNoteDurationMs,
    });
    if (!Array.isArray(memory.voiceNotes)) memory.voiceNotes = [];
    memory.voiceNotes.push(note);
    clearPhotoVoiceNoteComposer();
    state.voiceNoteTargetMemoryId = memoryId;
    renderPhotoVoiceNotes(memory);
    showFavoriteToast("Mensaje de voz guardado junto a la fotografía ♥");
  } catch (error) {
    console.error("No se pudo guardar el mensaje de voz:", error);
    if (elements.photoVoiceNoteStatus) elements.photoVoiceNoteStatus.textContent = `No pudimos guardar el mensaje. ${getFriendlyErrorMessage(error, { action: "add-voice-note", fileSize: blob.size })}`;
    if (elements.photoVoiceNoteSave) elements.photoVoiceNoteSave.disabled = false;
  }
}

function canLeavePhotoVoiceNoteComposer() {
  if (state.voiceNoteRecorder?.state === "recording") {
    showFavoriteToast("Terminá la grabación antes de cambiar de fotografía.", true);
    return false;
  }
  if (state.voiceNotePendingBlob) {
    const discard = window.confirm("Tenés un mensaje de voz sin guardar. ¿Querés descartarlo y continuar?");
    if (!discard) return false;
    cancelPhotoVoiceNote();
  }
  return true;
}

elements.photoAddVoiceNote?.addEventListener("click", openPhotoVoiceNoteComposer);
elements.photoVoiceNoteStart?.addEventListener("click", () => { void startPhotoVoiceNoteRecording(); });
elements.photoVoiceNoteStop?.addEventListener("click", stopPhotoVoiceNoteRecording);
elements.photoVoiceNoteCancel?.addEventListener("click", cancelPhotoVoiceNote);
elements.photoVoiceNoteSave?.addEventListener("click", () => { void savePhotoVoiceNote(); });

async function openPhotoViewer(memory, { preserveNavigation = false, surpriseReveal = false } = {}) {
  if (!elements.photoViewerDialog || !elements.photoViewerImage || !memory?.driveFileId) return;

  if (!preserveNavigation || !photoViewerNavigationMemories.length) {
    photoViewerNavigationMemories = buildPhotoViewerNavigationList(memory);
  }
  photoViewerCurrentIndex = photoViewerNavigationMemories.findIndex((item) => item.id === memory.id);
  if (photoViewerCurrentIndex < 0) {
    photoViewerNavigationMemories = buildPhotoViewerNavigationList(memory);
    photoViewerCurrentIndex = photoViewerNavigationMemories.findIndex((item) => item.id === memory.id);
  }
  updatePhotoViewerNavigationUI();

  const requestNumber = ++photoViewerRequestNumber;
  photoViewerLastTap = { time: 0, x: 0, y: 0 };
  const image = elements.photoViewerImage;
  const imageFrame = elements.photoViewerImageFrame;
  const dialog = elements.photoViewerDialog;
  photoViewerSurpriseRevealPending = Boolean(surpriseReveal);
  imageFrame?.classList.remove("is-surprise-reveal");
  photoViewerCurrentMemoryId = memory.id;
  photoViewerOriginalDisplayed = false;
  photoViewerOriginalAttempted = false;
  photoViewerOriginalLoadPromise = null;

  stopPhotoViewerLoadingMessages();
  image.onload = null;
  image.onerror = null;
  image.removeAttribute("src");
  image.hidden = true;
  if (imageFrame) imageFrame.hidden = true;
  setPhotoViewerQualityLoading(false);

  if (elements.photoViewerLoading) elements.photoViewerLoading.hidden = false;
  if (elements.photoViewerStatus) {
    elements.photoViewerStatus.hidden = true;
    elements.photoViewerStatus.textContent = "";
  }

  const photoTitle = memory.fileName || "Recuerdo sin título";
  const individualDescription = String(memory.description || "").trim();
  const generalDescription = String(memory.generalDescription || "").trim();

  image.alt = [photoTitle, individualDescription, generalDescription].filter(Boolean).join(". ") || "Foto ampliada";
  if (elements.photoViewerCaption) elements.photoViewerCaption.textContent = photoTitle;
  if (elements.photoViewerDescription) {
    elements.photoViewerDescription.textContent = individualDescription;
    elements.photoViewerDescription.hidden = !individualDescription;
  }
  if (elements.photoViewerGeneralDescription) {
    const showGeneralDescription = Boolean(generalDescription && generalDescription !== individualDescription);
    elements.photoViewerGeneralDescription.textContent = showGeneralDescription
      ? `Descripción general: ${generalDescription}`
      : "";
    elements.photoViewerGeneralDescription.hidden = !showGeneralDescription;
  }
  if (elements.photoViewerDescriptionArea) {
    elements.photoViewerDescriptionArea.hidden = !(individualDescription || (generalDescription && generalDescription !== individualDescription));
  }
  renderPhotoVoiceNotes(memory);
  if (elements.photoViewerStage) {
    elements.photoViewerStage.scrollTop = 0;
    elements.photoViewerStage.scrollLeft = 0;
  }

  photoRotation = 0;
  photoZoom = 1;
  if (typeof dialog.showModal === "function" && !dialog.open) dialog.showModal();
  if (!dialog.open) return;
  updatePhotoZoom(1);

  // La precarga de las fotos vecinas comienza sin esperar a la versión de alta resolución.
  prefetchAdjacentPhotoViewerPreviews();

  try {
    const previewUrl = await ensurePhotoViewerPreview(memory);

    if (requestNumber !== photoViewerRequestNumber || !dialog.open) return;

    let displayedUrl = "";
    if (previewUrl) {
      // La miniatura se muestra antes de solicitar cualquier archivo pesado.
      setPhotoViewerQualityLoading(true);
      const previewShown = await showPhotoViewerImage(previewUrl, requestNumber);
      if (!previewShown) return;
      displayedUrl = previewUrl;
      if (elements.photoViewerLoading) elements.photoViewerLoading.hidden = true;
    } else {
      if (elements.photoViewerLoading) elements.photoViewerLoading.hidden = false;
      startPhotoViewerLoadingMessages();
    }

    const existingOriginalUrl = memory.originalUrl || memory.fileUrl || "";
    if (existingOriginalUrl && !memory.optimizedDriveFileId && !memory.optimizedUrl) photoViewerOriginalDisplayed = true;

    // Primero se busca una copia optimizada persistente en IndexedDB.
    let optimizedUrl = memory.optimizedUrl || "";
    if (!optimizedUrl && memory.optimizedDriveFileId) {
      optimizedUrl = await getCachedImageObjectUrl(getOptimizedCacheKey(memory));
    }

    if (!optimizedUrl && memory.optimizedDriveFileId) {
      const result = await callDriveBridge("get-optimized-media", { fileId: memory.driveFileId });
      if (!result?.dataUrl) throw new Error("Drive no devolvió la versión optimizada de la fotografía.");
      const optimizedBlob = await dataUrlToBlob(result.dataUrl);
      optimizedUrl = await cacheImageBlobAndGetUrl(getOptimizedCacheKey(memory), optimizedBlob);
    }

    if (requestNumber !== photoViewerRequestNumber || !dialog.open) return;

    if (optimizedUrl) {
      memory.optimizedUrl = optimizedUrl;
      if (optimizedUrl !== displayedUrl) {
        await showPhotoViewerImage(optimizedUrl, requestNumber);
      }
      setPhotoViewerQualityLoading(false);
      if (elements.photoViewerLoading) elements.photoViewerLoading.hidden = true;
      stopPhotoViewerLoadingMessages();
      // El original completo queda reservado para cuando el usuario amplíe.
      return;
    }

    // Compatibilidad con recuerdos anteriores que todavía no tienen versión optimizada.
    // En la primera apertura se obtiene el original y luego se genera la copia rápida.
    if (existingOriginalUrl) {
      await showPhotoViewerImage(existingOriginalUrl, requestNumber);
      setPhotoViewerQualityLoading(false);
      if (elements.photoViewerLoading) elements.photoViewerLoading.hidden = true;
      stopPhotoViewerLoadingMessages();
      const originalBlob = await getOriginalBlobForMemory(memory);
      if (!memory.optimizedDriveFileId) void ensureOptimizedCopyForLegacyMemory(memory, originalBlob);
      return;
    }

    await loadOriginalPhotoForCurrentViewer();
    if (requestNumber === photoViewerRequestNumber && elements.photoViewerLoading) {
      elements.photoViewerLoading.hidden = true;
      stopPhotoViewerLoadingMessages();
    }

  } catch (error) {
    if (requestNumber !== photoViewerRequestNumber || !dialog.open) return;
    console.error(`No se pudo cargar una versión de mayor calidad para ${memory.fileName || memory.id}:`, error);

    // Si falla la copia optimizada, se intenta el original para que el usuario
    // no quede limitado a una miniatura de baja resolución.
    if (memory.optimizedDriveFileId && !photoViewerOriginalAttempted) {
      await loadOriginalPhotoForCurrentViewer();
      return;
    }

    if (image.hidden && elements.photoViewerLoading) elements.photoViewerLoading.hidden = true;
    setPhotoViewerQualityLoading(false);
    stopPhotoViewerLoadingMessages();
    if (elements.photoViewerStatus) {
      elements.photoViewerStatus.textContent = image.hidden
        ? `No pudimos mostrar esta fotografía. ${getFriendlyErrorMessage(error, { action: "get-optimized-media", fileName: memory.fileName })}`
        : `La vista previa sigue disponible, pero no pudimos cargar una versión de mayor calidad. ${getFriendlyErrorMessage(error, { action: "get-optimized-media", fileName: memory.fileName })}`;
      elements.photoViewerStatus.hidden = false;
    }
  }
}

function closePhotoViewer() {
  if (!canLeavePhotoVoiceNoteComposer()) return;
  if (state.voiceNoteTimer) window.clearInterval(state.voiceNoteTimer);
  state.voiceNoteTimer = null;
  state.voiceNoteObjectUrls.forEach((url) => URL.revokeObjectURL(url));
  state.voiceNoteObjectUrls.clear();
  photoViewerRequestNumber += 1;
  photoViewerCurrentMemoryId = "";
  photoViewerNavigationMemories = [];
  photoViewerCurrentIndex = -1;
  photoViewerSurpriseRevealPending = false;
  elements.photoViewerImageFrame?.classList.remove("is-surprise-reveal");
  photoViewerSwipeStart = null;
  photoViewerPointers.clear();
  photoViewerGestureMode = "";
  photoViewerGestureWasPinch = false;
  photoViewerLastTap = { time: 0, x: 0, y: 0 };
  updatePhotoViewerNavigationUI();
  elements.photoViewerDialog?.classList.remove("is-zoomed");
  photoViewerOriginalDisplayed = false;
  photoViewerOriginalAttempted = false;
  photoViewerOriginalLoadPromise = null;
  setPhotoViewerQualityLoading(false);
  stopPhotoViewerLoadingMessages();
  if (elements.photoViewerDialog?.open) elements.photoViewerDialog.close();
}

function getSafeDownloadName(fileName) {
  const safeName = String(fileName || "recuerdo")
    .replace(/[\\/:*?"<>|\u0000-\u001f]/g, "-")
    .trim()
    .slice(0, 180);
  return safeName || "recuerdo";
}

async function downloadCurrentPhoto() {
  const memory = state.memories.find((item) => item.id === photoViewerCurrentMemoryId);
  const button = elements.photoDownloadButton;
  if (!memory?.driveFileId || memory.mediaType !== "image" || button?.disabled) return;

  if (button) {
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
  }

  showFavoriteToast("Preparando la fotografía original para descargar...");
  try {
    const originalBlob = await getOriginalBlobForMemory(memory);
    const objectUrl = URL.createObjectURL(originalBlob);
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = getSafeDownloadName(memory.fileName);
    link.hidden = true;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 30000);
    showFavoriteToast("Descarga de la fotografía original iniciada.");
  } catch (error) {
    console.error("No se pudo descargar la fotografía original:", error);
    showFavoriteToast(`No se pudo descargar la fotografía. ${error.message || error}`, true);
  } finally {
    if (button) {
      button.disabled = false;
      button.removeAttribute("aria-busy");
    }
  }
}

if (elements.photoViewerDialog) {
  elements.photoViewerDialog.addEventListener("close", () => {
    photoViewerRequestNumber += 1;
    photoViewerCurrentMemoryId = "";
    photoViewerNavigationMemories = [];
    photoViewerCurrentIndex = -1;
    photoViewerSwipeStart = null;
    photoViewerPointers.clear();
    photoViewerGestureMode = "";
    photoViewerLastTap = { time: 0, x: 0, y: 0 };
    updatePhotoViewerNavigationUI();
    elements.photoViewerDialog?.classList.remove("is-zoomed");
    photoViewerOriginalDisplayed = false;
    photoViewerOriginalAttempted = false;
    photoViewerOriginalLoadPromise = null;
    setPhotoViewerQualityLoading(false);
    stopPhotoViewerLoadingMessages();
  });
}

// Recalcular el ajuste cuando cambia la orientación o el área visible del navegador móvil.
function refreshPhotoViewerFit() {
  if (!elements.photoViewerDialog?.open || !elements.photoViewerImage?.naturalWidth) return;

  window.requestAnimationFrame(() => {
    if (!elements.photoViewerDialog?.open) return;
    updatePhotoZoom(photoZoom);
  });
}

window.addEventListener("resize", refreshPhotoViewerFit);
window.visualViewport?.addEventListener("resize", refreshPhotoViewerFit);



// ---------- Reproductor de videos ----------

function resetVideoViewer() {
  const video = elements.videoViewerPlayer;
  if (!video) return;

  video.pause();
  video.removeAttribute("src");
  video.load();
  if (elements.videoViewerStatus) {
    elements.videoViewerStatus.textContent = "";
    elements.videoViewerStatus.hidden = true;
    elements.videoViewerStatus.classList.remove("is-loading");
  }
}

async function openVideoViewer(memory) {
  const dialog = elements.videoViewerDialog;
  const video = elements.videoViewerPlayer;
  if (!dialog || !video || !memory?.driveFileId) return;

  const requestNumber = ++videoViewerRequestNumber;
  resetVideoViewer();
  if (elements.videoViewerTitle) {
    elements.videoViewerTitle.textContent = memory.fileName || memory.description || "Reproduciendo video";
  }

  video.controls = true;
  video.autoplay = true;
  video.muted = false;
  video.playsInline = true;
  video.preload = "auto";

  if (!dialog.open) dialog.showModal();

  // Se solicita pantalla completa durante el gesto directo del usuario.
  // Si el navegador no lo permite, el diálogo ya ocupa toda la pantalla.
  try {
    if (typeof video.requestFullscreen === "function") {
      const fullscreenRequest = video.requestFullscreen();
      fullscreenRequest?.catch(() => {});
    } else if (typeof video.webkitEnterFullscreen === "function" && memory.fileUrl) {
      video.webkitEnterFullscreen();
    }
  } catch (error) {
    console.info("El navegador mantendrá el video dentro del visor de la aplicación:", error);
  }

  try {
    let videoUrl = memory.fileUrl || "";
    if (!videoUrl) {
      if (elements.videoViewerStatus) {
        elements.videoViewerStatus.textContent = "Preparando el video para reproducirlo…";
        elements.videoViewerStatus.hidden = false;
        elements.videoViewerStatus.classList.add("is-loading");
      }
      const blob = await downloadMemoryBlobFromDrive(memory, (fraction, loadedBytes, totalBytes, chunkNumber, totalChunks) => {
        if (requestNumber !== videoViewerRequestNumber || !dialog.open || !elements.videoViewerStatus) return;
        const percent = Math.min(100, Math.floor(fraction * 100));
        elements.videoViewerStatus.textContent = `Preparando el video… ${percent}% (${formatBytes(loadedBytes)} de ${formatBytes(totalBytes)})`;
      });
      videoUrl = registerObjectUrl(blob);
      memory.fileUrl = videoUrl;
      memory.videoNeedsOnDemand = false;
    }

    if (requestNumber !== videoViewerRequestNumber || !dialog.open) return;
    video.src = videoUrl;
    video.load();
    if (elements.videoViewerStatus) {
      elements.videoViewerStatus.hidden = true;
      elements.videoViewerStatus.classList.remove("is-loading");
    }

    const playback = video.play();
    playback?.catch((error) => {
      console.warn("El navegador no pudo iniciar automáticamente el video:", error);
      if (requestNumber === videoViewerRequestNumber && elements.videoViewerStatus) {
        elements.videoViewerStatus.textContent = "El video ya está preparado. Tocá reproducir en los controles para comenzar.";
        elements.videoViewerStatus.hidden = false;
        elements.videoViewerStatus.classList.remove("is-loading");
      }
    });
  } catch (error) {
    console.error(`No se pudo preparar el video ${memory.fileName || memory.id}:`, error);
    if (requestNumber === videoViewerRequestNumber && elements.videoViewerStatus) {
      elements.videoViewerStatus.textContent = `No pudimos preparar este video. ${getFriendlyErrorMessage(error, { action: "get-media", fileName: memory.fileName })}`;
      elements.videoViewerStatus.hidden = false;
      elements.videoViewerStatus.classList.remove("is-loading");
    }
  }
}

function closeVideoViewer() {
  const video = elements.videoViewerPlayer;
  const dialog = elements.videoViewerDialog;
  if (!video || !dialog) return;

  if (document.fullscreenElement === video && typeof document.exitFullscreen === "function") {
    document.exitFullscreen().catch(() => {}).finally(() => {
      if (dialog.open) dialog.close();
      else resetVideoViewer();
    });
    return;
  }

  if (video.webkitDisplayingFullscreen && typeof video.webkitExitFullscreen === "function") {
    try { video.webkitExitFullscreen(); } catch (_) { /* El diálogo igual puede cerrarse. */ }
  }

  if (dialog.open) dialog.close();
  else resetVideoViewer();
}

// El evento close también cubre el cierre mediante Escape del diálogo.
elements.videoViewerDialog?.addEventListener("close", () => {
  videoViewerRequestNumber += 1;
  resetVideoViewer();
});
elements.videoViewerClose?.addEventListener("click", closeVideoViewer);
elements.videoViewerDialog?.addEventListener("click", (event) => {
  if (event.target === elements.videoViewerDialog) closeVideoViewer();
});
elements.videoViewerPlayer?.addEventListener("error", () => {
  if (!elements.videoViewerStatus) return;
  elements.videoViewerStatus.textContent = "El navegador no pudo reproducir este video. El formato o el códec puede no ser compatible con este dispositivo. Probá con otro reproductor o con una copia MP4 compatible; el archivo original no se modifica.";
  elements.videoViewerStatus.hidden = false;
});



elements.photoZoomIn?.addEventListener("click", () => updatePhotoZoom(photoZoom + PHOTO_ZOOM_STEP));

elements.photoZoomOut?.addEventListener("click", () => updatePhotoZoom(photoZoom - PHOTO_ZOOM_STEP));

elements.photoZoomReset?.addEventListener("click", () => {

  updatePhotoZoom(1);

  if (elements.photoViewerStage) {

    elements.photoViewerStage.scrollTop = 0;

    elements.photoViewerStage.scrollLeft = 0;

  }

});

elements.photoRotateButton?.addEventListener("click", rotatePhotoClockwise);

elements.photoDownloadButton?.addEventListener("click", () => {
  void downloadCurrentPhoto();
});

elements.photoShareButton?.addEventListener("click", () => {
  if (photoViewerCurrentMemoryId) void shareMemoryLink(photoViewerCurrentMemoryId);
});

elements.photoViewerPrevious?.addEventListener("click", () => navigatePhotoViewer(-1));
elements.photoViewerNext?.addEventListener("click", () => navigatePhotoViewer(1));
elements.photoViewerClose?.addEventListener("click", closePhotoViewer);
elements.photoViewerDialog?.addEventListener("cancel", (event) => {
  event.preventDefault();
  closePhotoViewer();
});

elements.photoViewerDialog?.addEventListener("click", (event) => {

  if (event.target === elements.photoViewerDialog) closePhotoViewer();

});

elements.photoViewerImage?.addEventListener("wheel", (event) => {

  if (!elements.photoViewerDialog?.open || !event.ctrlKey) return;

  event.preventDefault();

  updatePhotoZoom(photoZoom + (event.deltaY < 0 ? PHOTO_ZOOM_STEP : -PHOTO_ZOOM_STEP));

}, { passive: false });

elements.photoViewerStage?.addEventListener("pointerdown", handlePhotoViewerPointerDown);
elements.photoViewerStage?.addEventListener("pointermove", handlePhotoViewerPointerMove);
window.addEventListener("pointerup", handlePhotoViewerPointerUp);
window.addEventListener("pointercancel", (event) => {
  photoViewerPointers.delete(event.pointerId);
  photoViewerGestureMode = "";
  photoViewerGestureWasPinch = false;
  if (photoViewerPointers.size === 0) photoViewerSwipeStart = null;
});

document.addEventListener("keydown", (event) => {
  if (!elements.photoViewerDialog?.open || photoZoom > MIN_PHOTO_ZOOM + 0.001) return;
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key === "ArrowRight") {
    event.preventDefault();
    navigatePhotoViewer(1);
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    navigatePhotoViewer(-1);
  }
});


function createMemoryLoadingPreview(label = "Cargando archivo desde Drive…") {
  const loading = makeElement("div", "memory-card-loading-preview");
  const spinner = makeElement("span", "loading-indicator");
  spinner.setAttribute("aria-hidden", "true");
  loading.append(spinner, makeElement("span", "memory-card-loading-text", label));
  return loading;
}



function renderMemoryMedia(memory) {

  const container = makeElement("div", "memory-card-media");
  const imagePreviewUrl = memory.thumbnailUrl || memory.optimizedUrl || memory.originalUrl || memory.fileUrl || "";
  const hasMediaPreview = memory.mediaType === "image" ? Boolean(imagePreviewUrl) : Boolean(memory.fileUrl);

  if (memory.mediaType === "video" && memory.videoNeedsOnDemand && !memory.fileUrl) {
    const preview = makeElement("div", "memory-card-video-preview memory-card-video-placeholder");
    const playButton = makeElement("button", "memory-card-video-play-button");
    playButton.type = "button";
    playButton.setAttribute("aria-label", `Preparar y reproducir video: ${memory.fileName || "recuerdo"}`);
    playButton.title = "Preparar y reproducir video";
    playButton.append(makeElement("span", "memory-card-video-play-icon", "▶"));
    const label = makeElement("span", "memory-card-video-placeholder-label", memory.fileName || "Video guardado");
    playButton.addEventListener("click", () => { void openVideoViewer(memory); });
    preview.append(label, playButton);
    container.append(preview);
    return container;
  }

  if (!hasMediaPreview && memory.driveFileId && memory.mediaType !== "text") {

    container.dataset.memoryId = memory.id;

    container.classList.add("memory-card-media-pending");

    container.append(createMemoryLoadingPreview(memory.mediaType === "image" ? "Cargando vista previa desde Drive…" : "Cargando archivo desde Drive…"));

    return container;

  }



  if (memory.mediaType === "image" && imagePreviewUrl) {

    const image = document.createElement("img");

    image.alt = memory.description || memory.generalDescription || memory.fileName || "Foto de un recuerdo";

    image.loading = "lazy";

    image.tabIndex = 0;

    image.setAttribute("role", "button");

    image.setAttribute("aria-label", `Ampliar foto: ${image.alt}`);

    const loading = createMemoryLoadingPreview("Preparando vista previa…");
    loading.classList.add("memory-card-image-loading");
    container.append(loading, image);

    image.addEventListener("load", () => loading.remove(), { once: true });
    image.addEventListener("error", () => {
      loading.replaceChildren(makeElement("span", "memory-card-loading-text", "No se pudo mostrar la vista previa."));
    }, { once: true });

    image.addEventListener("click", () => openPhotoViewer(memory));

    image.addEventListener("keydown", (event) => {

      if (event.key === "Enter" || event.key === " ") {

        event.preventDefault();

        openPhotoViewer(memory);

      }

    });

    image.src = imagePreviewUrl;

  } else if (memory.mediaType === "video" && memory.fileUrl) {

    const preview = makeElement("div", "memory-card-video-preview");
    const video = document.createElement("video");
    video.src = memory.fileUrl;
    video.muted = true;
    video.preload = "metadata";
    video.playsInline = true;
    video.tabIndex = -1;
    video.setAttribute("aria-hidden", "true");

    const playButton = makeElement("button", "memory-card-video-play-button");
    playButton.type = "button";
    playButton.setAttribute("aria-label", `Reproducir video: ${memory.fileName || memory.description || "recuerdo"}`);
    playButton.title = "Reproducir video";
    playButton.append(makeElement("span", "memory-card-video-play-icon", "▶"));
    playButton.addEventListener("click", () => openVideoViewer(memory));

    preview.append(video, playButton);
    container.append(preview);

  } else if (memory.mediaType === "audio" && memory.fileUrl) {

    const audio = document.createElement("audio");

    audio.src = memory.fileUrl;

    audio.controls = true;

    audio.preload = "metadata";

    container.append(audio);

  } else {

    const preview = makeElement(

      "div",

      "memory-card-text-preview",

      memory.mediaType === "text" ? "Un recuerdo escrito" : (memory.mediaType === "file" ? "Archivo guardado" : "Archivo"),

    );

    container.append(preview);

  }

  return container;

}



async function loadDriveMediaForContainer(container) {
  const memoryId = container.dataset.memoryId;
  const memory = state.memories.find((item) => item.id === memoryId);
  if (!memory || !memory.driveFileId || container.dataset.loading === "true") return;
  if (memory.mediaType === "image" && (memory.thumbnailUrl || memory.optimizedUrl || memory.originalUrl || memory.fileUrl)) return;
  if (memory.mediaType !== "image" && memory.fileUrl) return;

  container.dataset.loading = "true";

  try {
    const current = state.memories.find((item) => item.id === memoryId);
    if (!current) return;

    if (current.mediaType === "image") {
      let previewUrl = await ensurePhotoViewerPreview(current);
      const latest = state.memories.find((item) => item.id === memoryId);
      if (!latest) return;

      if (!previewUrl && latest.optimizedDriveFileId) {
        const optimized = await callDriveBridge("get-optimized-media", { fileId: latest.driveFileId });
        if (!optimized?.dataUrl) throw new Error("Drive no devolvió una vista previa optimizada.");
        const optimizedBlob = await dataUrlToBlob(optimized.dataUrl);
        latest.optimizedUrl = await cacheImageBlobAndGetUrl(getOptimizedCacheKey(latest), optimizedBlob);
      } else if (!previewUrl) {
        // Respaldo para archivos antiguos que no tengan miniatura ni versión optimizada.
        const originalBlob = await downloadMemoryBlobFromDrive(latest);
        latest.originalUrl = registerObjectUrl(originalBlob);
      }
    } else if (current.mediaType === "video") {
      const metadata = await callDriveBridge("get-media-info", { fileId: current.driveFileId });
      const latest = state.memories.find((item) => item.id === memoryId);
      if (!latest) return;
      if (Number(metadata?.size || 0) > DIRECT_MEDIA_DOWNLOAD_MAX_BYTES) {
        // Los videos grandes no se descargan solo por aparecer en pantalla.
        // Se recuperan por fragmentos cuando el usuario toca Reproducir.
        latest.videoNeedsOnDemand = true;
      } else {
        const media = await callDriveBridge("get-media", { fileId: current.driveFileId });
        latest.fileUrl = media.dataUrl;
      }
    } else {
      const latest = state.memories.find((item) => item.id === memoryId);
      if (!latest) return;
      const blob = await downloadMemoryBlobFromDrive(latest);
      latest.fileUrl = registerObjectUrl(blob);
    }

    const updated = state.memories.find((item) => item.id === memoryId);
    if (!updated) return;
    const replacement = renderMemoryMedia(updated);
    container.replaceWith(replacement);

  } catch (error) {
    console.error(`No se pudo cargar el archivo ${memory.fileName} desde Drive:`, error);
    container.replaceChildren(createMemoryLoadingPreview(getFriendlyErrorMessage(error, { action: "get-media", fileName: memory.fileName })));
    container.dataset.loading = "false";
  }
}

function activateLazyDriveMediaLoading() {

  const pending = elements.memoriesGrid.querySelectorAll(".memory-card-media[data-memory-id]");

  if (!pending.length) return;

  if (!("IntersectionObserver" in window)) {

    pending.forEach((container) => loadDriveMediaForContainer(container));

    return;

  }

  const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

      if (!entry.isIntersecting) return;

      observer.unobserve(entry.target);

      loadDriveMediaForContainer(entry.target);

    });

  }, { rootMargin: "250px" });

  pending.forEach((container) => observer.observe(container));

}



async function toggleMemoryFavorite(memoryId, button) {
  const memory = state.memories.find((item) => item.id === memoryId);
  if (!memory || !state.backendReady || button?.disabled) return;

  const nextFavorite = memory.isFavorite !== true;
  if (button) {
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
  }
  const stopLoading = beginGlobalLoading(nextFavorite ? "Agregando a favoritos…" : "Quitando de favoritos…");

  try {
    // Solo actualiza el indicador de favorito; no vuelve a guardar otros datos del recuerdo.
    const saved = await callDriveBridge("set-favorite", {
      id: memory.id,
      isFavorite: nextFavorite,
    });

    const updatedMemory = {
      ...memory,
      isFavorite: saved.isFavorite === true,
    };
    state.memories = state.memories.map((item) => item.id === memoryId ? updatedMemory : item);

    renderMemories();
    showFavoriteToast(nextFavorite ? "agregado a favoritos!" : "Quitado de favoritos!");
  } catch (error) {
    console.error("No se pudo actualizar el favorito:", error);
    showFavoriteToast(getFriendlyErrorMessage(error, { action: "set-favorite" }), true);
  } finally {
    if (button?.isConnected) {
      button.disabled = false;
      button.removeAttribute("aria-busy");
    }
    stopLoading();
  }
}


function waitForUploadSectionCollapse() {
  const content = elements.uploadSectionContent;
  const toggle = elements.uploadSectionToggle;
  if (!content || !toggle || toggle.getAttribute("aria-expanded") !== "false" || content.hidden) {
    return Promise.resolve();
  }

  // El scroll debe esperar a que termine el colapso visual del formulario.
  // Si no se espera, la altura del contenido cambia mientras el navegador
  // anima scrollIntoView y el destino termina desplazado hacia otra tarjeta.
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    return new Promise((resolve) => window.requestAnimationFrame(() => window.requestAnimationFrame(resolve)));
  }

  return new Promise((resolve) => {
    let finished = false;
    let fallbackTimer = 0;

    const finish = () => {
      if (finished) return;
      finished = true;
      content.removeEventListener("transitionend", onTransitionEnd);
      if (fallbackTimer) window.clearTimeout(fallbackTimer);
      resolve();
    };

    const onTransitionEnd = (event) => {
      if (event.target === content && event.propertyName === "max-height") finish();
    };

    content.addEventListener("transitionend", onTransitionEnd);
    // Respaldo por si el navegador no emite transitionend (p. ej. cambio de pestaña).
    fallbackTimer = window.setTimeout(finish, 1300);
  });
}

async function scrollToMemoryCard(memoryId) {
  const memory = state.memories.find((item) => item.id === memoryId);
  if (!memory) return;

  // resetForm() inicia el colapso del formulario de carga. Esperamos a que
  // termine porque está por encima de la galería y modifica su posición vertical.
  await waitForUploadSectionCollapse();
  await new Promise((resolve) => window.requestAnimationFrame(() => window.requestAnimationFrame(resolve)));

  const findCard = () => [...(elements.memoriesGrid?.querySelectorAll(".memory-card[data-memory-id]") || [])]
    .find((card) => card.dataset.memoryId === String(memoryId));

  let card = findCard();
  if (!card) {
    // Si los filtros actuales ocultan el recuerdo editado, los ajustamos para
    // volver a mostrar exactamente ese registro, sin cambiar su identidad.
    elements.search.value = "";
    elements.filterScope.value = "all";
    elements.filterType.value = "";
    if (state.activeFolderId !== "all" && state.activeFolderId !== memory.folderId) {
      state.activeFolderId = memory.folderId || "unorganized";
    }
    renderMemories();
    await new Promise((resolve) => window.requestAnimationFrame(() => window.requestAnimationFrame(resolve)));
    card = findCard();
  }

  if (!card) {
    document.querySelector("#recuerdos")?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  // Calcular el destino después de que el layout quedó estable evita que
  // imágenes, filtros o la animación del formulario alteren la tarjeta objetivo.
  card.scrollIntoView({ behavior: "smooth", block: "center" });
  card.classList.add("is-recently-updated");
  window.setTimeout(() => card.classList.remove("is-recently-updated"), 1800);
}

function renderMemoryCard(memory) {

  const card = makeElement("article", "memory-card");
  card.dataset.memoryId = memory.id;

  card.append(renderMemoryMedia(memory));



  const body = makeElement("div", "memory-card-body");

  const topline = makeElement("div", "memory-card-topline");

  topline.append(

    makeElement("span", "memory-folder", state.folders.find((folder) => folder.id === memory.folderId)?.title || "Archivos sin carpeta asignada"),

    makeElement("span", "memory-type", ({

      image: "Foto",

      video: "Video",

      audio: "Audio",

      text: "Texto",

      file: "Archivo",

    })[memory.mediaType] || "Archivo"),

  );

  const selectionLabel = makeElement("label", "memory-selection-control");
  selectionLabel.hidden = !state.multiSelectMode;
  const selectionCheckbox = document.createElement("input");
  selectionCheckbox.type = "checkbox";
  selectionCheckbox.className = "memory-selection-checkbox";
  selectionCheckbox.checked = state.selectedMemoryIds.has(memory.id);
  selectionCheckbox.setAttribute("aria-label", `Seleccionar ${memory.fileName || "recuerdo"}`);
  selectionCheckbox.addEventListener("change", () => {
    if (selectionCheckbox.checked) state.selectedMemoryIds.add(memory.id);
    else state.selectedMemoryIds.delete(memory.id);
    card.classList.toggle("is-selected", selectionCheckbox.checked);
    updateMemorySelectionToolbar();
  });
  selectionLabel.append(selectionCheckbox, makeElement("span", "memory-selection-checkmark", "Seleccionar"));
  topline.append(selectionLabel);
  card.classList.toggle("is-selected", state.selectedMemoryIds.has(memory.id));

  const isFavorite = memory.isFavorite === true;
  const favoriteButton = makeElement("button", "memory-favorite-button", isFavorite ? "♥" : "♡");
  favoriteButton.type = "button";
  favoriteButton.setAttribute("aria-pressed", String(isFavorite));
  favoriteButton.setAttribute("aria-label", isFavorite ? "Quitar de favoritos" : "Agregar a favoritos");
  favoriteButton.title = isFavorite ? "Quitar de favoritos" : "Agregar a favoritos";
  favoriteButton.addEventListener("click", () => toggleMemoryFavorite(memory.id, favoriteButton));
  topline.append(favoriteButton);



  const title = makeElement(

    "h2",

    "memory-card-title",

    memory.fileName || ((memory.generalDescription || memory.description) ? "Recuerdo escrito" : "Recuerdo sin título"),

  );



  // Description individual (archivo) y general se muestran en apartados separados.

  const individualText = memory.mediaType === "text" ? "" : (memory.description || "");

  const description = makeElement("p", "memory-card-description", individualText);

  description.hidden = !individualText;



  const generalText = memory.generalDescription || (memory.mediaType === "text" ? memory.description : "");

  const generalDescription = makeElement(

    "p",

    "memory-card-description memory-card-general-description",

    generalText ? `Descripción general: ${generalText}` : "",

  );

  generalDescription.hidden = !generalText;



  const dates = makeElement("div", "memory-card-dates");

  const memoryDate = makeElement("div", "memory-card-date");

  memoryDate.append(

    makeElement("strong", "", "Fecha del recuerdo"),

    makeElement("span", "", formatMemoryDate(memory.memoryDate)),

  );



  const uploadedDate = makeElement("div", "memory-card-date");

  uploadedDate.append(

    makeElement("strong", "", "Fecha de subida"),

    makeElement("span", "", formatDateTime(memory.uploadedAt)),

  );

  dates.append(memoryDate, uploadedDate);



  const actions = makeElement("div", "memory-card-actions");

  const editButton = makeElement("button", "button button-secondary", "Editar");

  editButton.type = "button";

  editButton.addEventListener("click", () => editMemory(memory.id));



  const deleteButton = makeElement("button", "button button-quiet", "Eliminar");

  deleteButton.type = "button";

  deleteButton.addEventListener("click", () => askDeleteMemory(memory.id));



  const moveLabel = makeElement("label", "move-memory-label", "Mover a carpeta");

  const moveSelect = document.createElement("select");

  moveSelect.className = "move-memory-select";

  moveSelect.setAttribute("aria-label", `Mover ${memory.fileName || "recuerdo"} a una carpeta`);

  moveSelect.add(new Option("Archivos sin carpeta asignada", ""));

  state.folders.forEach((folder) => moveSelect.add(new Option(folder.title, folder.id)));

  moveSelect.value = memory.folderId || "";

  moveSelect.addEventListener("change", async () => {

    const previousFolderId = memory.folderId || "";

    const nextFolderId = moveSelect.value;

    if (!state.backendReady) {

      moveSelect.value = previousFolderId;

      setMessage(elements.formMessage, "No hay conexión con Google Drive; no se movió el recuerdo.", "error");

      return;

    }

    moveSelect.disabled = true;
    const stopLoading = beginGlobalLoading("Moviendo recuerdo de carpeta…");

    try {

      const result = await callDriveBridge("move-memory", { id: memory.id, folderId: nextFolderId });

      memory.folderId = result.folderId || "";

      memory.updatedAt = result.updatedAt;

      renderFolders();

      renderMemories();

    } catch (error) {

      console.error("No se pudo mover el recuerdo:", error);

      moveSelect.value = previousFolderId;

      setMessage(elements.formMessage, `No se pudo mover el recuerdo. ${error.message || error}`, "error");

    } finally {

      moveSelect.disabled = false;
      stopLoading();

    }

  });

  moveLabel.append(moveSelect);

  actions.append(moveLabel, editButton, deleteButton);

  body.append(topline, title, description, generalDescription, dates, actions);

  card.append(body);



  return card;

}



function updateMemorySelectionToolbar() {
  const selectedCount = state.selectedMemoryIds.size;
  const visibleIds = state.visibleMemoryIds || [];
  const allVisibleSelected = visibleIds.length > 0 && visibleIds.every((id) => state.selectedMemoryIds.has(id));
  if (elements.toggleMemorySelection) {
    elements.toggleMemorySelection.textContent = state.multiSelectMode ? "Cancelar selección" : "Seleccionar";
    elements.toggleMemorySelection.setAttribute("aria-pressed", String(state.multiSelectMode));
    elements.toggleMemorySelection.hidden = elements.filterScope?.value === "folders";
  }
  if (elements.memorySelectionToolbar) {
    elements.memorySelectionToolbar.hidden = !state.multiSelectMode || elements.filterScope?.value === "folders";
  }
  if (elements.memorySelectionCount) {
    elements.memorySelectionCount.textContent = `${selectedCount} ${selectedCount === 1 ? "seleccionado" : "seleccionados"}`;
  }
  if (elements.selectVisibleMemories) {
    elements.selectVisibleMemories.textContent = allVisibleSelected ? "Quitar selección visible" : "Seleccionar visibles";
    elements.selectVisibleMemories.disabled = visibleIds.length === 0;
  }
  const bulkActionBusy = state.isBulkActionProcessing;
  [elements.bulkMoveFolder, elements.bulkMoveMemories,
    elements.bulkAddFavorites, elements.bulkRemoveFavorites, elements.bulkDeleteMemories].forEach((control) => {
    if (control) control.disabled = selectedCount === 0 || bulkActionBusy;
  });
}

function setMemorySelectionMode(active) {
  state.multiSelectMode = Boolean(active);
  if (!state.multiSelectMode) state.selectedMemoryIds.clear();
  updateMemorySelectionToolbar();
  renderMemories();
}

function selectedMemoriesSnapshot() {
  return [...state.selectedMemoryIds]
    .map((id) => state.memories.find((memory) => memory.id === id))
    .filter(Boolean);
}

async function moveSelectedMemories() {
  if (state.isBulkActionProcessing) return;
  const selected = selectedMemoriesSnapshot();
  if (!selected.length) return;
  if (!state.backendReady) {
    showFavoriteToast("No hay conexión con Google Drive. No se movieron los recuerdos.", true);
    return;
  }
  const folderId = elements.bulkMoveFolder?.value || "";
  const destination = state.folders.find((folder) => folder.id === folderId)?.title || "Archivos sin carpeta asignada";
  if (!window.confirm(`¿Mover ${selected.length} recuerdo(s) a «${destination}»?`)) return;

  state.isBulkActionProcessing = true;
  updateMemorySelectionToolbar();
  const stopLoading = beginGlobalLoading(`Moviendo ${selected.length} recuerdos…`);
  const failed = [];
  try {
    for (const memory of selected) {
      try {
        const result = await callDriveBridge("move-memory", { id: memory.id, folderId });
        memory.folderId = result.folderId || "";
        memory.updatedAt = result.updatedAt || memory.updatedAt;
        state.selectedMemoryIds.delete(memory.id);
      } catch (error) {
        failed.push(`${memory.fileName || memory.id}: ${getFriendlyErrorMessage(error)}`);
      }
    }
  } finally {
    state.isBulkActionProcessing = false;
    renderFolders();
    renderMemories();
    stopLoading();
  }
  showFavoriteToast(failed.length
    ? `Se movieron algunos recuerdos. ${failed.length} no pudieron moverse; siguen seleccionados. Motivo: ${failed[0]}`
    : `Se movieron ${selected.length} recuerdos correctamente.`, failed.length > 0);
  if (failed.length) console.warn("Fallaron algunos movimientos masivos:", failed);
}

async function setSelectedMemoriesFavorite(isFavorite) {
  if (state.isBulkActionProcessing) return;
  const selected = selectedMemoriesSnapshot();
  if (!selected.length || !state.backendReady) return;
  state.isBulkActionProcessing = true;
  updateMemorySelectionToolbar();
  const stopLoading = beginGlobalLoading(isFavorite ? "Agregando recuerdos a favoritos…" : "Quitando recuerdos de favoritos…");
  let updatedCount = 0;
  const failed = [];
  try {
    for (const memory of selected) {
      if (memory.isFavorite === isFavorite) continue;
      try {
        const result = await callDriveBridge("set-favorite", { id: memory.id, isFavorite });
        memory.isFavorite = result.isFavorite === true;
        updatedCount += 1;
      } catch (error) {
        failed.push(`${memory.fileName || memory.id}: ${getFriendlyErrorMessage(error)}`);
      }
    }
  } finally {
    state.isBulkActionProcessing = false;
    renderMemories();
    stopLoading();
  }
  showFavoriteToast(failed.length
    ? `Se actualizaron ${updatedCount}. ${failed.length} no pudieron modificarse. Motivo: ${failed[0]}`
    : `${updatedCount} recuerdo(s) ${isFavorite ? "agregados a" : "quitados de"} favoritos.`, failed.length > 0);
  if (failed.length) console.warn("Fallaron cambios masivos de favoritos:", failed);
}

async function deleteSelectedMemories() {
  if (state.isBulkActionProcessing) return;
  const selected = selectedMemoriesSnapshot();
  if (!selected.length || !state.backendReady) return;
  if (!window.confirm(`¿Eliminar ${selected.length} recuerdo(s)? Los archivos asociados se enviarán a la papelera de Google Drive.`)) return;

  state.isBulkActionProcessing = true;
  updateMemorySelectionToolbar();
  const stopLoading = beginGlobalLoading(`Eliminando ${selected.length} recuerdos…`);
  const failed = [];
  try {
    for (const memory of selected) {
      try {
        await callDriveBridge("delete-memory", { id: memory.id });
        revokeObjectUrl(memory.fileUrl);
        state.memories = state.memories.filter((item) => item.id !== memory.id);
        state.folders = state.folders.map((folder) => {
          const usesAsCover = folder.coverMemoryId === memory.id;
          const usesInCollage = folder.coverCollage?.items?.some((item) => item.memoryId === memory.id);
          return usesAsCover || usesInCollage
            ? { ...folder, ...(usesAsCover ? { coverMemoryId: "" } : {}), ...(usesInCollage ? { coverCollage: null } : {}) }
            : folder;
        });
        state.selectedMemoryIds.delete(memory.id);
      } catch (error) {
        failed.push(`${memory.fileName || memory.id}: ${getFriendlyErrorMessage(error)}`);
      }
    }
  } finally {
    state.isBulkActionProcessing = false;
    renderFolders();
    renderMemories();
    stopLoading();
  }
  showFavoriteToast(failed.length
    ? `Se eliminaron algunos recuerdos. ${failed.length} no pudieron eliminarse; siguen seleccionados. Motivo: ${failed[0]}`
    : `Se eliminaron ${selected.length} recuerdos.`, failed.length > 0);
  if (failed.length) console.warn("Fallaron algunas eliminaciones masivas:", failed);
}

elements.toggleMemorySelection?.addEventListener("click", () => setMemorySelectionMode(!state.multiSelectMode));
elements.selectVisibleMemories?.addEventListener("click", () => {
  const visible = state.visibleMemoryIds || [];
  const allSelected = visible.length > 0 && visible.every((id) => state.selectedMemoryIds.has(id));
  visible.forEach((id) => allSelected ? state.selectedMemoryIds.delete(id) : state.selectedMemoryIds.add(id));
  renderMemories();
});
elements.cancelMemorySelection?.addEventListener("click", () => setMemorySelectionMode(false));
elements.bulkMoveMemories?.addEventListener("click", () => { void moveSelectedMemories(); });
elements.bulkAddFavorites?.addEventListener("click", () => { void setSelectedMemoriesFavorite(true); });
elements.bulkRemoveFavorites?.addEventListener("click", () => { void setSelectedMemoriesFavorite(false); });
elements.bulkDeleteMemories?.addEventListener("click", () => { void deleteSelectedMemories(); });

function renderMemories() {
  if (!elements.memoriesGrid) return;

  elements.memoriesGrid.replaceChildren();
  elements.memoriesLoading.hidden = true;
  elements.memoriesError.hidden = true;

  const scope = elements.filterScope.value || "all";
  const folderSearchOnly = scope === "folders";
  const typeControl = $("#filter-type-control");
  const sortControl = $("#sort-control");
  if (typeControl) typeControl.hidden = folderSearchOnly;
  if (sortControl) sortControl.hidden = folderSearchOnly;
  $(".memory-tools")?.classList.toggle("folder-search-mode", folderSearchOnly);

  const visibleFolderCount = renderFolders();
  const folderManagement = $("#folder-management");
  if (folderManagement) folderManagement.hidden = scope === "files" || scope === "favorites";
  const activeFolder = state.folders.find((folder) => folder.id === state.activeFolderId);
  const activeFolderTitle = scope === "favorites"
    ? "Favoritos"
    : activeFolder?.title || (state.activeFolderId === "unorganized"
      ? "Archivos sin carpeta asignada"
      : "");
  const showActiveFolderTitle = scope !== "folders" && Boolean(activeFolderTitle);

  if (elements.activeFolderHeading) {
    elements.activeFolderHeading.hidden = !showActiveFolderTitle;
  }
  if (elements.activeFolderTitle) {
    elements.activeFolderTitle.textContent = showActiveFolderTitle ? activeFolderTitle : "";
  }
  if (elements.activeFolderTopButton) {
    const isBrowsingFolder = scope !== "favorites" && state.activeFolderId !== "all" && Boolean(activeFolderTitle);
    elements.activeFolderTopButton.hidden = !isBrowsingFolder;
  }

  const sectionTitle = $("#memories-title");
  if (sectionTitle) {
    sectionTitle.textContent = scope === "folders" && elements.search.value.trim()
      ? "Buscar carpetas"
      : "Nuestros recuerdos";
  }

  if (scope === "folders") {
    state.visibleMemoryIds = [];
    elements.memoriesGrid.hidden = true;
    elements.memoriesEmpty.hidden = true;
    elements.memoriesCount.textContent = `${visibleFolderCount} ${visibleFolderCount === 1 ? "carpeta encontrada" : "carpetas encontradas"}`;
    updateMemorySelectionToolbar();
    return;
  }

  elements.memoriesGrid.hidden = false;
  const filtered = sortMemories(state.memories.filter(matchesFilters));
  state.visibleMemoryIds = filtered.map((memory) => memory.id);
  updateMemorySelectionToolbar();
  elements.memoriesCount.textContent = `${filtered.length} ${filtered.length === 1 ? "recuerdo" : "recuerdos"}`;

  if (filtered.length === 0) {
    elements.memoriesEmpty.hidden = false;
    return;
  }

  elements.memoriesEmpty.hidden = true;
  const fragment = document.createDocumentFragment();
  filtered.forEach((memory) => fragment.append(renderMemoryCard(memory)));
  elements.memoriesGrid.append(fragment);
  activateLazyDriveMediaLoading();
}


async function surpriseMemory() {
  if (!state.memories.length) {
    showFavoriteToast("Todavía no hay recuerdos para sorprenderte. ♥");
    return;
  }
  const key = `nuestros-recuerdos-surprise:${auth.currentUser?.uid || "sesion"}`;
  let history = [];
  try { history = JSON.parse(localStorage.getItem(key) || "[]"); } catch (_) { history = []; }
  if (!Array.isArray(history)) history = [];
  let candidates = state.memories.filter((memory) => !history.includes(memory.id));
  if (!candidates.length) candidates = [...state.memories];
  const memory = candidates[Math.floor(Math.random() * candidates.length)];
  if (!memory) return;

  history = [memory.id, ...history.filter((id) => id !== memory.id)].slice(0, 10);
  try { localStorage.setItem(key, JSON.stringify(history)); } catch (_) { /* El historial de sorpresa es opcional. */ }

  if (elements.search) elements.search.value = "";
  if (elements.filterScope) elements.filterScope.value = "all";
  if (elements.filterType) elements.filterType.value = "";
  state.activeFolderId = "all";
  state.multiSelectMode = false;
  state.selectedMemoryIds.clear();
  renderMemories();

  const card = elements.memoriesGrid?.querySelector(`[data-memory-id="${CSS.escape(memory.id)}"]`);
  if (card) {
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    card.classList.add("is-recently-updated");
    window.setTimeout(() => card.classList.remove("is-recently-updated"), 2200);
  }

  if (memory.mediaType === "image") {
    window.setTimeout(() => { void openPhotoViewer(memory, { surpriseReveal: true }); }, 350);
  } else if (memory.mediaType === "video") {
    window.setTimeout(() => { void openVideoViewer(memory); }, 350);
  } else if (memory.mediaType === "audio") {
    showFavoriteToast("Te encontramos un recuerdo de voz. Está esperándote en la tarjeta. ♥");
  } else if (memory.mediaType === "text") {
    showFavoriteToast("Te encontramos un recuerdo guardado en palabras. ♥");
  } else {
    showFavoriteToast("Encontramos un archivo que habíamos guardado. ♥");
  }
}

elements.surpriseMemoryButton?.addEventListener("click", () => { void surpriseMemory(); });

// Al buscar archivos, la búsqueda de texto abarca todas las carpetas. La búsqueda
// de carpetas se hace por el nombre; las carpetas no tienen descripción.
function handleSearchChange() {
  if (elements.search.value.trim() && elements.filterScope.value !== "folders") {
    state.activeFolderId = "all";
  }
  renderMemories();
}

elements.search?.addEventListener("input", handleSearchChange);
function scrollToActiveFolderStart() {
  const firstMemory = elements.memoriesGrid?.querySelector(".memory-card");
  const emptyState = elements.memoriesEmpty && !elements.memoriesEmpty.hidden
    ? elements.memoriesEmpty
    : null;
  const target = firstMemory || emptyState || elements.activeFolderHeading;
  if (!target) return;

  const headerHeight = $(".site-header")?.getBoundingClientRect().height || 0;
  const navigationHeight = $(".main-navigation")?.getBoundingClientRect().height || 0;
  const folderHeadingHeight = elements.activeFolderHeading && !elements.activeFolderHeading.hidden
    ? elements.activeFolderHeading.getBoundingClientRect().height
    : 0;
  const topOffset = headerHeight + navigationHeight + folderHeadingHeight + 18;
  const targetTop = window.scrollY + target.getBoundingClientRect().top - topOffset;

  window.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
}

elements.activeFolderTopButton?.addEventListener("click", scrollToActiveFolderStart);

function updateScrollToTopButton() {
  if (!elements.scrollToTopButton) return;
  elements.scrollToTopButton.hidden = window.scrollY < 420;
}

window.addEventListener("scroll", () => {
  if (scrollTopVisibilityFrame) return;
  scrollTopVisibilityFrame = window.requestAnimationFrame(() => {
    scrollTopVisibilityFrame = 0;
    updateScrollToTopButton();
  });
}, { passive: true });

elements.scrollToTopButton?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
updateScrollToTopButton();

elements.search?.addEventListener("change", handleSearchChange);

elements.filterScope?.addEventListener("change", () => {
  if (elements.filterScope.value !== "folders") {
    state.activeFolderId = "all";
  }
  renderMemories();
});

[elements.filterType, elements.sort].forEach((control) => {
  control?.addEventListener("input", renderMemories);
  control?.addEventListener("change", renderMemories);
});

elements.clearFiltersButton?.addEventListener("click", () => {
  elements.search.value = "";
  elements.filterScope.value = "folders";
  elements.filterType.value = "";
  state.activeFolderId = "all";
  elements.sort.value = "uploaded-desc";
  renderMemories();
});

elements.showAllMemoriesButton?.addEventListener("click", () => {
  state.activeFolderId = "all";
  elements.filterScope.value = "files";
  elements.search.value = "";
  renderMemories();
});

elements.retryMemoriesButton?.addEventListener("click", async () => {

  try { await refreshDataFromDrive(); }

  catch (_) { /* refreshDataFromDrive ya muestra el error */ }

});



// ---------- Eliminar recuerdos (confirmación) ----------



function askDeleteMemory(id) {

  state.pendingDeleteId = id;

  if (typeof elements.deleteDialog.showModal === "function") {

    elements.deleteDialog.showModal();

  } else {

    const accepted = window.confirm("¿Querés eliminar este recuerdo de Google Drive?");

    if (accepted) deleteMemory(id);

  }

}



function closeDeleteDialog() {

  if (elements.deleteDialog.open) elements.deleteDialog.close("cancel");

  state.pendingDeleteId = null;

}



elements.cancelDeleteButton?.addEventListener("click", (event) => {

  event.preventDefault();

  closeDeleteDialog();

});



elements.confirmDeleteButton?.addEventListener("click", (event) => {

  event.preventDefault();

  if (state.pendingDeleteId) deleteMemory(state.pendingDeleteId);

  closeDeleteDialog();

});



async function deleteMemory(id) {

  const memory = state.memories.find((item) => item.id === id);

  if (!memory) return;

  if (!state.backendReady) {

    setMessage(elements.formMessage, "No hay conexión con Google Drive; no se eliminó el recuerdo.", "error");

    return;

  }

  const stopLoading = beginGlobalLoading("Eliminando recuerdo…");
  try {

    await callDriveBridge("delete-memory", { id });

    revokeObjectUrl(memory.fileUrl);

    state.memories = state.memories.filter((item) => item.id !== id);
    state.selectedMemoryIds.delete(id);
    state.folders = state.folders.map((folder) => {
      const usesAsCover = folder.coverMemoryId === id;
      const usesInCollage = folder.coverCollage?.items?.some((item) => item.memoryId === id);
      return usesAsCover || usesInCollage
        ? { ...folder, ...(usesAsCover ? { coverMemoryId: "" } : {}), ...(usesInCollage ? { coverCollage: null } : {}) }
        : folder;
    });

    renderFolders();

    renderMemories();

    setMessage(elements.formMessage, "Recuerdo eliminado de Google Drive.", "success");

  } catch (error) {

    console.error("No se pudo eliminar el recuerdo:", error);

    setMessage(elements.formMessage, `No se pudo eliminar el recuerdo de Drive. ${error.message || error}`, "error");

  } finally {
    stopLoading();
  }

}



// ---------- Navegación de las dos secciones ----------



document.querySelectorAll("[data-section-link]").forEach((link) => {

  link.addEventListener("click", () => {

    document.querySelectorAll("[data-section-link]").forEach((item) => {

      item.removeAttribute("aria-current");

    });

    link.setAttribute("aria-current", "page");

    if (link.dataset.sectionLink === "subir") {
      setUploadSectionExpanded(true);
    }

  });

});



// ---------- Limpieza de recursos del navegador ----------



window.addEventListener("beforeunload", () => {

  stopStream(state.cameraStream);

  stopStream(state.audioStream);

  for (const url of state.objectUrls) URL.revokeObjectURL(url);
  persistentImageObjectUrls.clear();

});



// ---------- Inicio ----------



updateSelectedFiles();


refreshFolderOptions();

renderFolders();

elements.memoriesLoading.hidden = true;

elements.memoriesEmpty.hidden = true;

elements.memoriesError.hidden = true;

showLogin();
