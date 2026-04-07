import { ACTIVITY_STORAGE_KEYS, safeParse } from "../lib/storage.js";

var CORRECT_VALUE = "b";

var WRONG_TITLE = "Tente novamente!";
var WRONG_BODY =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

var SUCCESS_TITLE = "Muito bem!";
var SUCCESS_BODY =
  "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Pariatur commodi odio maiores accusamus aspernatur consequatur ipsam dignissimos magnam hic, velit est perferendis explicabo aperiam ratione veritatis labore.";

function defaultState() {
  return {
    selected: [],
    submitted: false,
    feedbackTitle: "",
    feedbackBody: "",
    feedbackKind: "success",
    feedbackDismissed: false,
  };
}

function normalizeState(raw) {
  if (!raw || typeof raw !== "object") return defaultState();
  var selected = raw.selected || [];
  if (Array.isArray(selected) && selected.length > 1) {
    selected = [selected[0]];
  }
  var feedbackTitle = raw.feedbackTitle || "";
  var feedbackBody = raw.feedbackBody || "";
  if (!feedbackTitle && !feedbackBody && raw.feedback != null) {
    feedbackBody = String(raw.feedback);
  }

  var kind =
    raw.feedbackKind === "warning"
      ? "warning"
      : raw.feedbackKind === "success"
        ? "success"
        : null;

  if (raw.submitted && kind == null) {
    var v = selected.length ? selected[0] : "";
    kind = v === CORRECT_VALUE ? "success" : "warning";
    if (!feedbackTitle) {
      feedbackTitle = kind === "success" ? SUCCESS_TITLE : WRONG_TITLE;
    }
    if (!feedbackBody || /Recebemos sua seleção/i.test(feedbackBody)) {
      feedbackBody = kind === "success" ? SUCCESS_BODY : WRONG_BODY;
    }
  }

  if (kind == null) kind = "success";

  return {
    selected: selected,
    submitted: !!raw.submitted,
    feedbackTitle: feedbackTitle,
    feedbackBody: feedbackBody,
    feedbackKind: kind,
    feedbackDismissed: !!raw.feedbackDismissed,
  };
}

export function initActivityObjective(root) {
  if (!root) return;
  var options = root.querySelectorAll("[data-objective-option]");
  var submit = root.querySelector("[data-objective-submit]");
  var edit = root.querySelector("[data-objective-edit]");
  var feedback = root.querySelector("[data-objective-feedback]");
  var closeBtn = root.querySelector("[data-objective-feedback-close]");
  var titleEl = root.querySelector("[data-objective-feedback-title]");
  var bodyEl = root.querySelector("[data-objective-feedback-body]");
  if (!options.length || !submit || !edit || !feedback || !titleEl || !bodyEl) return;

  var key = ACTIVITY_STORAGE_KEYS.objective;
  sessionStorage.removeItem(key);

  function getLabelEl(ch) {
    return ch.closest(".check-option");
  }

  function updateHighlights() {
    options.forEach(function (ch) {
      var label = getLabelEl(ch);
      if (label) label.classList.toggle("is-selected", ch.checked);
    });
  }

  function anyChecked() {
    for (var i = 0; i < options.length; i++) {
      if (options[i].checked) return true;
    }
    return false;
  }

  function getSelectedValue() {
    for (var i = 0; i < options.length; i++) {
      if (options[i].checked) return options[i].value;
    }
    return "";
  }

  function saveState(state) {
    sessionStorage.setItem(
      key,
      JSON.stringify({
        selected: state.selected,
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
    titleEl.textContent = state.feedbackTitle || "";
    bodyEl.textContent = state.feedbackBody || "";
    feedback.hidden = false;
  }

  function applyUI(state) {
    var vals = state.selected || [];
    if (vals.length > 1) vals = [vals[0]];
    options.forEach(function (ch) {
      ch.checked = vals.length === 1 && vals[0] === ch.value;
    });
    updateHighlights();

    if (state.submitted) {
      options.forEach(function (ch) {
        ch.disabled = true;
      });
      submit.disabled = true;
      edit.disabled = false;
      if (!state.feedbackTitle && !state.feedbackBody) {
        var v = vals.length === 1 ? vals[0] : "";
        if (v === CORRECT_VALUE) {
          state.feedbackTitle = SUCCESS_TITLE;
          state.feedbackBody = SUCCESS_BODY;
          state.feedbackKind = "success";
        } else {
          state.feedbackTitle = WRONG_TITLE;
          state.feedbackBody = WRONG_BODY;
          state.feedbackKind = "warning";
        }
        saveState(state);
      }
      renderFeedback(state);
    } else {
      options.forEach(function (ch) {
        ch.disabled = false;
      });
      edit.disabled = true;
      submit.disabled = !anyChecked();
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

  options.forEach(function (ch) {
    ch.addEventListener("change", function () {
      if (state.submitted) return;
      state.selected = ch.checked ? [ch.value] : [];
      updateHighlights();
      submit.disabled = !anyChecked();
      saveState(state);
    });
  });

  submit.addEventListener("click", function () {
    if (!anyChecked()) return;
    var choice = getSelectedValue();
    state.submitted = true;
    state.feedbackDismissed = false;
    if (choice === CORRECT_VALUE) {
      state.feedbackKind = "success";
      state.feedbackTitle = SUCCESS_TITLE;
      state.feedbackBody = SUCCESS_BODY;
    } else {
      state.feedbackKind = "warning";
      state.feedbackTitle = WRONG_TITLE;
      state.feedbackBody = WRONG_BODY;
    }
    saveState(state);
    options.forEach(function (ch) {
      ch.disabled = true;
    });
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
    applyBannerClass("success");
    options.forEach(function (ch) {
      ch.disabled = false;
    });
    submit.disabled = !anyChecked();
    edit.disabled = true;
  });
}
