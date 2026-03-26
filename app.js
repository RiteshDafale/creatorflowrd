const STORAGE_KEYS = {
  theme: "creatorflow_theme",
  session: "creatorflow_session",
  microWins: "creatorflow_micro_wins",
  stepsUnlocked: "creatorflow_steps_unlocked"
};

const API_BASE = "/api";
const STATUS_OPTIONS = ["Not Started", "Drafting", "Filming", "Editing", "Published"];
const ROADMAP = [
  {
    week: "Week 1",
    title: "Get clear and get moving",
    items: [
      "Choose one niche and write a simple bio.",
      "Generate your first Daily 3 and pick one easy reel idea.",
      "Publish your first 2 posts without trying to make them perfect."
    ]
  },
  {
    week: "Week 2",
    title: "Build a posting rhythm",
    items: [
      "Use Daily 3 instead of waiting for inspiration.",
      "Test one save-focused post and one share-focused post.",
      "Keep your hooks shorter and clearer."
    ]
  },
  {
    week: "Week 3",
    title: "Learn from your signals",
    items: [
      "Track daily followers, views, and profile visits.",
      "Notice which topic gets the best retention.",
      "Repeat the format that feels easiest to create."
    ]
  },
  {
    week: "Week 4",
    title: "Turn progress into a system",
    items: [
      "Review which hooks and CTAs get the most saves or sends.",
      "Create a simple playbook of what worked.",
      "Plan next month around one niche and two strong content pillars."
    ]
  }
];

const state = {
  session: loadSession(),
  authMode: "login",
  user: null,
  currentStep: 0,
  ui: {
    manualNicheOpen: false,
    manualNicheInput: "",
    manualNicheAudience: "",
    manualNicheOutcome: "",
    stepNavUnlocked: false,
    editIdeaIndex: null
  },
  loading: {
    auth: false,
    niches: false,
    ideas: false,
    seo: false,
    save: false
  }
};

const elements = mapElements();

function mapElements() {
  return {
    body: document.body,
    appShell: document.getElementById("appShell"),
    authGate: document.getElementById("authGate"),
    authTitle: document.getElementById("authTitle"),
    authSubtitle: document.getElementById("authSubtitle"),
    authForm: document.getElementById("authForm"),
    authNameField: document.getElementById("authNameField"),
    authName: document.getElementById("authName"),
    authEmail: document.getElementById("authEmail"),
    authPassword: document.getElementById("authPassword"),
    authSubmit: document.getElementById("authSubmit"),
    authSwitchButton: document.getElementById("authSwitchButton"),
    authMessage: document.getElementById("authMessage"),
    authNameError: document.getElementById("authNameError"),
    authEmailError: document.getElementById("authEmailError"),
    authPasswordError: document.getElementById("authPasswordError"),
    authThemeToggleButton: document.getElementById("authThemeToggleButton"),
    authThemeIcon: document.getElementById("authThemeIcon"),
    authThemeLabel: document.getElementById("authThemeLabel"),
    themeToggleButton: document.getElementById("themeToggleButton"),
    themeToggleIcon: document.getElementById("themeToggleIcon"),
    themeToggleLabel: document.getElementById("themeToggleLabel"),
    currentUserName: document.getElementById("currentUserName"),
    storageBadge: document.getElementById("storageBadge"),
    logoutButton: document.getElementById("logoutButton"),
    resetAppButton: document.getElementById("resetAppButton"),
    startWizardButton: document.getElementById("startWizardButton"),
    openRoadmapButton: document.getElementById("openRoadmapButton"),
    roadmapModal: document.getElementById("roadmapModal"),
    closeRoadmapModalButton: document.getElementById("closeRoadmapModalButton"),
    roadmapGrid: document.getElementById("roadmapGrid"),
    roadmapModalGrid: document.getElementById("roadmapModalGrid"),
    adminPanel: document.getElementById("adminPanel"),
    adminUsersOutput: document.getElementById("adminUsersOutput"),
    adminLoginsOutput: document.getElementById("adminLoginsOutput"),
    goFirstStepButton: document.getElementById("goFirstStepButton"),
    progressPercent: document.getElementById("progressPercent"),
    progressRing: document.getElementById("progressRing"),
    selectedNicheLabel: document.getElementById("selectedNicheLabel"),
    daily3Count: document.getElementById("daily3Count"),
    microWinHeadline: document.getElementById("microWinHeadline"),
    microWinTimestamp: document.getElementById("microWinTimestamp"),
    progressChecklist: document.getElementById("progressChecklist"),
    stepIndicator: document.getElementById("stepIndicator"),
    wizardSteps: [...document.querySelectorAll(".wizard-step")],
    startFromNicheButton: document.getElementById("startFromNicheButton"),
    skipToIdeasButton: document.getElementById("skipToIdeasButton"),
    manualNicheCard: document.getElementById("manualNicheCard"),
    manualNicheInput: document.getElementById("manualNicheInput"),
    manualNicheStatus: document.getElementById("manualNicheStatus"),
    manualNicheRecommendation: document.getElementById("manualNicheRecommendation"),
    manualNicheSuggestion: document.getElementById("manualNicheSuggestion"),
    manualNicheFollowups: document.getElementById("manualNicheFollowups"),
    manualNicheAudienceField: document.getElementById("manualNicheAudienceField"),
    manualNicheAudiencePrompt: document.getElementById("manualNicheAudiencePrompt"),
    manualNicheAudienceInput: document.getElementById("manualNicheAudienceInput"),
    manualNicheOutcomeField: document.getElementById("manualNicheOutcomeField"),
    manualNicheOutcomePrompt: document.getElementById("manualNicheOutcomePrompt"),
    manualNicheOutcomeInput: document.getElementById("manualNicheOutcomeInput"),
    manualNicheBackButton: document.getElementById("manualNicheBackButton"),
    manualNicheUseButton: document.getElementById("manualNicheUseButton"),
    goIdeasFromNicheButton: document.getElementById("goIdeasFromNicheButton"),
    goEditStepButton: document.getElementById("goEditStepButton"),
    goSeoStepButton: document.getElementById("goSeoStepButton"),
    goTrackerStepButton: document.getElementById("goTrackerStepButton"),
    goRoadmapStepButton: document.getElementById("goRoadmapStepButton"),
    startAgainButton: document.getElementById("startAgainButton"),
    stepButtons: [...document.querySelectorAll("[data-go-step]")],
    nicheQuestions: document.getElementById("nicheQuestions"),
    nicheValidationMessage: document.getElementById("nicheValidationMessage"),
    generateNichesButton: document.getElementById("generateNichesButton"),
    autoFillAnswersButton: document.getElementById("autoFillAnswersButton"),
    nicheResults: document.getElementById("nicheResults"),
    creatorLevel: document.getElementById("creatorLevel"),
    postingPattern: document.getElementById("postingPattern"),
    generateIdeasButton: document.getElementById("generateIdeasButton"),
    dailyIdeas: document.getElementById("dailyIdeas"),
    editNicheInput: document.getElementById("editNicheInput"),
    editDemandScoreInput: document.getElementById("editDemandScoreInput"),
    editableIdeas: document.getElementById("editableIdeas"),
    saveEditChangesButton: document.getElementById("saveEditChangesButton"),
    generateSeoButton: document.getElementById("generateSeoButton"),
    seoIdeasOutput: document.getElementById("seoIdeasOutput"),
    trackerProgressFill: document.getElementById("trackerProgressFill"),
    trackerProgressLabel: document.getElementById("trackerProgressLabel"),
    trackerIdeaCards: document.getElementById("trackerIdeaCards"),
    dailyDateInput: document.getElementById("dailyDateInput"),
    dailyFollowersInput: document.getElementById("dailyFollowersInput"),
    dailyViewsInput: document.getElementById("dailyViewsInput"),
    dailyReachInput: document.getElementById("dailyReachInput"),
    dailyProfileVisitsInput: document.getElementById("dailyProfileVisitsInput"),
    dailyReelsInput: document.getElementById("dailyReelsInput"),
    saveDailyStatsButton: document.getElementById("saveDailyStatsButton"),
    accountTrackerOutput: document.getElementById("accountTrackerOutput"),
    toast: document.getElementById("toast")
  };
}

