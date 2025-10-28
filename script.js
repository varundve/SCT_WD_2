// Stopwatch state
let startTime = 0
let elapsedTime = 0
let timerInterval = null
let isRunning = false
let lapCounter = 0

// DOM elements
const timeDisplay = document.getElementById("timeDisplay")
const startPauseBtn = document.getElementById("startPauseBtn")
const lapBtn = document.getElementById("lapBtn")
const resetBtn = document.getElementById("resetBtn")
const lapsList = document.getElementById("lapsList")

// Format time to display (HH:MM:SS.MS)
function formatTime(milliseconds) {
  const totalSeconds = Math.floor(milliseconds / 1000)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  const ms = Math.floor((milliseconds % 1000) / 10)

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${String(ms).padStart(2, "0")}`
}

// Update the time display
function updateDisplay() {
  const currentTime = Date.now()
  elapsedTime = currentTime - startTime
  timeDisplay.textContent = formatTime(elapsedTime)
}

// Start or pause the stopwatch
function startPause() {
  if (!isRunning) {
    // Start the stopwatch
    startTime = Date.now() - elapsedTime
    timerInterval = setInterval(updateDisplay, 10)
    isRunning = true
    startPauseBtn.textContent = "Pause"
    startPauseBtn.style.background = "#f6ad55"
    lapBtn.disabled = false
  } else {
    // Pause the stopwatch
    clearInterval(timerInterval)
    isRunning = false
    startPauseBtn.textContent = "Resume"
    startPauseBtn.style.background = "#667eea"
  }
}

// Record a lap time
function recordLap() {
  if (!isRunning) return

  lapCounter++

  // Remove "no laps" message if it exists
  const noLapsMsg = lapsList.querySelector(".no-laps")
  if (noLapsMsg) {
    noLapsMsg.remove()
  }

  // Create lap item
  const lapItem = document.createElement("div")
  lapItem.className = "lap-item"

  const lapNumber = document.createElement("span")
  lapNumber.className = "lap-number"
  lapNumber.textContent = `Lap ${lapCounter}`

  const lapTime = document.createElement("span")
  lapTime.className = "lap-time"
  lapTime.textContent = formatTime(elapsedTime)

  lapItem.appendChild(lapNumber)
  lapItem.appendChild(lapTime)

  // Insert at the top of the list
  lapsList.insertBefore(lapItem, lapsList.firstChild)
}

// Reset the stopwatch
function reset() {
  clearInterval(timerInterval)
  isRunning = false
  startTime = 0
  elapsedTime = 0
  lapCounter = 0

  timeDisplay.textContent = "00:00:00.00"
  startPauseBtn.textContent = "Start"
  startPauseBtn.style.background = "#667eea"
  lapBtn.disabled = true

  // Clear laps and show "no laps" message
  lapsList.innerHTML = '<p class="no-laps">No laps recorded yet</p>'
}

// Event listeners
startPauseBtn.addEventListener("click", startPause)
lapBtn.addEventListener("click", recordLap)
resetBtn.addEventListener("click", reset)

// Keyboard shortcuts
document.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault()
    startPause()
  } else if (e.code === "KeyL" && isRunning) {
    e.preventDefault()
    recordLap()
  } else if (e.code === "KeyR") {
    e.preventDefault()
    reset()
  }
})
