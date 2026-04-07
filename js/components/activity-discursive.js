import { ACTIVITY_STORAGE_KEYS, safeParse } from "../lib/storage.js";

var DEFAULT_SUCCESS_BODY =
  "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Pariatur commodi odio maiores accusamus aspernatur consequatur ipsam dignissimos magnam hic, velit est perferendis explicabo aperiam ratione veritatis labore.";

function normalizeState(raw) {
  if (!raw || typeof raw !== "object") {
    return {
      text: "",
      submitted: false,
      feedbackTitle: "",
      feedbackBody: "",
      feedbackKind: "success",
      feedbackDismissed: false,
    };
  }
  var body = raw.feedbackBody;
  if (body == null && raw.feedback != null) {
    body = raw.feedback;
  }
  return {
    text: raw.text || "",
    submitted: !!raw.submitted,
    feedbackTitle: raw.feedbackTitle || "",
    feedbackBody: body || "",
    feedbackKind: raw.feedbackKind === "warning" ? "warning" : "success",
    feedbackDismissed: !!raw.feedbackDismissed,
  };
}

export function initActivityDiscursive(root) {
  if (!root) return;
  var input = root.querySelector("[data-discursive-input]");
  var submit = root.querySelector("[data-discursive-submit]");
  var edit = root.querySelector("[data-discursive-edit]");
  var feedback = root.querySelector("[data-discursive-feedback]");
  var closeBtn = root.querySelector("[data-discursive-feedback-close]");
  var titleEl = root.querySelector("[data-discursive-feedback-title]");
  var bodyEl = root.querySelector("[data-discursive-feedback-body]");
  if (!input || !submit || !edit || !feedback || !titleEl || !bodyEl) return;

  var key = ACTIVITY_STORAGE_KEYS.discursive;
  sessionStorage.removeItem(key);

  function saveState(state) {
    sessionStorage.setItem(
      key,
      JSON.stringify({
        text: state.text,
        submitted: state.submitted,
        feedbackTitle: state.feedbackTitle,
        feedbackBody: state.feedbackBody,
        feedbackKind: state.feedbackKind,
        feedbackDismissed: state.feedbackDismissed,
      })
    );
  }

  function loadState() {
    return normalizeState(safeParse(sessionStorage.getItem(key), null));
  }

  function applyBannerClass(kind) {
    feedback.classList.toggle("discursive-feedback--success", kind === "success");
    feedback.classList.toggle("discursive-feedback--warning", kind === "warning");
  }

  function renderFeedback(state) {
    var hasContent = !!(state.feedbackTitle || state.feedbackBody);
    if (!hasContent || state.feedbackDismissed) {
      feedback.hidden = true;
      titleEl.textContent = "";
      bodyEl.textContent = "";
      return;
    }
    applyBannerClass(state.feedbackKind);
    titleEl.textContent = state.feedbackTitle || (state.feedbackKind === "warning" ? "Atenção" : "É isso aí!");
    bodyEl.textContent = state.feedbackBody || "";
    feedback.hidden = false;
  }

  function applyUI(state) {
    input.value = state.text || "";
    if (state.submitted) {
      input.disabled = true;
      submit.disabled = true;
      edit.disabled = false;
      if (!state.feedbackBody && !state.feedbackTitle) {
        state.feedbackTitle = "É isso aí!";
        state.feedbackBody = DEFAULT_SUCCESS_BODY;
        state.feedbackKind = "success";
        saveState(state);
      }
      renderFeedback(state);
    } else {
      input.disabled = false;
      submit.disabled = false;
      edit.disabled = true;
      renderFeedback(state);
    }
  }

  var state = loadState();
  applyUI(state);

  if (closeBtn) {
    closeBtn.addEventListener("click", function () {
      state.feedbackDismissed = true;
      feedback.hidden = true;
      saveState(state);
    });
  }

  input.addEventListener("input", function () {
    state.text = input.value;
    saveState(state);
  });

  submit.addEventListener("click", function () {
    if (!input.value.trim()) {
      state.feedbackTitle = "Atenção";
      state.feedbackBody = "Digite uma resposta antes de enviar.";
      state.feedbackKind = "warning";
      state.feedbackDismissed = false;
      saveState(state);
      renderFeedback(state);
      return;
    }
    state.submitted = true;
    state.feedbackTitle = "É isso aí!";
    state.feedbackBody = DEFAULT_SUCCESS_BODY;
    state.feedbackKind = "success";
    state.feedbackDismissed = false;
    saveState(state);
    input.disabled = true;
    submit.disabled = true;
    edit.disabled = false;
    renderFeedback(state);
  });

  edit.addEventListener("click", function () {
    state.submitted = false;
    state.feedbackTitle = "";
    state.feedbackBody = "";
    state.feedbackDismissed = false;
    state.feedbackKind = "success";
    saveState(state);
    feedback.hidden = true;
    titleEl.textContent = "";
    bodyEl.textContent = "";
    input.disabled = false;
    submit.disabled = false;
    edit.disabled = true;
  });
}