function loadSession() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.session) || "null");
  } catch {
    return null;
  }
}

function saveSession(session) {
  localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(session));
}

function clearSession() {
  localStorage.removeItem(STORAGE_KEYS.session);
}

function getStepsUnlockedKey() {
  return `${STORAGE_KEYS.stepsUnlocked}_${state.session?.userId || "guest"}`;
}

function loadStepsUnlocked() {
  try {
    return localStorage.getItem(getStepsUnlockedKey()) === "true";
  } catch {
    return false;
  }
}

function saveStepsUnlocked(isUnlocked) {
  localStorage.setItem(getStepsUnlockedKey(), String(Boolean(isUnlocked)));
}

function getMicroWinsCache() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.microWins) || "[]");
  } catch {
    return [];
  }
}

function setMicroWinsCache(microWins) {
  localStorage.setItem(STORAGE_KEYS.microWins, JSON.stringify(microWins));
}

function applyTheme(theme) {
  const nextTheme = theme || localStorage.getItem(STORAGE_KEYS.theme) || "light";
  document.body.setAttribute("data-theme", nextTheme);
  localStorage.setItem(STORAGE_KEYS.theme, nextTheme);
  const isDark = nextTheme === "dark";
  const icon = isDark ? "☀️" : "🌙";
  const text = isDark ? "Switch to light mode" : "Switch to dark mode";
  elements.themeToggleIcon.textContent = icon;
  elements.themeToggleLabel.textContent = text;
  elements.authThemeIcon.textContent = icon;
  elements.authThemeLabel.textContent = text;
}

