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

let activeMode = "driver";
let toastTimer;
let demoTimer;

function updateClock() {
  const now = new Date();
  phoneTime.textContent = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });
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

function renderState() {
  const speed = Number(speedRange.value);
  const limit = Number(limitRange.value);
  const shouldLock = activeMode === "driver" && speed > limit;
  const passengerCaution = activeMode === "passenger" && speed > limit;

  speedValue.textContent = speed;
  limitValue.textContent = limit;
  stateValue.textContent = shouldLock ? "Locked" : "Open";
  phoneScreen.classList.toggle("locked", shouldLock);
  lockIcon.classList.toggle("unlocked", !shouldLock);
  resultNote.classList.toggle("alert", shouldLock);

  if (shouldLock) {
    phoneTitle.textContent = "Phone locked";
    phoneMessage.textContent = "Driving speed is above the safety limit. Calls, messages, and typing are paused.";
    resultNote.textContent = `Locked at ${speed} km/h because the limit is ${limit} km/h. Slow down to unlock.`;
    return;
  }

  if (passengerCaution) {
    phoneTitle.textContent = "Passenger verified";
    phoneMessage.textContent = "The driver lock is paused for a verified passenger. Emergency access remains ready.";
    resultNote.textContent = "Passenger mode is active. Driver mode would lock the phone at this speed.";
    return;
  }

  phoneTitle.textContent = "Phone available";
  phoneMessage.textContent = "Speed is under your safety limit. Navigation and music controls stay easy to reach.";
  resultNote.textContent = "Move the speed slider to test the lock response.";
}

function stopDemo() {
  clearInterval(demoTimer);
  demoTimer = undefined;
  demoButton.textContent = "Run demo drive";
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

demoButton.addEventListener("click", runDemoDrive);

resetButton.addEventListener("click", () => {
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

updateClock();
setInterval(updateClock, 30000);
setMode("driver");
