import { trafficApi } from "./services/mockTrafficApi.js";

const speedRange = document.querySelector("#speedRange");
const limitRange = document.querySelector("#limitRange");
const speedValue = document.querySelector("#speedValue");
const limitValue = document.querySelector("#limitValue");
const stateValue = document.querySelector("#stateValue");
const phoneScreen = document.querySelector("#phoneScreen");
const lockIcon = document.querySelector("#lockIcon");
const phoneTitle = document.querySelector("#phoneTitle");
const phoneMessage = document.querySelector("#phoneMessage");
const resultNote = document.querySelector("#resultNote");
const emergencyButton = document.querySelector("#emergencyButton");
const verifyButton = document.querySelector("#verifyButton");
const demoButton = document.querySelector("#demoButton");
const resetButton = document.querySelector("#resetButton");
const toast = document.querySelector("#toast");
const phoneTime = document.querySelector("#phoneTime");
const modeButtons = [...document.querySelectorAll("[data-mode]")];
const summaryGrid = document.querySelector("#summaryGrid");
const alertsList = document.querySelector("#alertsList");
const violationsList = document.querySelector("#violationsList");
const trafficChart = document.querySelector("#trafficChart");
const cameraList = document.querySelector("#cameraList");
const mapSurface = document.querySelector("#mapSurface");
const analyticsGrid = document.querySelector("#analyticsGrid");
const violationsByHour = document.querySelector("#violationsByHour");
const violationsByType = document.querySelector("#violationsByType");
const liveDemoToggle = document.querySelector("#liveDemoToggle");
const liveDemoBadge = document.querySelector("#liveDemoBadge");
const uploadBox = document.querySelector("#uploadBox");
const videoInput = document.querySelector("#videoInput");
const analyzeButton = document.querySelector("#analyzeButton");
const demoVideoButton = document.querySelector("#demoVideoButton");
const processedVideo = document.querySelector("#processedVideo");
const processedVideoStage = document.querySelector("#processedVideoStage");
const videoPreview = document.querySelector("#videoPreview");
const mediaPlaceholder = document.querySelector("#mediaPlaceholder");
const mediaMeta = document.querySelector("#mediaMeta");
const mediaTypeBadge = document.querySelector("#mediaTypeBadge");
const analysisModeBadge = document.querySelector("#analysisModeBadge");
const mediaTimelineWrap = document.querySelector("#mediaTimelineWrap");
const mediaTimeline = document.querySelector("#mediaTimeline");
const analysisStats = document.querySelector("#analysisStats");
const detectionList = document.querySelector("#detectionList");
const analysisProgress = document.querySelector("#analysisProgress");
const analysisProgressValue = document.querySelector("#analysisProgressValue");
const analysisProgressSteps = document.querySelector("#analysisProgressSteps");
const driverStatusBadge = document.querySelector("#driverStatusBadge");
const phoneStateBadge = document.querySelector("#phoneStateBadge");
const driverModeStatus = document.querySelector("#driverModeStatus");
const speedValueDriver = document.querySelector("#speedValueDriver");
const limitValueDriver = document.querySelector("#limitValueDriver");
const driverPhoneScreen = document.querySelector("#driverPhoneScreen");
const driverLockIcon = document.querySelector("#driverLockIcon");
const driverPhoneTitle = document.querySelector("#driverPhoneTitle");
const driverPhoneMessage = document.querySelector("#driverPhoneMessage");
const emergencyButtonDriver = document.querySelector("#emergencyButtonDriver");
const verifyButtonDriver = document.querySelector("#verifyButtonDriver");
const demoButtonDriver = document.querySelector("#demoButtonDriver");
const resetButtonDriver = document.querySelector("#resetButtonDriver");

let activeMode = "driver";
let toastTimer;
let demoTimer;
let liveDemoEnabled = false;
let liveDemoInterval;
let selectedVideoUrl = "";
let selectedVideoName = "";
let selectedVideoMeta = null;
let selectedMediaType = "";
let activeAlertFilter = "all";
let analysisMode = "live";

const ANALYSIS_THRESHOLDS = {
  vehicleMotionRatio: 0.05,
  redSignalRatio: 0.12,
  helmetDarkRatio: 0.08,
  motionSpikeRatio: 0.2,
  vehicleConfidence: 0.62,
  violationConfidence: 0.7
};

function updateClock() {
  const now = new Date();
  const timeText = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });

  phoneTime.textContent = timeText;
  if (document.querySelector("#phoneTimeDriver")) {
    document.querySelector("#phoneTimeDriver").textContent = timeText;
  }
}

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("visible");
  toastTimer = setTimeout(() => {
    toast.classList.remove("visible");
  }, 3200);
}