function toggleTheme() {
  applyTheme(document.body.getAttribute("data-theme") === "dark" ? "light" : "dark");
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function api(path, options = {}) {
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {})
  };

  if (state.session?.token) {
    headers.Authorization = `Bearer ${state.session.token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.detail || "Request failed");
  }
  return data;
}

function createEmptyUserShell(name = "", email = "") {
  return {
    id: "",
    name,
    email,
    niche: { selected: "", demandScore: 0, title: "", rationale: "" },
    answers: Array(7).fill(""),
    daily3: [],
    seoIdeas: [],
    tracker: { ideaStatuses: [], dailyStats: [] },
    progress: 0,
    microWins: [],
    createdAt: new Date().toISOString()
  };
}

function setLoading(button, isLoading, loadingText) {
  if (!button) return;
  if (!button.dataset.originalText) {
    button.dataset.originalText = button.textContent;
  }
  button.disabled = isLoading;
  button.textContent = isLoading ? loadingText : button.dataset.originalText;
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.hidden = false;
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    elements.toast.hidden = true;
  }, 2400);
}

function setAuthMode(mode) {
  state.authMode = mode;
  const isLogin = mode === "login";
  elements.authTitle.textContent = isLogin ? "Login to CreatorFlowRD" : "Create your account";
  elements.authSubtitle.textContent = isLogin
    ? "Use your saved account to open your dashboard."
    : "Create your account to save niche ideas, progress, and micro-wins.";
  elements.authSubmit.textContent = isLogin ? "Login" : "Create account";
  elements.authSwitchButton.textContent = isLogin ? "Need an account? Sign up" : "Already have an account? Login";
  elements.authNameField.style.display = isLogin ? "none" : "grid";
  clearAuthErrors();
}

function clearAuthErrors() {
  elements.authMessage.textContent = "";
  elements.authNameError.textContent = "";
  elements.authEmailError.textContent = "";
  elements.authPasswordError.textContent = "";
}

function validateAuthForm() {
  clearAuthErrors();
  let valid = true;
  const email = elements.authEmail.value.trim();
  const password = elements.authPassword.value.trim();
  const name = elements.authName.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (state.authMode === "signup" && !name) {
    elements.authNameError.textContent = "Name is required.";
    valid = false;
  }
  if (!emailPattern.test(email)) {
    elements.authEmailError.textContent = "Please enter a valid email address.";
    valid = false;
  }
  if (password.length < 6) {
    elements.authPasswordError.textContent = "Password must be at least 6 characters.";
    valid = false;
  }
  return valid;
}

function getUserAnswersCount() {
  return (state.user?.answers || []).filter((answer) => answer.trim()).length;
}

function getSelectedNiche() {
  return state.user?.niche?.selected?.trim() || "";
}

function hasSelectedNiche() {
  return Boolean(getSelectedNiche());
}

function getDefaultManualTopic(text) {
  return text
    .trim()
    .replace(/\bfor\b.*/i, "")
    .replace(/\bto\b.*/i, "")
    .replace(/\bwho\b.*/i, "")
    .trim();
}

function buildManualSuggestion(topic, audience, outcome) {
  const cleanTopic = topic || "practical content";
  const cleanAudience = audience || "busy beginners";
  const cleanOutcome = outcome || "solve one specific problem";
  return `Try "${cleanTopic} for ${cleanAudience} who want to ${cleanOutcome}."`;
}

function assessManualNiche(nicheText, audienceText, outcomeText) {
  const niche = nicheText.trim();
  const audience = audienceText.trim();
  const outcome = outcomeText.trim();
  const lower = niche.toLowerCase();
  const tokens = lower.split(/\s+/).filter(Boolean);
  const broadTerms = new Set([
    "health",
    "fitness",
    "business",
    "marketing",
    "productivity",
    "lifestyle",
    "food",
    "wellness",
    "finance",
    "education",
    "content",
    "creator"
  ]);
  const audienceKeywords = /\b(for|moms|parents|students|beginners|freelancers|creators|founders|shift workers|professionals|coaches|women|men)\b/i;
  const outcomeKeywords = /\b(help|tips|systems|strategy|content|meal prep|reels|captions|seo|growth|routine|editing|budget|strength|energy|sleep|confidence)\b/i;
  const hasAudience = Boolean(audience) || audienceKeywords.test(niche);
  const hasOutcome = Boolean(outcome) || outcomeKeywords.test(niche) || /\b(to|with|without)\b/i.test(niche);
  const isVeryShort = tokens.length < 2;
  const isGenericPhrase = tokens.length <= 2 && tokens.every((token) => broadTerms.has(token));
  const topic = getDefaultManualTopic(niche) || niche || "content";
  const followups = [];

  if (!hasAudience) {
    followups.push({
      field: "audience",
      prompt: "Who is this niche for?"
    });
  }
  if (!hasOutcome) {
    followups.push({
      field: "outcome",
      prompt: "What result or problem do you help with?"
    });
  }

  if (!niche) {
    return {
      tone: "neutral",
      label: "Add your niche",
      message: "A clear niche usually says what you help with and who it is for.",
      suggestion: "",
      followups: []
    };
  }

  if (isVeryShort || (!hasAudience && !hasOutcome)) {
    return {
      tone: "warn",
      label: "Too vague",
      message: "This needs more detail before it can guide Daily 3 well.",
      suggestion: buildManualSuggestion(topic, audience, outcome),
      followups
    };
  }

  if (isGenericPhrase || !hasAudience || !hasOutcome) {
    return {
      tone: "warn",
      label: "Too broad",
      message: "This is a real niche direction, but tightening the audience or outcome will make the ideas much better.",
      suggestion: buildManualSuggestion(topic, audience, outcome),
      followups
    };
  }

  return {
    tone: "good",
    label: "Good to go",
    message: "This is specific enough to generate stronger Daily 3 ideas.",
    suggestion: `Nice choice: "${niche}".`,
    followups: []
  };
}

function syncManualNicheInputsFromState() {
  const storedManualNiche = state.user?.nicheOptions?.length ? "" : getSelectedNiche();
  const nextNiche = state.ui.manualNicheInput || storedManualNiche;
  if (document.activeElement !== elements.manualNicheInput) {
    elements.manualNicheInput.value = nextNiche;
  }
  if (document.activeElement !== elements.manualNicheAudienceInput) {
    elements.manualNicheAudienceInput.value = state.ui.manualNicheAudience;
  }
  if (document.activeElement !== elements.manualNicheOutcomeInput) {
    elements.manualNicheOutcomeInput.value = state.ui.manualNicheOutcome;
  }
}

function updateManualNicheFeedback() {
  const assessment = assessManualNiche(
    elements.manualNicheInput.value,
    elements.manualNicheAudienceInput.value,
    elements.manualNicheOutcomeInput.value
  );
  elements.manualNicheStatus.textContent = assessment.label;
  elements.manualNicheStatus.classList.toggle("is-good", assessment.tone === "good");
  elements.manualNicheStatus.classList.toggle("is-warn", assessment.tone === "warn");
  elements.manualNicheRecommendation.textContent = assessment.message;
  elements.manualNicheSuggestion.hidden = !assessment.suggestion;
  elements.manualNicheSuggestion.textContent = assessment.suggestion;

  const audienceFollowup = assessment.followups.find((item) => item.field === "audience");
  const outcomeFollowup = assessment.followups.find((item) => item.field === "outcome");

  elements.manualNicheFollowups.hidden = !assessment.followups.length;
  elements.manualNicheAudienceField.hidden = !audienceFollowup;
  elements.manualNicheOutcomeField.hidden = !outcomeFollowup;
  if (audienceFollowup) {
    elements.manualNicheAudiencePrompt.textContent = audienceFollowup.prompt;
  }
  if (outcomeFollowup) {
    elements.manualNicheOutcomePrompt.textContent = outcomeFollowup.prompt;
  }

  return assessment;
}

function computeStepProgress() {
  const progressMap = [
    true,
    hasSelectedNiche(),
    (state.user?.daily3 || []).length > 0,
    (state.user?.daily3 || []).some((idea) => idea.title?.trim()),
    (state.user?.seoIdeas || []).length > 0,
    (state.user?.tracker?.ideaStatuses || []).length > 0,
    state.currentStep === 6
  ];

  const completeCount = progressMap.filter(Boolean).length;
  return Math.round((completeCount / 7) * 100);
}

function renderRoadmap(target) {
  target.innerHTML = ROADMAP.map((week) => `
    <article class="result-card">
      <div class="score-badge">${escapeHtml(week.week)}</div>
      <h3>${escapeHtml(week.title)}</h3>
      <ul>
        ${week.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ul>
    </article>
  `).join("");
}

function renderProgressChecklist() {
  const steps = [
    {
      title: "Choose your niche",
      detail: hasSelectedNiche() ? state.user.niche.selected : "Pick one clear lane before creating content.",
      complete: hasSelectedNiche()
    },
    {
      title: "Generate Daily 3",
      detail: (state.user?.daily3 || []).length ? `${state.user.daily3.length} ideas ready` : "Create three content ideas.",
      complete: (state.user?.daily3 || []).length > 0
    },
    {
      title: "Track a publishing win",
      detail: state.user?.microWins?.length ? state.user.microWins[state.user.microWins.length - 1].text : "Micro-wins appear here after actions.",
      complete: (state.user?.microWins || []).length > 0
    }
  ];

  elements.progressChecklist.innerHTML = steps.map((step) => `
    <div class="check-item ${step.complete ? "is-complete" : ""}">
      <span class="check-dot"></span>
      <div class="check-copy">
        <strong>${escapeHtml(step.title)}</strong>
        <span>${escapeHtml(step.detail)}</span>
      </div>
    </div>
  `).join("");
}

function renderMicroWin() {
  const latest = state.user?.microWins?.[state.user.microWins.length - 1] || getMicroWinsCache().slice(-1)[0];
  if (!latest) {
    elements.microWinHeadline.textContent = "No micro-win yet";
    elements.microWinTimestamp.textContent = "Start by choosing your path";
    return;
  }

  elements.microWinHeadline.textContent = `${latest.icon || "✨"} ${latest.text}`;
  elements.microWinTimestamp.textContent = latest.timestamp;
}

function renderStepIndicator() {
  const visibleSteps = [
    { step: 0, label: "Start" },
    { step: 1, label: "Niche" },
    { step: 2, label: "Ideas" },
    { step: 3, label: "Edit" },
    { step: 4, label: "SEO" },
    { step: 5, label: "Tracker" },
    { step: 6, label: "Roadmap" }
  ];
  const isUnlocked = state.ui.stepNavUnlocked;
  elements.stepIndicator.innerHTML = visibleSteps.map((item, index) => `
    <button class="step-pill ${state.currentStep === item.step ? "is-active" : ""} ${state.currentStep > item.step ? "is-done" : ""} ${isUnlocked ? "is-clickable" : ""}" type="button" data-step-indicator="${item.step}" ${isUnlocked ? "" : "disabled"}>
      ${index + 1}. ${escapeHtml(item.label)}
    </button>
  `).join("");

  elements.stepIndicator.querySelectorAll("[data-step-indicator]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!state.ui.stepNavUnlocked) return;
      goToStep(Number(button.getAttribute("data-step-indicator")), { skipGuard: false });
    });
  });
}

function renderSummary() {
  if (state.currentStep === 6 && !state.ui.stepNavUnlocked) {
    state.ui.stepNavUnlocked = true;
    saveStepsUnlocked(true);
  }
  const progress = computeStepProgress();
  elements.progressPercent.textContent = `${progress}%`;
  document.body.style.setProperty("--progress-angle", `${Math.round((progress / 100) * 360)}deg`);
  elements.selectedNicheLabel.textContent = getSelectedNiche() || "No niche chosen";
  elements.daily3Count.textContent = `${(state.user?.daily3 || []).length} ideas`;
  elements.currentUserName.textContent = state.user?.name || "Guest";
  renderMicroWin();
  renderProgressChecklist();
  renderStepIndicator();
}

function goToStep(stepNumber, options = {}) {
  const {
    skipGuard = false,
    warningMessage = "Please choose a niche before continuing.",
    preserveManualNiche = false
  } = options;
  let nextStep = Math.max(0, Math.min(6, stepNumber));
  if (!skipGuard && nextStep === 2 && !hasSelectedNiche()) {
    nextStep = 1;
    showToast(warningMessage);
  }
  if (nextStep === 0 && !preserveManualNiche) {
    state.ui.manualNicheOpen = false;
  }
  state.currentStep = nextStep;
  elements.wizardSteps.forEach((step) => {
    step.classList.toggle("is-visible", Number(step.dataset.step) === state.currentStep);
  });
  renderSummary();
  renderManualNiche();
}

function renderAuthGate() {
  const loggedIn = Boolean(state.session?.userId && state.user);
  elements.authGate.hidden = loggedIn;
  elements.appShell.classList.toggle("is-locked", !loggedIn);
}

async function persistUser(message) {
  if (!state.user?.id) return;
  state.user.progress = computeStepProgress();
  const response = await api(`/user/${state.user.id}`, {
    method: "PUT",
    body: JSON.stringify(state.user)
  });
  state.user = response.user;
  if (message) showToast(message);
  renderAll();
}

async function logMicroWin(text, icon) {
  if (!state.user?.id) return;
  const response = await api("/micro-win", {
    method: "POST",
    body: JSON.stringify({ userId: state.user.id, text, icon })
  });
  state.user.microWins = response.microWins;
  setMicroWinsCache(response.microWins);
  renderSummary();
}

function renderQuestions() {
  const answers = state.user?.answers || Array(7).fill("");
  const questions = [
    "What can you explain easily, even when you are tired?",
    "What problem have you solved in your own life that others still struggle with?",
    "What advice do you think sounds nice but does not work in real life?",
    "What do people keep asking you for help with?",
    "What have you learned by doing it the hard way yourself?",
    "What topic could you post about 50 times without getting bored?",
    "Which group of people do you understand because you used to be one of them?"
  ];

  elements.nicheQuestions.innerHTML = questions.map((question, index) => `
    <label class="field">
      <span>Q${index + 1}. ${escapeHtml(question)}</span>
      <textarea data-answer-index="${index}" rows="4" placeholder="Write in simple words.">${escapeHtml(answers[index] || "")}</textarea>
    </label>
  `).join("");

  elements.nicheQuestions.querySelectorAll("textarea").forEach((textarea) => {
    textarea.addEventListener("input", (event) => {
      const index = Number(event.target.getAttribute("data-answer-index"));
      state.user.answers[index] = event.target.value;
      updateGenerateNichesState();
    });
  });
}

function renderManualNiche() {
  elements.manualNicheCard.hidden = !state.ui.manualNicheOpen;
  elements.manualNicheInput.disabled = !state.ui.manualNicheOpen;
  elements.manualNicheAudienceInput.disabled = !state.ui.manualNicheOpen;
  elements.manualNicheOutcomeInput.disabled = !state.ui.manualNicheOpen;
  elements.manualNicheBackButton.disabled = !state.ui.manualNicheOpen;
  syncManualNicheInputsFromState();
  const assessment = updateManualNicheFeedback();
  const canUseManualNiche = Boolean(elements.manualNicheInput.value.trim()) && assessment.tone === "good";
  elements.manualNicheUseButton.disabled = !state.ui.manualNicheOpen || !canUseManualNiche;
}

function updateGenerateNichesState() {
  const enoughAnswers = getUserAnswersCount() >= 4;
  elements.generateNichesButton.disabled = !enoughAnswers || state.loading.niches;
  elements.goIdeasFromNicheButton.disabled = !hasSelectedNiche();
  elements.nicheValidationMessage.textContent = enoughAnswers
    ? "Ready to generate niche suggestions."
    : "Fill in at least 4 answers first.";
}

function renderNiches() {
  const selected = state.user?.niche?.selected;
  const options = state.user?.nicheOptions || [];
  if (!options.length) {
    elements.nicheResults.innerHTML = `<div class="inline-message">Your niche suggestions will appear here.</div>`;
    return;
  }

  elements.nicheResults.innerHTML = options.map((niche) => `
    <article class="result-card">
      <div class="score-badge">Demand score ${escapeHtml(niche.demandScore)}/10</div>
      ${selected === niche.title ? '<div class="tag">Selected</div>' : ""}
      <h3>${escapeHtml(niche.title)}</h3>
      <p>${escapeHtml(niche.description)}</p>
      <p><strong>Why it fits:</strong> ${escapeHtml(niche.rationale)}</p>
      <div class="action-row">
        <button class="primary-button compact-button" data-select-niche="${escapeHtml(niche.title)}" data-score="${escapeHtml(niche.demandScore)}" data-rationale="${escapeHtml(niche.rationale)}" type="button">Choose niche</button>
      </div>
    </article>
  `).join("");

  elements.nicheResults.querySelectorAll("[data-select-niche]").forEach((button) => {
    button.addEventListener("click", async () => {
      state.user.niche = {
        selected: button.dataset.selectNiche,
        demandScore: Number(button.dataset.score),
        title: button.dataset.selectNiche,
        rationale: button.dataset.rationale
      };
      state.ui.manualNicheOpen = false;
      state.ui.manualNicheInput = "";
      state.ui.manualNicheAudience = "";
      state.ui.manualNicheOutcome = "";
      await persistUser();
      await logMicroWin("You chose a niche!", "🎯");
      renderNiches();
    });
  });
}

function renderIdeas() {
  const ideas = state.user?.daily3 || [];
  if (!ideas.length) {
    elements.dailyIdeas.innerHTML = `<div class="inline-message">Generate Daily 3 to see your ideas here.</div>`;
    return;
  }

  elements.dailyIdeas.innerHTML = ideas.map((idea, index) => `
    <article class="result-card">
      <div class="tag">${escapeHtml(idea.format)}</div>
      <h3>${escapeHtml(idea.title)}</h3>
      <p><strong>Why now:</strong> ${escapeHtml(idea.whyNow)}</p>
      <p><strong>Hook:</strong> ${escapeHtml(idea.hook)}</p>
      <p><strong>Angle:</strong> ${escapeHtml(idea.angle)}</p>
      <p><strong>CTA:</strong> ${escapeHtml(idea.cta)}</p>
      <div class="idea-action-row">
        <button class="small-button" data-copy-idea="${index}" type="button">Copy</button>
        <button class="small-button" data-edit-step="${index}" type="button">Edit</button>
        <button class="small-button" data-regenerate-idea="${index}" type="button">Regenerate</button>
        <button class="small-button danger-button" data-delete-idea="${index}" type="button">Delete</button>
      </div>
    </article>
  `).join("");

  elements.dailyIdeas.querySelectorAll("[data-copy-idea]").forEach((button) => {
    button.addEventListener("click", async () => {
      const idea = ideas[Number(button.dataset.copyIdea)];
      await navigator.clipboard.writeText(`${idea.title}\nHook: ${idea.hook}\nAngle: ${idea.angle}\nCTA: ${idea.cta}`);
      showToast("Idea copied.");
    });
  });

  elements.dailyIdeas.querySelectorAll("[data-edit-step]").forEach((button) => {
    button.addEventListener("click", () => {
      state.ui.editIdeaIndex = Number(button.dataset.editStep);
      goToStep(3, { skipGuard: true });
    });
  });

  elements.dailyIdeas.querySelectorAll("[data-delete-idea]").forEach((button) => {
    button.addEventListener("click", async () => {
      state.user.daily3.splice(Number(button.dataset.deleteIdea), 1);
      state.user.tracker.ideaStatuses.splice(Number(button.dataset.deleteIdea), 1);
      await persistUser("Idea deleted.");
    });
  });

  elements.dailyIdeas.querySelectorAll("[data-regenerate-idea]").forEach((button) => {
    button.addEventListener("click", async () => {
      const response = await api("/content/generate", {
        method: "POST",
        body: JSON.stringify({
          niche: state.user.niche.selected,
          creatorLevel: state.user.creatorLevel || elements.creatorLevel.value,
          postingPattern: state.user.postingPattern || elements.postingPattern.value
        })
      });
      const replacement = response.ideas[0];
      const index = Number(button.dataset.regenerateIdea);
      state.user.daily3[index] = replacement;
      await persistUser("Idea regenerated.");
    });
  });
}

function renderEditableIdeas() {
  const ideas = state.user?.daily3 || [];
  elements.editNicheInput.value = state.user?.niche?.selected || "";
  elements.editDemandScoreInput.value = state.user?.niche?.demandScore || "";
  if (!ideas.length) {
    elements.editableIdeas.innerHTML = `<div class="inline-message">Generate Daily 3 first, then refine the ideas here.</div>`;
    return;
  }

  const selectedIndex = Number.isInteger(state.ui.editIdeaIndex) ? state.ui.editIdeaIndex : null;
  const visibleIdeas = selectedIndex !== null && ideas[selectedIndex]
    ? [{ idea: ideas[selectedIndex], index: selectedIndex }]
    : ideas.map((idea, index) => ({ idea, index }));
  const editNotice = selectedIndex !== null && ideas[selectedIndex]
    ? `<div class="inline-message">Editing only Idea ${selectedIndex + 1}. Use the Step 3 Next Step button if you want to review all ideas together.</div>`
    : "";

  elements.editableIdeas.innerHTML = `
    ${editNotice}
    ${visibleIdeas.map(({ idea, index }) => `
    <div class="editable-idea-card">
      <h3>Idea ${index + 1}</h3>
      <label class="field">
        <span>Title</span>
        <input data-edit-field="title" data-edit-index="${index}" value="${escapeHtml(idea.title)}">
      </label>
      <label class="field">
        <span>Hook</span>
        <textarea data-edit-field="hook" data-edit-index="${index}" rows="3">${escapeHtml(idea.hook)}</textarea>
      </label>
      <label class="field">
        <span>Angle</span>
        <textarea data-edit-field="angle" data-edit-index="${index}" rows="3">${escapeHtml(idea.angle)}</textarea>
      </label>
      <label class="field">
        <span>CTA</span>
        <textarea data-edit-field="cta" data-edit-index="${index}" rows="3">${escapeHtml(idea.cta)}</textarea>
      </label>
    </div>
  `).join("")}
  `;
}

function generateSeoIdeas() {
  const niche = state.user?.niche?.selected || "";
  return (state.user?.daily3 || []).map((idea) => {
    const topicSeed = `${idea.title} ${niche}`.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean).slice(0, 5);
    const keywords = [...new Set([niche, ...topicSeed].filter(Boolean))].slice(0, 6);
    const hashtags = keywords
      .map((word) => `#${word.replace(/\s+/g, "").replace(/[^a-zA-Z0-9]/g, "")}`)
      .filter((tag) => tag.length > 2)
      .slice(0, 8);
    const caption = `${idea.hook}\n\n${idea.angle}\n\n${idea.cta}\n\nSave this if you want a simpler way to stay consistent with ${niche.toLowerCase()}.`;
    return {
      title: idea.title,
      caption,
      hashtags,
      keywords
    };
  });
}

