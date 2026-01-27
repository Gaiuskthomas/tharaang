
// Countdown Timer Logic
const targetDate = new Date();
targetDate.setDate(targetDate.getDate() + 14); // Set event 14 days from now for demo

function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const timerContainer = document.getElementById('countdown');
    if (timerContainer) {
        timerContainer.innerHTML = `
            <div class="time-box"><span class="time-val">${days < 10 ? '0' + days : days}</span><span class="time-label">Days</span></div>
            <div class="time-box"><span class="time-val">${hours < 10 ? '0' + hours : hours}</span><span class="time-label">Hours</span></div>
            <div class="time-box"><span class="time-val">${minutes < 10 ? '0' + minutes : minutes}</span><span class="time-label">Mins</span></div>
            <div class="time-box"><span class="time-val">${seconds < 10 ? '0' + seconds : seconds}</span><span class="time-label">Secs</span></div>
        `;
    }
}

// Update every second
setInterval(updateCountdown, 1000);
updateCountdown(); // Initial call
