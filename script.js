const whole = document.getElementsByClassName("whole")[0],
      decimal = document.getElementsByClassName("decimal")[0],
      first = document.getElementsByClassName("first")[0]

let currentTime = 0,
    startTime = 0,
    totalTime = 0,
    start = false,
    interval = null

function timerMode(mode) {
    if (mode == 1) {
        start = !start
        if (start) {
            first.textContent = "Stop"
            startTime = Date.now() - totalTime * 1000
            interval = setInterval(update, 10)
        } else {
            first.textContent = "Start"
            totalTime = (Date.now() - startTime) / 1000
            clearInterval(interval)
        }
    }
    if (mode == 0) {
        clearInterval(interval)
        first.textContent = "Start"
        start = false
        startTime = 0
        currentTime = 0
        totalTime = 0
        whole.textContent = formatWhole()
        decimal.textContent = `.${((totalTime % 1) * 100).toFixed(0).padStart(2, 0)}`
    }
}

function formatWhole(time = totalTime) {
    let second = String(Math.floor(time % 60)),
        minute = String(Math.floor((time / 60) % 60)),
        hour = String(Math.floor((time / 3600) % 24))

    return `${hour.padStart(2, 0)}:${minute.padStart(2, 0)}:${second.padStart(2, 0)}`
}

function update() {
    totalTime = ((Date.now() - startTime) / 1000)
    whole.textContent = formatWhole()
    decimal.textContent = `.${((totalTime % 1) * 100).toFixed(0).padStart(2, 0)}`
}