function renderSeoIdeas() {
  const seoIdeas = state.user?.seoIdeas || [];
  if (!seoIdeas.length) {
    elements.seoIdeasOutput.innerHTML = `<div class="inline-message">Generate SEO to create captions, hashtags, and keywords for each idea.</div>`;
    return;
  }

  elements.seoIdeasOutput.innerHTML = seoIdeas.map((item, index) => `
    <article class="result-card">
      <h3>${escapeHtml(item.title)}</h3>
      <p><strong>Caption</strong></p>
      <p>${escapeHtml(item.caption).replace(/\n/g, "<br>")}</p>
      <p><strong>Hashtags</strong></p>
      <p>${item.hashtags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join(" ")}</p>
      <p><strong>Keywords</strong></p>
      <p>${item.keywords.map((keyword) => `<span class="tag">${escapeHtml(keyword)}</span>`).join(" ")}</p>
      <div class="copy-row">
        <button class="small-button" data-copy-caption="${index}" type="button">Copy Caption</button>
        <button class="small-button" data-copy-hashtags="${index}" type="button">Copy Hashtags</button>
      </div>
    </article>
  `).join("");

  elements.seoIdeasOutput.querySelectorAll("[data-copy-caption]").forEach((button) => {
    button.addEventListener("click", async () => {
      await navigator.clipboard.writeText(seoIdeas[Number(button.dataset.copyCaption)].caption);
      showToast("Caption copied.");
    });
  });

  elements.seoIdeasOutput.querySelectorAll("[data-copy-hashtags]").forEach((button) => {
    button.addEventListener("click", async () => {
      await navigator.clipboard.writeText(seoIdeas[Number(button.dataset.copyHashtags)].hashtags.join(" "));
      showToast("Hashtags copied.");
    });
  });
}