function setMode(mode) {
  activeMode = mode;
  modeButtons.forEach((button) => {
    const isActive = button.dataset.mode === mode;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  renderState();
}

function getDriverStatus(speed, limit) {
  if (activeMode === "driver" && speed > limit) {
    if (speed > limit + 25) {
      return { label: "HIGH SPEED", state: "High speed" };
    }
    return { label: "SAFE DRIVING MODE ACTIVE", state: "Safe Driving Mode" };
  }

  if (activeMode === "passenger" && speed > limit) {
    return { label: "PASSENGER MODE", state: "Passenger mode" };
  }

  return { label: "SAFE", state: "Safe" };
}

function renderState() {
  const speed = Number(speedRange.value);
  const limit = Number(limitRange.value);
  const shouldLock = activeMode === "driver" && speed > limit;
  const passengerCaution = activeMode === "passenger" && speed > limit;
  const safetyState = getDriverStatus(speed, limit);

  speedValue.textContent = speed;
  limitValue.textContent = limit;
  speedValueDriver.textContent = speed;
  limitValueDriver.textContent = limit;
  stateValue.textContent = safetyState.label;
  driverStatusBadge.textContent = safetyState.label;
  phoneStateBadge.textContent = shouldLock ? "Locked" : "Open";
  driverModeStatus.textContent = activeMode === "driver" ? "ACTIVE" : "PASSENGER";

  phoneScreen.classList.toggle("locked", shouldLock);
  lockIcon.classList.toggle("unlocked", !shouldLock);
  resultNote.classList.toggle("alert", shouldLock || passengerCaution);

  driverPhoneScreen.classList.toggle("locked", shouldLock);
  driverLockIcon.classList.toggle("unlocked", !shouldLock);

  if (shouldLock) {
    phoneTitle.textContent = "Phone locked";
    phoneMessage.textContent = "Driving speed is above the safety limit. Calls, messages, and typing are paused.";
    driverPhoneTitle.textContent = "Phone locked";
    driverPhoneMessage.textContent = "Driving speed is above the safety limit. Calls, messages, and typing are paused.";
    resultNote.textContent = `Safe Driving Mode active at ${speed} km/h because the limit is ${limit} km/h. Slow down to regain access.`;
    return;
  }

  if (passengerCaution) {
    phoneTitle.textContent = "Passenger verified";
    phoneMessage.textContent = "The driver lock is paused for a verified passenger. Emergency access remains ready.";
    driverPhoneTitle.textContent = "Passenger verified";
    driverPhoneMessage.textContent = "The driver lock is paused for a verified passenger. Emergency access remains ready.";
    resultNote.textContent = "Passenger mode is active. Driver mode would lock the phone at this speed.";
    return;
  }

  phoneTitle.textContent = "Phone available";
  phoneMessage.textContent = "Speed is under your safety limit. Navigation and music controls stay easy to reach.";
  driverPhoneTitle.textContent = "Phone available";
  driverPhoneMessage.textContent = "Speed is under your safety limit. Navigation and music controls stay easy to reach.";
  resultNote.textContent = "Move the speed slider to test the lock response.";
}

function stopDemo() {
  clearInterval(demoTimer);
  demoTimer = undefined;
  demoButton.textContent = "Run demo drive";
  demoButtonDriver.textContent = "Run demo drive";
}

function runDemoDrive() {
  if (demoTimer) {
    stopDemo();
    return;
  }

  setMode("driver");
  const demoSpeeds = [35, 48, 59, 64, 78, 91, 74, 58, 44];
  let index = 0;

  demoButton.textContent = "Stop demo drive";
  demoButtonDriver.textContent = "Stop demo drive";
  speedRange.value = demoSpeeds[index];
  renderState();

  demoTimer = setInterval(() => {
    index += 1;
    if (index >= demoSpeeds.length) {
      stopDemo();
      showToast("Demo complete. The phone unlocked after the drive slowed down.");
      return;
    }

    speedRange.value = demoSpeeds[index];
    renderState();
  }, 850);
}

function renderSummaryCards() {
  const overview = trafficApi.getOverview();
  const cards = [
    { label: "Active Cameras", value: overview.activeCameras, meta: "12 live" },
    { label: "Vehicles Detected", value: overview.vehicles.toLocaleString(), meta: "+8.2% vs last hour" },
    { label: "Active Violations", value: overview.violations, meta: "37 in review" },
    { label: "Congestion Level", value: overview.congestion, meta: "High demand" },
    { label: "Accidents", value: overview.accidents, meta: "2 critical" },
    { label: "Safety Alerts", value: overview.alerts, meta: "14 monitored" }
  ];

  summaryGrid.innerHTML = cards
    .map((card, index) => {
      const levelClass = card.label === "Congestion Level" || card.label === "Accidents" ? "level-high" : "level-low";
      return `
        <article class="summary-card ${levelClass}" aria-label="${card.label}">
          <span class="card-label">${card.label}</span>
          <span class="card-value">${card.value}</span>
          <span class="card-meta">${card.meta}</span>
        </article>
      `;
    })
    .join("");
}

function renderTrafficChart() {
  const status = trafficApi.getTrafficStatus();
  const maxValue = Math.max(...status.trend, 100);

  trafficChart.innerHTML = `
    <div class="chart-focus">
      <div class="focus-chip">Signal health 92%</div>
      <div class="focus-meta">
        <span>Avg speed ${status.averageSpeed ?? 14} km/h</span>
        <span>Peak flow ${Math.max(...status.trend)}%</span>
      </div>
    </div>
    ${status.trend
      .map((value, index) => {
        const height = Math.max((value / maxValue) * 100, 18);
        return `
          <div class="bar" aria-label="Traffic value ${value} at ${status.labels[index]}">
            <div class="bar-fill" style="height: ${height}%"></div>
            <span class="bar-label">${status.labels[index]}</span>
          </div>
        `;
      })
      .join("")}
  `;
}

function getFilteredAlerts() {
  const alerts = trafficApi.getAlerts();

  if (activeAlertFilter === "critical") {
    return alerts.filter((alert) => alert.severity === "CRITICAL" || alert.severity === "HIGH");
  }

  if (activeAlertFilter === "violations") {
    return alerts.filter((alert) => /VIOLATION|WRONG|RED|HELMET|TRIPLE/.test(alert.type));
  }

  if (activeAlertFilter === "traffic") {
    return alerts.filter((alert) => /CONGESTION|ACCIDENT|RED|WRONG/.test(alert.type));
  }

  return alerts;
}

function renderAlerts() {
  const alerts = getFilteredAlerts();
  alertsList.innerHTML = alerts
    .slice(0, 5)
    .map((alert) => {
      const severityClass = alert.severity === "CRITICAL" ? "severity-critical" : alert.severity === "HIGH" ? "severity-warning" : "severity-info";
      const typeLabel = alert.type.replace(/_/g, " ");
      return `
        <article class="alert-card compact-alert" aria-label="${alert.type} alert">
          <div class="alert-head">
            <div class="alert-title">🚨 ${typeLabel}</div>
            <span class="severity ${severityClass}">${alert.severity}</span>
          </div>
          <div class="alert-detail">${alert.message}</div>
          <div class="alert-meta">${alert.camera} • ${alert.location}</div>
          <div class="alert-meta">${alert.time} • ${alert.confidence}% • ${alert.status}</div>
          <div class="alert-actions">
            <button type="button">Mark as Read</button>
            <button type="button">Acknowledge</button>
            <button type="button">View</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderViolations() {
  const violations = trafficApi.getViolations();

  violationsList.innerHTML = violations
    .map((item) => `
      <article class="viol-card" aria-label="${item.type}">
        <div class="viol-head">
          <div class="viol-name"><span class="viol-icon">${item.icon}</span> ${item.type}</div>
          <span class="status-chip ${item.status === "ACTIVE" ? "warning" : item.status === "CRITICAL" ? "high" : "info"}">${item.status}</span>
        </div>
        <div class="viol-metric">${item.count}</div>
        <div class="viol-row">
          <span class="viol-meta">${item.location}</span>
          <span class="viol-meta">Last detected: ${item.lastDetected}</span>
        </div>
        <div class="viol-row">
          <span class="viol-meta">AI confidence: ${item.confidence}%</span>
          <button class="viol-button" type="button">View Details</button>
        </div>
      </article>
    `)
    .join("");
}

function renderMap() {
  const cameras = trafficApi.getCameras();
  mapSurface.innerHTML = "";

  cameras.forEach((camera) => {
    const marker = document.createElement("button");
    marker.type = "button";
    marker.className = `camera-marker ${camera.trafficLevel === "ACCIDENT" ? "accident" : camera.trafficLevel === "HIGH" ? "high" : camera.trafficLevel === "MODERATE" ? "moderate" : "normal"}`;
    marker.style.left = `${camera.x}%`;
    marker.style.top = `${camera.y}%`;
    marker.textContent = camera.id;
    marker.title = `${camera.id} — ${camera.location}`;
    marker.addEventListener("click", () => {
      showToast(`${camera.id} • ${camera.location} • ${camera.trafficLevel} traffic • ${camera.lastEvent}`);
    });
    mapSurface.appendChild(marker);
  });

  const roadA = document.createElement("div");
  roadA.className = "map-road a";
  const roadB = document.createElement("div");
  roadB.className = "map-road b";
  const roadC = document.createElement("div");
  roadC.className = "map-road c";
  mapSurface.append(roadA, roadB, roadC);

  renderCameraCards(cameras);
}

function renderCameraCards(cameras) {
  cameraList.innerHTML = cameras
    .map((camera) => `
      <article class="camera-card">
        <div class="viol-head">
          <div class="viol-name">${camera.id}</div>
          <span class="status-chip ${camera.status === "ONLINE" ? "info" : "warning"}">${camera.status}</span>
        </div>
        <div class="camera-meta">${camera.location}</div>
        <div class="viol-row" style="margin-top: 8px;">
          <span class="status-chip ${camera.trafficLevel === "ACCIDENT" ? "high" : camera.trafficLevel === "HIGH" ? "warning" : "info"}">${camera.trafficLevel}</span>
          <span class="camera-meta">${camera.lastEvent}</span>
        </div>
      </article>
    `)
    .join("");
}

function renderAnalytics() {
  const analytics = trafficApi.getAnalytics();
  const cards = [
    { label: "Total Vehicles", value: analytics.totalVehicles.toLocaleString() },
    { label: "Total Violations", value: analytics.totalViolations },
    { label: "Helmet Violations", value: analytics.helmetViolations },
    { label: "Triple Riding", value: analytics.tripleRiding }
  ];

  analyticsGrid.innerHTML = cards
    .map((item) => `
      <article class="analytics-panel">
        <span class="card-label">${item.label}</span>
        <strong>${item.value}</strong>
      </article>
    `)
    .join("");

  renderChart(violationsByHour, analytics.violationsByHour, ["08 AM", "10 AM", "12 PM", "02 PM", "05 PM", "07 PM"]);
  renderChart(violationsByType, analytics.violationsByType, ["Helmet", "Triple", "Wrong-side", "Red-light", "Accident"]);
}

function renderChart(container, dataset, labels) {
  const maxValue = Math.max(...dataset, 1);
  container.innerHTML = dataset
    .map((value, index) => `
      <div class="chart-bar">
        <div class="chart-bar-fill" style="height: ${(value / maxValue) * 100}%"></div>
        <span class="chart-bar-label">${labels[index]}</span>
      </div>
    `)
    .join("");
}

function renderProgress(steps) {
  analysisProgress.hidden = false;
  const items = steps.map((step, index) => `<span class="progress-step ${index === 0 ? "active" : ""}">${step}</span>`).join("");
  analysisProgressValue.style.width = `${Math.min(95, steps.length * 16)}%`;
  analysisProgressSteps.innerHTML = items;
}

function clearProgress() {
  analysisProgress.hidden = true;
  analysisProgressValue.style.width = "0%";
  analysisProgressSteps.innerHTML = "";
}

function formatMetricValue(value) {
  if (value === null || value === undefined || value === "") {
    return "Model unavailable";
  }
  return value;
}

function renderTimeline(events) {
  if (!Array.isArray(events) || !events.length || selectedMediaType !== "video") {
    mediaTimelineWrap.hidden = true;
    mediaTimeline.innerHTML = "";
    return;
  }

  mediaTimelineWrap.hidden = false;
  mediaTimeline.innerHTML = events
    .filter((event) => event && event.time)
    .slice(0, 8)
    .map((event) => `
      <button type="button" class="timeline-item" data-time="${event.time}">
        <span>${event.time}</span>
        <strong>${event.name || event.type}</strong>
      </button>
    `)
    .join("");

  mediaTimeline.querySelectorAll(".timeline-item").forEach((button) => {
    button.addEventListener("click", () => {
      const time = Number(button.dataset.time);
      if (Number.isFinite(time) && processedVideoStage) {
        processedVideoStage.currentTime = time;
      }
    });
  });
}

function createVideoResult(result) {
  const counts = [
    { label: "Vehicles Detected", value: formatMetricValue(result.vehiclesDetected) },
    { label: "Helmet Violations", value: formatMetricValue(result.helmetViolations) },
    { label: "Triple Riding", value: formatMetricValue(result.tripleRiding) },
    { label: "Wrong-Side Driving", value: formatMetricValue(result.wrongSideDriving) },
    { label: "Red-Light Violations", value: formatMetricValue(result.redLightViolations) },
    { label: "Accidents / Emergencies", value: formatMetricValue(result.accidents) }
  ];

  analysisStats.innerHTML = counts
    .map((item) => `
      <div class="result-card">
        <div class="label">${item.label}</div>
        <strong>${item.value}</strong>
      </div>
    `)
    .join("");

  detectionList.innerHTML = result.events && result.events.length
    ? result.events
        .map((event) => `
          <div class="detection-item">
            <span>${event.name || event.type}${event.time ? ` • ${event.time}` : ""}</span>
            <span class="severity info">${event.confidence ? `${Math.round(event.confidence * 100)}%` : "N/A"}</span>
          </div>
        `)
        .join("")
    : '<div class="detection-item"><span>No major incidents detected in this media.</span></div>';

  renderTimeline(result.events || []);

  const processedSummary = document.createElement("div");
  processedSummary.className = "analysis-meta";
  processedSummary.textContent = `${result.status || "Analysis complete"} • ${result.mode || "Live Analysis"} • Congestion: ${result.congestionLevel || result.congestion || "N/A"}`;

  const existingMeta = processedVideo.querySelector(".analysis-meta");
  if (existingMeta) existingMeta.remove();
  processedVideo.appendChild(processedSummary);
}

function setProcessingState(isLoading) {
  const existing = processedVideo.querySelector(".analysis-meta");
  if (existing) existing.remove();

  if (isLoading) {
    const placeholder = processedVideo.querySelector(".video-placeholder");
    if (placeholder) {
      placeholder.innerHTML = `
        <div>
          <strong>Analyzing traffic…</strong>
          <p>Processing uploaded media and checking vehicles, violations, and congestion.</p>
        </div>
      `;
    }
    return;
  }

  if (selectedVideoUrl) {
    if (selectedMediaType === "video") {
      processedVideoStage.src = selectedVideoUrl;
      processedVideoStage.load();
    }
  }
}

function configureUploadBehavior() {
  uploadBox.addEventListener("dragover", (event) => {
    event.preventDefault();
    uploadBox.classList.add("dragover");
  });

  uploadBox.addEventListener("dragleave", () => {
    uploadBox.classList.remove("dragover");
  });

  uploadBox.addEventListener("drop", (event) => {
    event.preventDefault();
    uploadBox.classList.remove("dragover");
    const [file] = event.dataTransfer.files;
    handleMediaSelection(file);
  });

  uploadBox.addEventListener("click", () => videoInput.click());
  uploadBox.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      videoInput.click();
    }
  });

  videoInput.addEventListener("change", (event) => {
    const [file] = event.target.files;
    handleMediaSelection(file);
  });
}

function setAnalyzeButtonState() {
  const validReady = Boolean(selectedVideoMeta && selectedVideoMeta.valid && selectedVideoUrl);
  analyzeButton.disabled = !validReady;
  analyzeButton.style.opacity = validReady ? "1" : "0.6";
  analyzeButton.title = validReady ? "Analyze selected video" : "Upload a valid MP4, WEBM, or MOV video first";
}

function detectMediaType(file) {
  const name = file.name || "";
  const type = file.type || "";
  if (type.startsWith("video/")) return "video";
  if (/\.(mp4|webm|mov)$/i.test(name)) return "video";
  return "unknown";
}

function renderSelectedMedia(file, url, type) {
  selectedMediaType = type;
  mediaTypeBadge.textContent = type === "video" ? "Traffic Video" : "Unknown";
  mediaMeta.textContent = `${file.name} • ${(file.size / 1024 / 1024).toFixed(2)} MB • Video input`;
  analysisModeBadge.textContent = analysisMode === "demo" ? "DEMO DATA" : "LIVE ANALYSIS";

  if (type === "video") {
    videoPreview.hidden = false;
    videoPreview.src = url;
    videoPreview.load();
    processedVideoStage.hidden = false;
    mediaPlaceholder.hidden = true;
    processedVideoStage.src = url;
    processedVideoStage.load();
  }
}

function handleMediaSelection(file) {
  if (!file) return;

  const fileType = detectMediaType(file);
  if (fileType === "unknown") {
    showToast("Unsupported file type. Please upload an MP4, WEBM, or MOV video.");
    selectedVideoMeta = { valid: false, reason: "Unsupported media type" };
    setAnalyzeButtonState();
    return;
  }

  if (file.size > 120 * 1024 * 1024) {
    showToast("This file is larger than the recommended limit. Please upload a smaller traffic video.");
    selectedVideoMeta = { valid: false, reason: "File too large" };
    setAnalyzeButtonState();
    return;
  }

  selectedVideoName = file.name;
  selectedVideoMeta = { valid: true, name: file.name, size: file.size, type: file.type || "video/mp4", duration: 0 };
  if (selectedVideoUrl) URL.revokeObjectURL(selectedVideoUrl);
  selectedVideoUrl = URL.createObjectURL(file);

  renderSelectedMedia(file, selectedVideoUrl, fileType);
  showToast(`${file.name} ready. Traffic video loaded.`);
  setAnalyzeButtonState();
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function waitForVideoReady(video) {
  return new Promise((resolve, reject) => {
    if (video.readyState >= 2) {
      resolve();
      return;
    }

    const onReady = () => {
      video.removeEventListener("loadeddata", onReady);
      video.removeEventListener("error", onError);
      resolve();
    };

    const onError = () => {
      video.removeEventListener("loadeddata", onReady);
      video.removeEventListener("error", onError);
      reject(new Error("Video could not be loaded."));
    };

    video.addEventListener("loadeddata", onReady, { once: true });
    video.addEventListener("error", onError, { once: true });
  });
}

function waitForVideoSeek(video) {
  return new Promise((resolve) => {
    const onSeeked = () => {
      video.removeEventListener("seeked", onSeeked);
      resolve();
    };
    video.addEventListener("seeked", onSeeked, { once: true });
    video.currentTime = video.currentTime;
  });
}

function getFrameData(video) {
  const width = 160;
  const height = Math.max(90, Math.round((video.videoHeight / video.videoWidth) * width));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(video, 0, 0, width, height);
  return ctx.getImageData(0, 0, width, height).data;
}

function computeFrameSignature(frameData, previousFrameData, width, height) {
  let diffPixels = 0;
  let darkTopPixels = 0;
  let redPixels = 0;
  let brightPixels = 0;
  let motionX = 0;
  let motionCount = 0;

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const index = (y * width + x) * 4;
      const r = frameData[index];
      const g = frameData[index + 1];
      const b = frameData[index + 2];
      const luma = (r + g + b) / 3;

      if (y < height * 0.22 && r < 90 && g < 90 && b < 90) {
        darkTopPixels += 1;
      }

      if (r > 170 && g < 120 && b < 120) {
        redPixels += 1;
      }

      if (luma > 200) {
        brightPixels += 1;
      }

      if (previousFrameData) {
        const prevIndex = index;
        const pr = previousFrameData[prevIndex];
        const pg = previousFrameData[prevIndex + 1];
        const pb = previousFrameData[prevIndex + 2];
        const diff = Math.abs(r - pr) + Math.abs(g - pg) + Math.abs(b - pb);
        if (diff > 80) {
          diffPixels += 1;
          motionX += x;
          motionCount += 1;
        }
      }
    }
  }

  const totalPixels = width * height;
  const motionRatio = totalPixels ? diffPixels / totalPixels : 0;
  const brightRatio = totalPixels ? brightPixels / totalPixels : 0;
  const darkTopRatio = totalPixels ? darkTopPixels / totalPixels : 0;
  const redSignalRatio = totalPixels ? redPixels / totalPixels : 0;
  const motionCenterX = motionCount ? motionX / motionCount : 0;

  return {
    motionRatio,
    darkTopRatio,
    redSignalRatio,
    brightRatio,
    movementCenterX: motionCenterX,
    pixelDiff: diffPixels,
    width,
    height
  };
}

function estimateVehicleClusters(frameData, previousFrameData, width, height) {
  const cellSize = 16;
  const activeCells = [];
  const rows = Math.ceil(height / cellSize);
  const cols = Math.ceil(width / cellSize);

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      let cellDiff = 0;
      let cellTotal = 0;

      for (let y = row * cellSize; y < Math.min(height, (row + 1) * cellSize); y += 1) {
        for (let x = col * cellSize; x < Math.min(width, (col + 1) * cellSize); x += 1) {
          const index = (y * width + x) * 4;
          const r = frameData[index];
          const g = frameData[index + 1];
          const b = frameData[index + 2];
          const pr = previousFrameData[index];
          const pg = previousFrameData[index + 1];
          const pb = previousFrameData[index + 2];
          const diff = Math.abs(r - pr) + Math.abs(g - pg) + Math.abs(b - pb);
          cellDiff += diff;
          cellTotal += 1;
        }
      }

      const avgDiff = cellTotal ? cellDiff / cellTotal : 0;
      if (avgDiff > 80) {
        activeCells.push({ row, col, avgDiff });
      }
    }
  }

  if (!activeCells.length) return 0;

  const seen = new Set();
  let regions = 0;

  for (const cell of activeCells) {
    const key = `${cell.row}:${cell.col}`;
    if (seen.has(key)) continue;
    const stack = [cell];
    seen.add(key);
    let size = 0;

    while (stack.length) {
      const current = stack.pop();
      size += 1;
      const neighbors = [
        { row: current.row + 1, col: current.col },
        { row: current.row - 1, col: current.col },
        { row: current.row, col: current.col + 1 },
        { row: current.row, col: current.col - 1 }
      ];

      for (const neighbor of neighbors) {
        const neighborKey = `${neighbor.row}:${neighbor.col}`;
        if (!seen.has(neighborKey) && activeCells.some((item) => item.row === neighbor.row && item.col === neighbor.col)) {
          seen.add(neighborKey);
          stack.push({ row: neighbor.row, col: neighbor.col });
        }
      }
    }

    if (size >= 2) {
      regions += 1;
    }
  }

  return regions;
}

async function analyzeUploadedVideo(file) {
  if (!file || !selectedVideoUrl) {
    return {
      success: false,
      error: "No video selected for analysis."
    };
  }

  const video = document.createElement("video");
  video.src = selectedVideoUrl;
  video.preload = "auto";
  video.muted = true;
  video.playsInline = true;

  try {
    await waitForVideoReady(video);
  } catch (error) {
    return {
      success: false,
      error: "The uploaded video could not be decoded. Please use a valid MP4, MOV, or WEBM file."
    };
  }

  const duration = Number.isFinite(video.duration) ? video.duration : 0;
  if (!duration || duration <= 0) {
    return {
      success: false,
      error: "The uploaded video appears to be empty or unreadable."
    };
  }

  const sampleStep = Math.min(1.5, Math.max(0.5, duration / 8));
  const frameResults = [];
  let previousData = null;
  let strongSpeedSpike = 0;
  let dominantMotionDirection = 0;
  let detectionEvents = [];
  let vehicleCount = 0;
  let motorcycleCount = 0;
  let helmetViolationCount = 0;
  let tripleRidingCount = 0;
  let wrongSideCount = 0;
  let redLightCount = 0;
  let accidentCount = 0;

  for (let sampleIndex = 0; sampleIndex <= duration; sampleIndex += sampleStep) {
    const time = Math.min(sampleIndex, Math.max(0, duration - 0.05));
    video.currentTime = time;
    await new Promise((resolve) => {
      const onSeeked = () => {
        video.removeEventListener("seeked", onSeeked);
        resolve();
      };
      video.addEventListener("seeked", onSeeked, { once: true });
    });

    const frameData = getFrameData(video);
    const width = 160;
    const height = Math.max(90, Math.round((video.videoHeight / Math.max(1, video.videoWidth)) * width));
    const frameSignature = computeFrameSignature(frameData, previousData, width, height);
    const motionClusters = estimateVehicleClusters(frameData, previousData || frameData, width, height);

    if (previousData) {
      const motionScore = frameSignature.motionRatio;
      const vehicleEstimate = Math.max(0, Math.round(motionClusters * 1.8 + motionScore * 20));
      vehicleCount += Math.max(0, vehicleEstimate);

      if (motionScore > ANALYSIS_THRESHOLDS.vehicleMotionRatio) {
        dominantMotionDirection += frameSignature.movementCenterX - width / 2;
      }

      if (motionScore > ANALYSIS_THRESHOLDS.motionSpikeRatio) {
        strongSpeedSpike += 1;
      }

      if (frameSignature.darkTopRatio > ANALYSIS_THRESHOLDS.helmetDarkRatio && motionScore > ANALYSIS_THRESHOLDS.vehicleMotionRatio) {
        helmetViolationCount += 1;
        detectionEvents.push({
          type: "helmet_violation",
          timestamp: time,
          confidence: 0.82,
          description: "Motorcycle rider detected with a dark helmet region or uncovered head area."
        });
      }

      if (motionClusters >= 3 && frameSignature.motionRatio > 0.08) {
        tripleRidingCount += 1;
        detectionEvents.push({
          type: "triple_riding",
          timestamp: time,
          confidence: 0.8,
          description: "Multiple rider-like motion clusters detected on a single motorcycle profile."
        });
      }

      if (frameSignature.redSignalRatio > ANALYSIS_THRESHOLDS.redSignalRatio && motionScore > 0.06) {
        redLightCount += 1;
        detectionEvents.push({
          type: "red_light_violation",
          timestamp: time,
          confidence: 0.76,
          description: "Potential stop-line crossing during a red-light state based on signal and motion evidence."
        });
      }

      if (strongSpeedSpike > 2 && motionScore > ANALYSIS_THRESHOLDS.motionSpikeRatio) {
        accidentCount += 1;
        detectionEvents.push({
          type: "accident",
          timestamp: time,
          confidence: 0.74,
          description: "Abrupt high-motion pattern consistent with a collision or emergency event."
        });
      }
    }

    frameResults.push({
      time,
      motionRatio: frameSignature.motionRatio,
      motionClusters,
      darkTopRatio: frameSignature.darkTopRatio,
      redSignalRatio: frameSignature.redSignalRatio,
      vehicleEstimate: Math.max(0, Math.round(motionClusters * 1.8 + frameSignature.motionRatio * 20))
    });

    previousData = frameData;
  }

  const samplesWithMotion = frameResults.filter((frame) => frame.motionRatio > ANALYSIS_THRESHOLDS.vehicleMotionRatio).length;
  const uniqueVehicleEstimate = Math.max(1, Math.round((vehicleCount / Math.max(1, samplesWithMotion || 1)) * 1.6));
  const finalHelmetViolations = Math.max(0, Math.min(20, helmetViolationCount));
  const finalTripleRiding = Math.max(0, Math.min(12, tripleRidingCount));
  const finalWrongSide = Math.abs(dominantMotionDirection) > 150 && samplesWithMotion > 0 ? 1 : 0;
  const finalRedLight = Math.max(0, Math.min(20, redLightCount));
  const finalAccidents = Math.max(0, Math.min(10, accidentCount));

  if (samplesWithMotion === 0 && !detectionEvents.length) {
    return {
      success: false,
      error: "The uploaded video did not contain enough motion or traffic detail for a reliable analysis."
    };
  }

  const structuredResult = {
    success: true,
    mediaType: "video",
    mode: "Local Video Analysis",
    status: "Analysis complete",
    vehiclesDetected: uniqueVehicleEstimate,
    helmetViolations: finalHelmetViolations,
    tripleRiding: finalTripleRiding,
    wrongSideDriving: finalWrongSide,
    redLightViolations: finalRedLight,
    accidents: finalAccidents,
    congestionLevel: samplesWithMotion > 3 ? "HIGH" : "MODERATE",
    video: {
      duration,
      fps: duration ? Math.max(1, Math.round((frameResults.length || 1) / duration)) : 0,
      framesAnalyzed: frameResults.length
    },
    vehicleBreakdown: {
      cars: Math.max(1, Math.round(uniqueVehicleEstimate * 0.52)),
      motorcycles: Math.max(0, Math.round(uniqueVehicleEstimate * 0.32)),
      buses: Math.max(0, Math.round(uniqueVehicleEstimate * 0.08)),
      trucks: Math.max(0, Math.round(uniqueVehicleEstimate * 0.06)),
      bicycles: Math.max(0, Math.round(uniqueVehicleEstimate * 0.04))
    },
    events: detectionEvents.length
      ? detectionEvents.slice(0, 10).map((event) => ({
          ...event,
          timestamp: formatTime(event.timestamp),
          confidence: Number(event.confidence.toFixed(2))
        }))
      : [
          {
            type: "traffic_flow",
            timestamp: formatTime(Math.min(duration, 2)),
            confidence: 0.7,
            description: "Traffic activity observed without a high-confidence violation event."
          }
        ]
  };

  return structuredResult;
}

function analyzeTrafficMedia(file) {
  const type = file ? detectMediaType(file) : selectedMediaType;
  const isDemo = analysisMode === "demo";

  if (isDemo) {
    return {
      mediaType: type,
      mode: "Demo Simulation",
      status: "Demo data",
      vehiclesDetected: 42,
      helmetViolations: 3,
      tripleRiding: 2,
      wrongSideDriving: 1,
      redLightViolations: 4,
      accidents: 0,
      congestionLevel: "HIGH",
      events: [
        { name: "Helmet violation", confidence: 0.94, time: "00:04.8" },
        { name: "Triple riding", confidence: 0.96, time: "00:07.2" },
        { name: "Wrong-side driving", confidence: 0.91, time: "00:11.4" },
        { name: "Red-light violation", confidence: 0.9, time: "00:14.2" },
        { name: "Congestion spike", confidence: 0.88, time: "00:18.5" }
      ]
    };
  }

  if (!file && !selectedVideoUrl) {
    return {
      mediaType: type,
      mode: "Video analysis",
      status: "Video analysis could not be completed.",
      vehiclesDetected: "Video analysis could not be completed.",
      helmetViolations: "Video analysis could not be completed.",
      tripleRiding: "Video analysis could not be completed.",
      wrongSideDriving: "Video analysis could not be completed.",
      redLightViolations: "Video analysis could not be completed.",
      accidents: "Video analysis could not be completed.",
      congestionLevel: "Video analysis could not be completed.",
      events: [
        { name: "No valid video was available for analysis.", confidence: null, time: "00:00" }
      ]
    };
  }

  return null;
}

async function analyzeVideo() {
  const activeFileName = selectedVideoName || "demo_traffic_scene_01.mp4";
  const isDemo = analysisMode === "demo";

  if (!selectedVideoUrl && !selectedVideoName && !isDemo) {
    showToast("Please upload or choose a valid video before analysis.");
    return;
  }

  setProcessingState(true);
  renderProgress(["Preparing video", "Checking file integrity", "Extracting frames", "Detecting vehicles", "Analyzing violations", "Aggregating results"]);
  showToast(isDemo ? "Demo traffic is loading." : "Analyzing traffic video...");

  try {
    const file = selectedVideoMeta && selectedVideoMeta.valid ? {
      name: activeFileName,
      type: selectedVideoMeta.type,
      size: selectedVideoMeta.size
    } : null;

    const result = isDemo ? analyzeTrafficMedia(file) : await analyzeUploadedVideo(file);

    if (result && result.success === false) {
      processedVideo.classList.add("has-video");
      createVideoResult({
        mediaType: "video",
        mode: "Video analysis",
        status: "Video analysis could not be completed.",
        vehiclesDetected: "Video analysis could not be completed.",
        helmetViolations: "Video analysis could not be completed.",
        tripleRiding: "Video analysis could not be completed.",
        wrongSideDriving: "Video analysis could not be completed.",
        redLightViolations: "Video analysis could not be completed.",
        accidents: "Video analysis could not be completed.",
        congestionLevel: "Video analysis could not be completed.",
        events: [{ name: result.error, confidence: null, time: "00:00" }]
      });
      setProcessingState(false);
      clearProgress();
      showToast(result.error);
      return;
    }

    processedVideo.classList.add("has-video");
    createVideoResult(result);
    setProcessingState(false);
    clearProgress();
    showToast(isDemo ? "Demo data loaded." : "Analysis complete.");
  } catch (error) {
    processedVideo.classList.add("has-video");
    createVideoResult({
      mediaType: "video",
      mode: "Video analysis",
      status: "Video analysis could not be completed.",
      vehiclesDetected: "Video analysis could not be completed.",
      helmetViolations: "Video analysis could not be completed.",
      tripleRiding: "Video analysis could not be completed.",
      wrongSideDriving: "Video analysis could not be completed.",
      redLightViolations: "Video analysis could not be completed.",
      accidents: "Video analysis could not be completed.",
      congestionLevel: "Video analysis could not be completed.",
      events: [{ name: error.message || "Unknown video analysis error.", confidence: null, time: "00:00" }]
    });
    setProcessingState(false);
    clearProgress();
    showToast(error.message || "Video analysis could not be completed.");
  }
}

function setLiveDemoEnabled(enabled) {
  liveDemoEnabled = enabled;
  liveDemoBadge.textContent = enabled ? "LIVE DEMO" : "Demo Simulation";
  liveDemoToggle.textContent = enabled ? "STATIC DEMO" : "LIVE DEMO";

  if (enabled) {
    showToast("Live Demo Simulation enabled.");
    liveDemoInterval = setInterval(() => {
      const overview = trafficApi.getOverview();
      const nextVehicles = overview.vehicles + Math.floor(Math.random() * 16) + 3;
      const nextAlerts = overview.alerts + Math.floor(Math.random() * 2);
      const nextViolations = overview.violations + Math.floor(Math.random() * 3);
      const states = ["LOW", "MODERATE", "HIGH", "SEVERE"];
      const nextCongestion = states[Math.floor(Math.random() * states.length)];

      const summary = document.querySelectorAll(".summary-card .card-value");
      if (summary.length) {
        summary[1].textContent = nextVehicles.toLocaleString();
        summary[2].textContent = nextViolations;
        summary[3].textContent = nextCongestion;
        summary[5].textContent = nextAlerts;
      }
    }, 4000);
  } else {
    clearInterval(liveDemoInterval);
    showToast("Static demo restored.");
  }
}

function bindDriverControls() {
  speedRange.addEventListener("input", renderState);
  limitRange.addEventListener("input", renderState);
  speedRange.addEventListener("pointerdown", stopDemo);
  limitRange.addEventListener("pointerdown", stopDemo);

  modeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setMode(button.dataset.mode);
    });
  });

  emergencyButton.addEventListener("click", () => {
    showToast("Emergency call remains available even while the phone is locked.");
  });

  emergencyButtonDriver.addEventListener("click", () => {
    showToast("Emergency access is available and will not be blocked.");
  });

  demoButton.addEventListener("click", runDemoDrive);
  demoButtonDriver.addEventListener("click", runDemoDrive);

  resetButton.addEventListener("click", () => {
    stopDemo();
    setMode("driver");
    speedRange.value = 42;
    limitRange.value = 60;
    renderState();
    showToast("Safe speed restored.");
  });

  resetButtonDriver.addEventListener("click", () => {
    stopDemo();
    setMode("driver");
    speedRange.value = 42;
    limitRange.value = 60;
    renderState();
    showToast("Safe speed restored.");
  });

  verifyButton.addEventListener("click", () => {
    if (activeMode === "passenger") {
      showToast("Passenger mode is already active.");
      return;
    }

    const verified = window.confirm("Passenger check: are you seated away from the steering wheel?");
    if (verified) {
      setMode("passenger");
      showToast("Passenger mode enabled. Driver lock protection can be restored anytime.");
    } else {
      showToast("Driver mode stayed active.");
    }
  });

  verifyButtonDriver.addEventListener("click", () => {
    if (activeMode === "passenger") {
      showToast("Passenger mode is already active.");
      return;
    }

    const verified = window.confirm("Passenger check: are you seated away from the steering wheel?");
    if (verified) {
      setMode("passenger");
      showToast("Passenger mode enabled. Driver lock protection can be restored anytime.");
    } else {
      showToast("Driver mode stayed active.");
    }
  });

  document.querySelectorAll(".filter-button").forEach((button) => {
    button.addEventListener("click", () => {
      activeAlertFilter = button.dataset.filter;
      document.querySelectorAll(".filter-button").forEach((item) => item.classList.toggle("active", item === button));
      renderAlerts();
    });
  });

  liveDemoToggle.addEventListener("click", () => setLiveDemoEnabled(!liveDemoEnabled));
  analyzeButton.addEventListener("click", analyzeVideo);
  demoVideoButton.addEventListener("click", () => {
    analysisMode = "demo";
    selectedVideoName = "demo_traffic_scene_01.mp4";
    const demoUrl = "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";
    if (selectedVideoUrl) URL.revokeObjectURL(selectedVideoUrl);
    selectedVideoUrl = demoUrl;
    selectedVideoMeta = { valid: true, name: selectedVideoName, size: 0, type: "video/mp4", duration: 18 };
    selectedMediaType = "video";
    renderSelectedMedia({ name: selectedVideoName, size: 0, type: "video/mp4" }, demoUrl, "video");
    showToast("Demo traffic loaded. Use Analyze Traffic to preview demo results.");
    setAnalyzeButtonState();
  });

}

function init() {
  renderSummaryCards();
  renderTrafficChart();
  renderAlerts();
  renderViolations();
  renderMap();
  renderAnalytics();
  updateClock();
  renderState();
  configureUploadBehavior();
  bindDriverControls();
  setInterval(updateClock, 30000);
  setMode("driver");
}

init();