function getTrackerStatuses() {
  const statuses = state.user?.tracker?.ideaStatuses || [];
  while (statuses.length < (state.user?.daily3 || []).length) {
    statuses.push("Not Started");
  }
  return statuses;
}

function renderTrackerIdeas() {
  const ideas = state.user?.daily3 || [];
  const statuses = getTrackerStatuses();
  state.user.tracker.ideaStatuses = statuses;

  if (!ideas.length) {
    elements.trackerIdeaCards.innerHTML = `<div class="inline-message">Generate Daily 3 first so you can track posting progress here.</div>`;
    elements.trackerProgressFill.style.width = "0%";
    elements.trackerProgressLabel.textContent = "0% complete";
    return;
  }

  const publishedCount = statuses.filter((status) => status === "Published").length;
  const progress = Math.round((publishedCount / ideas.length) * 100);
  elements.trackerProgressFill.style.width = `${progress}%`;
  elements.trackerProgressLabel.textContent = `${progress}% complete`;

  elements.trackerIdeaCards.innerHTML = ideas.map((idea, index) => `
    <div class="tracker-idea-card">
      <h3>${escapeHtml(idea.title)}</h3>
      <p>${escapeHtml(idea.hook)}</p>
      <label class="field">
        <span>Status</span>
        <select data-tracker-index="${index}">
          ${STATUS_OPTIONS.map((option) => `<option value="${escapeHtml(option)}" ${statuses[index] === option ? "selected" : ""}>${escapeHtml(option)}</option>`).join("")}
        </select>
      </label>
    </div>
  `).join("");

  elements.trackerIdeaCards.querySelectorAll("[data-tracker-index]").forEach((select) => {
    select.addEventListener("change", async (event) => {
      const index = Number(event.target.getAttribute("data-tracker-index"));
      const previous = state.user.tracker.ideaStatuses[index];
      state.user.tracker.ideaStatuses[index] = event.target.value;
      await persistUser();
      renderTrackerIdeas();
      if (event.target.value === "Published" && previous !== "Published") {
        await logMicroWin("You published your first post!", "🚀");
      }
    });
  });
}

function renderDailyStats() {
  const entries = state.user?.tracker?.dailyStats || [];
  if (!entries.length) {
    elements.accountTrackerOutput.innerHTML = `<div class="inline-message">Save one daily row to build your account tracking history.</div>`;
    return;
  }

  elements.accountTrackerOutput.innerHTML = `
    <div class="output-card">
      <h3>Daily account history</h3>
      <div class="tracker-table">
        <div class="tracker-row tracker-head">
          <span>Date</span>
          <span>Followers</span>
          <span>Views</span>
          <span>Reach</span>
          <span>Profile visits</span>
          <span>Reels</span>
        </div>
        ${entries.slice().reverse().slice(0, 7).map((entry) => `
          <div class="tracker-row">
            <span>${escapeHtml(entry.date)}</span>
            <span>${escapeHtml(entry.followers)}</span>
            <span>${escapeHtml(entry.views)}</span>
            <span>${escapeHtml(entry.reach)}</span>
            <span>${escapeHtml(entry.profileVisits)}</span>
            <span>${escapeHtml(entry.reelsPosted)}</span>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function renderAdminPanel() {
  const isAdmin = state.user?.email === "admin@creatorflowrd.local";
  elements.adminPanel.hidden = !isAdmin;
  if (!isAdmin) {
    return;
  }

  Promise.all([api("/admin/users"), api("/admin/login-events")])
    .then(([usersData, loginEventsData]) => {
      elements.adminUsersOutput.innerHTML = usersData.users.length ? usersData.users.map((user) => `
        <div class="admin-user-card">
          <div class="admin-user-meta">
            <span class="admin-kicker">User ID</span>
            <code class="admin-code">${escapeHtml(user.id)}</code>
            <strong>${escapeHtml(user.name)}</strong>
            <span>${escapeHtml(user.email)}</span>
            <span>Created: ${escapeHtml(user.created_at || "Unknown")}</span>
            <span>Last login: ${escapeHtml(user.last_login_at || "Never")}</span>
          </div>
          ${user.email === "admin@creatorflowrd.local" ? '<span class="status-badge">Protected admin</span>' : `<button class="ghost-button compact-button danger-button" data-delete-user="${escapeHtml(user.id)}" type="button">Delete user</button>`}
        </div>
      `).join("") : `<div class="inline-message">No accounts found.</div>`;

      elements.adminLoginsOutput.innerHTML = loginEventsData.login_events.length ? loginEventsData.login_events.map((event) => `
        <div class="admin-login-card">
          <span class="admin-kicker">Login time</span>
          <strong>${escapeHtml(event.time)}</strong>
          <span>${escapeHtml(event.name)}</span>
          <span>${escapeHtml(event.email)}</span>
          <code class="admin-code">${escapeHtml(event.user_id)}</code>
        </div>
      `).join("") : `<div class="inline-message">No login events recorded yet.</div>`;

      elements.adminUsersOutput.querySelectorAll("[data-delete-user]").forEach((button) => {
        button.addEventListener("click", async () => {
          await api(`/admin/users/${button.dataset.deleteUser}`, { method: "DELETE" });
          showToast("User deleted.");
          renderAdminPanel();
        });
      });
    })
    .catch(() => {
      elements.adminUsersOutput.innerHTML = `<div class="inline-message">Admin account data could not be loaded.</div>`;
      elements.adminLoginsOutput.innerHTML = `<div class="inline-message">Login history could not be loaded.</div>`;
    });
}

function renderAll() {
  if (!state.user) {
    state.user = createEmptyUserShell();
  }
  renderAuthGate();
  renderQuestions();
  renderManualNiche();
  updateGenerateNichesState();
  renderNiches();
  renderIdeas();
  renderEditableIdeas();
  renderSeoIdeas();
  renderTrackerIdeas();
  renderDailyStats();
  renderSummary();
  renderAdminPanel();
}

async function hydrateUser() {
  if (!state.session?.userId) {
    state.user = null;
    renderAll();
    return;
  }

  try {
    const response = await api(`/user/${state.session.userId}`);
    state.user = response.user;
    state.user.microWins = response.user.microWins || [];
    setMicroWinsCache(state.user.microWins);
    state.ui.stepNavUnlocked = loadStepsUnlocked() || state.user.progress >= 100;
    if (state.ui.stepNavUnlocked) {
      saveStepsUnlocked(true);
    }
    state.ui.manualNicheOpen = false;
    state.ui.manualNicheInput = "";
    state.ui.manualNicheAudience = "";
    state.ui.manualNicheOutcome = "";
    goToStep(Math.min(state.currentStep, 6));
    renderAll();
  } catch {
    clearSession();
    state.session = null;
    state.user = null;
    state.ui.stepNavUnlocked = false;
    renderAll();
  }
}

async function handleAuthSubmit(event) {
  event.preventDefault();
  if (!validateAuthForm()) return;

  clearAuthErrors();
  const mode = state.authMode;
  setLoading(elements.authSubmit, true, state.authMode === "login" ? "Logging in..." : "Creating...");

  try {
    if (state.authMode === "signup") {
      const signupResponse = await api("/auth/signup", {
        method: "POST",
        body: JSON.stringify({
          name: elements.authName.value.trim(),
          email: elements.authEmail.value.trim(),
          password: elements.authPassword.value.trim()
        })
      });
      state.session = { token: signupResponse.token, userId: signupResponse.user.id };
      saveSession(state.session);
      state.user = signupResponse.user;
    } else {
      const loginResponse = await api("/auth/login", {
        method: "POST",
        body: JSON.stringify({
          email: elements.authEmail.value.trim(),
          password: elements.authPassword.value.trim()
        })
      });
      state.session = { token: loginResponse.token, userId: loginResponse.user.id };
      saveSession(state.session);
      state.user = loginResponse.user;
    }

    setMicroWinsCache(state.user.microWins || []);
    state.ui.stepNavUnlocked = loadStepsUnlocked() || state.user.progress >= 100;
    if (state.ui.stepNavUnlocked) {
      saveStepsUnlocked(true);
    }
    elements.authForm.reset();
    setAuthMode("login");
    renderAll();
    goToStep(state.user.niche?.selected ? 2 : 0);
    showToast(mode === "login" ? "Welcome back." : "Account created.");
  } catch (error) {
    elements.authMessage.textContent = error.message;
  } finally {
    setLoading(elements.authSubmit, false, "");
  }
}

async function generateNiches() {
  if (getUserAnswersCount() < 4) return;
  setLoading(elements.generateNichesButton, true, "Generating...");
  try {
    const response = await api("/niche/generate", {
      method: "POST",
      body: JSON.stringify({ answers: state.user.answers })
    });
    state.user.nicheOptions = response.suggestions;
    await persistUser();
  } catch (error) {
    showToast(error.message);
  } finally {
    setLoading(elements.generateNichesButton, false, "");
    updateGenerateNichesState();
  }
}

async function generateIdeas() {
  if (!hasSelectedNiche()) {
    goToStep(2, { warningMessage: "Please choose a niche before continuing." });
    return;
  }
  setLoading(elements.generateIdeasButton, true, "Generating...");
  try {
    const response = await api("/content/generate", {
      method: "POST",
      body: JSON.stringify({
        niche: state.user.niche.selected,
        creatorLevel: elements.creatorLevel.value,
        postingPattern: elements.postingPattern.value
      })
    });
    state.user.creatorLevel = elements.creatorLevel.value;
    state.user.postingPattern = elements.postingPattern.value;
    state.user.daily3 = response.ideas;
    state.user.tracker.ideaStatuses = response.ideas.map(() => "Not Started");
    state.ui.editIdeaIndex = null;
    await persistUser();
    await logMicroWin("You generated 3 content ideas!", "💡");
  } catch (error) {
    showToast(error.message);
  } finally {
    setLoading(elements.generateIdeasButton, false, "");
  }
}

async function saveEditChanges() {
  const daily3 = [...(state.user.daily3 || [])];
  elements.editableIdeas.querySelectorAll("[data-edit-field]").forEach((field) => {
    const index = Number(field.getAttribute("data-edit-index"));
    const key = field.getAttribute("data-edit-field");
    daily3[index][key] = field.value;
  });
  state.user.daily3 = daily3;
  state.user.niche.selected = elements.editNicheInput.value.trim();
  state.user.niche.title = elements.editNicheInput.value.trim();
  state.user.niche.demandScore = Number(elements.editDemandScoreInput.value) || state.user.niche.demandScore;
  await persistUser("Changes saved.");
}

async function generateSeo() {
  setLoading(elements.generateSeoButton, true, "Generating...");
  try {
    state.user.seoIdeas = generateSeoIdeas();
    await persistUser("SEO ideas ready.");
  } finally {
    setLoading(elements.generateSeoButton, false, "");
  }
}

async function saveDailyStats() {
  const entry = {
    date: elements.dailyDateInput.value,
    followers: Number(elements.dailyFollowersInput.value) || 0,
    views: Number(elements.dailyViewsInput.value) || 0,
    reach: Number(elements.dailyReachInput.value) || 0,
    profileVisits: Number(elements.dailyProfileVisitsInput.value) || 0,
    reelsPosted: Number(elements.dailyReelsInput.value) || 0
  };

  if (!entry.date) {
    showToast("Pick a date first.");
    return;
  }

  const filtered = (state.user.tracker.dailyStats || []).filter((item) => item.date !== entry.date);
  filtered.push(entry);
  filtered.sort((a, b) => a.date.localeCompare(b.date));
  state.user.tracker.dailyStats = filtered;
  await persistUser("Daily stats saved.");
}

function openManualNicheFlow() {
  state.ui.manualNicheOpen = true;
  if (!state.ui.manualNicheInput && !state.user?.nicheOptions?.length) {
    state.ui.manualNicheInput = getSelectedNiche();
  }
  goToStep(0, { preserveManualNiche: true });
  elements.manualNicheInput.focus();
}

function closeManualNicheFlow() {
  state.ui.manualNicheOpen = false;
  renderManualNiche();
}

async function saveManualNiche() {
  state.ui.manualNicheInput = elements.manualNicheInput.value.trim();
  state.ui.manualNicheAudience = elements.manualNicheAudienceInput.value.trim();
  state.ui.manualNicheOutcome = elements.manualNicheOutcomeInput.value.trim();

  const assessment = updateManualNicheFeedback();
  if (assessment.tone !== "good") {
    showToast("Tighten your niche a bit before continuing.");
    renderManualNiche();
    return;
  }

  state.user.niche = {
    selected: state.ui.manualNicheInput,
    demandScore: state.user?.niche?.demandScore || 7,
    title: state.ui.manualNicheInput,
    rationale: assessment.suggestion || assessment.message
  };
  state.user.nicheOptions = [];
  state.user.daily3 = [];
  state.user.seoIdeas = [];
  state.user.tracker.ideaStatuses = [];
  state.ui.editIdeaIndex = null;
  state.ui.manualNicheOpen = false;
  await persistUser("Manual niche saved.");
  await logMicroWin("You locked in your niche!", "ðŸŽ¯");
  goToStep(2, { skipGuard: true });
}

async function resetProgress() {
  if (!window.confirm("Reset your progress and start over?")) {
    return;
  }

  state.user.answers = Array(7).fill("");
  state.user.niche = { selected: "", demandScore: 0, title: "", rationale: "" };
  state.user.nicheOptions = [];
  state.user.daily3 = [];
  state.user.seoIdeas = [];
  state.user.tracker = { ideaStatuses: [], dailyStats: [] };
  state.user.progress = 0;
  state.user.microWins = [];
  state.ui.editIdeaIndex = null;
  state.ui.stepNavUnlocked = false;
  saveStepsUnlocked(false);
  state.ui.manualNicheOpen = false;
  state.ui.manualNicheInput = "";
  state.ui.manualNicheAudience = "";
  state.ui.manualNicheOutcome = "";
  setMicroWinsCache([]);
  await persistUser("Progress reset! Starting fresh.");
  goToStep(0);
}

function openRoadmapModal() {
  elements.roadmapModal.hidden = false;
  elements.roadmapGrid.classList.remove("roadmap-highlight");
  void elements.roadmapGrid.offsetWidth;
  elements.roadmapGrid.classList.add("roadmap-highlight");
}

function closeRoadmapModal() {
  elements.roadmapModal.hidden = true;
}

function logout() {
  clearSession();
  state.session = null;
  state.user = null;
  state.ui.stepNavUnlocked = false;
  state.ui.manualNicheOpen = false;
  state.ui.manualNicheInput = "";
  state.ui.manualNicheAudience = "";
  state.ui.manualNicheOutcome = "";
  renderAll();
  setAuthMode("login");
  showToast("Logged out.");
}

async function handleStepAdvance(targetStep) {
  if (targetStep === 2 && !hasSelectedNiche()) {
    showToast("Please choose a niche before continuing.");
    goToStep(1, { skipGuard: true });
    return;
  }
  if (targetStep === 2 && state.currentStep === 1 && hasSelectedNiche()) {
    await logMicroWin("You completed Step 2!", "✅");
  }
  goToStep(targetStep);
}

function bindEvents() {
  elements.themeToggleButton.addEventListener("click", toggleTheme);
  elements.authThemeToggleButton.addEventListener("click", toggleTheme);
  elements.authForm.addEventListener("submit", handleAuthSubmit);
  elements.authSwitchButton.addEventListener("click", () => setAuthMode(state.authMode === "login" ? "signup" : "login"));
  elements.logoutButton.addEventListener("click", logout);
  elements.startWizardButton.addEventListener("click", () => goToStep(0));
  elements.goFirstStepButton.addEventListener("click", () => goToStep(0, { skipGuard: true }));
  elements.openRoadmapButton.addEventListener("click", openRoadmapModal);
  elements.closeRoadmapModalButton.addEventListener("click", closeRoadmapModal);
  elements.startFromNicheButton.addEventListener("click", () => {
    state.ui.manualNicheOpen = false;
    goToStep(1, { skipGuard: true });
  });
  elements.skipToIdeasButton.addEventListener("click", openManualNicheFlow);
  elements.manualNicheBackButton.addEventListener("click", closeManualNicheFlow);
  elements.manualNicheUseButton.addEventListener("click", saveManualNiche);
  elements.manualNicheInput.addEventListener("input", (event) => {
    state.ui.manualNicheInput = event.target.value;
    renderManualNiche();
  });
  elements.manualNicheAudienceInput.addEventListener("input", (event) => {
    state.ui.manualNicheAudience = event.target.value;
    renderManualNiche();
  });
  elements.manualNicheOutcomeInput.addEventListener("input", (event) => {
    state.ui.manualNicheOutcome = event.target.value;
    renderManualNiche();
  });
  elements.autoFillAnswersButton.addEventListener("click", () => {
    state.user.answers = [
      "I can easily explain healthy food routines for people with messy work hours.",
      "I solved meal prep and energy crashes while working rotating shifts.",
      "I do not agree with advice that says people only need more discipline.",
      "People ask me how to eat better when they are tired and busy.",
      "I learned planning, grocery shopping, and energy management by trial and error.",
      "I could talk about realistic nutrition for busy workers again and again.",
      "I understand shift workers because I used to live that exact life."
    ];
    renderQuestions();
    updateGenerateNichesState();
    showToast("Sample answers loaded.");
  });
  elements.generateNichesButton.addEventListener("click", generateNiches);
  elements.generateIdeasButton.addEventListener("click", generateIdeas);
  elements.saveEditChangesButton.addEventListener("click", saveEditChanges);
  elements.generateSeoButton.addEventListener("click", generateSeo);
  elements.saveDailyStatsButton.addEventListener("click", saveDailyStats);
  elements.goIdeasFromNicheButton.addEventListener("click", () => handleStepAdvance(2));
  elements.goEditStepButton.addEventListener("click", () => {
    state.ui.editIdeaIndex = null;
    handleStepAdvance(3);
  });
  elements.goSeoStepButton.addEventListener("click", () => handleStepAdvance(4));
  elements.goTrackerStepButton.addEventListener("click", () => handleStepAdvance(5));
  elements.goRoadmapStepButton.addEventListener("click", () => handleStepAdvance(6));
  elements.startAgainButton.addEventListener("click", resetProgress);
  elements.resetAppButton.addEventListener("click", resetProgress);
  elements.stepButtons.forEach((button) => {
    button.addEventListener("click", () => goToStep(Number(button.getAttribute("data-go-step"))));
  });
  elements.roadmapModal.addEventListener("click", (event) => {
    if (event.target === elements.roadmapModal) {
      closeRoadmapModal();
    }
  });
}

async function init() {
  applyTheme();
  setAuthMode("login");
  renderRoadmap(elements.roadmapGrid);
  renderRoadmap(elements.roadmapModalGrid);
  bindEvents();
  state.user = createEmptyUserShell();
  state.ui.stepNavUnlocked = false;
  renderAll();
  if (state.session?.userId) {
    await hydrateUser();
  }
  elements.storageBadge.textContent = "API connected";
  if (!elements.dailyDateInput.value) {
    elements.dailyDateInput.value = new Date().toISOString().slice(0, 10);
  }
}

init();
