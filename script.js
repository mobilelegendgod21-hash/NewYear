// ===== Internet Time Fetching =====
let timeOffset = 0; // Offset between local time and internet time in milliseconds

async function fetchInternetTime() {
    try {
        const response = await fetch('https://worldtimeapi.org/api/timezone/Etc/UTC');
        const data = await response.json();
        const internetTime = new Date(data.datetime);
        const localTime = new Date();

        // Calculate offset between internet time and local time
        timeOffset = internetTime.getTime() - localTime.getTime();

        console.log('Internet time synchronized successfully');
        return internetTime;
    } catch (error) {
        console.warn('Failed to fetch internet time, using local time as fallback:', error);
        return new Date();
    }
}

// Get current time adjusted with internet time offset
function getInternetTime() {
    return new Date(Date.now() + timeOffset);
}

// ===== Dynamic Year Detection =====
function setDynamicYears() {
    const now = getInternetTime();
    const currentMonth = now.getMonth(); // 0-11
    const currentYear = now.getFullYear();

    let oldYear, newYear;

    // If we're in December (month 11) or January (month 0), show the transition
    if (currentMonth === 11) {
        // December - show current year to next year
        oldYear = currentYear;
        newYear = currentYear + 1;
    } else if (currentMonth === 0) {
        // January - show previous year to current year
        oldYear = currentYear - 1;
        newYear = currentYear;
    } else {
        // Any other month - just show current year
        oldYear = currentYear;
        newYear = currentYear;
    }

    // Update the DOM
    document.getElementById('oldYear').textContent = oldYear;
    document.getElementById('newYear').textContent = newYear;
    document.getElementById('yearInText').textContent = newYear;
    document.getElementById('countdownYear').textContent = newYear;

    // Update the page title
    document.title = `Happy New Year ${newYear}, My Love! 💕`;

    return newYear;
}

// ===== Countdown Timer =====
function startCountdown() {
    const now = getInternetTime();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();

    // Determine target new year
    let targetYear;
    if (currentMonth === 11) {
        // December - countdown to next year
        targetYear = currentYear + 1;
    } else {
        // Any other month - countdown to next new year
        targetYear = currentYear + 1;
    }

    const newYear = new Date(targetYear, 0, 1, 0, 0, 0);

    function updateCountdown() {
        const now = getInternetTime();
        const diff = newYear - now;

        if (diff <= 0) {
            // Countdown finished - show message automatically
            showMessage();
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        // Update display with leading zeros
        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');

        requestAnimationFrame(updateCountdown);
    }

    updateCountdown();
}

// ===== Show Message Function =====
function showMessage() {
    const countdownScreen = document.getElementById('countdownScreen');
    const messageContainer = document.getElementById('messageContainer');

    // Hide countdown screen
    countdownScreen.classList.add('hidden');

    // Show message after transition
    setTimeout(() => {
        countdownScreen.style.display = 'none';
        messageContainer.style.display = 'block';

        // Trigger fade-in animation
        setTimeout(() => {
            messageContainer.style.opacity = '1';
        }, 50);
    }, 500);
}

// ===== Skip Button =====
function setupSkipButton() {
    const skipButton = document.getElementById('skipButton');
    skipButton.addEventListener('click', showMessage);
}

// ===== Floating Hearts Animation =====
function createFloatingHearts() {
    const heartsContainer = document.getElementById('heartsContainer');
    const heartCount = 15;
    const heartSymbols = ['💕', '💖', '💗', '💝', '💓'];

    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 15 + 's';
        heart.style.animationDuration = (Math.random() * 10 + 15) + 's';
        heartsContainer.appendChild(heart);
    }
}

// ===== Love Button Interaction =====
function setupLoveButton() {
    const loveButton = document.getElementById('loveButton');
    const surpriseMessage = document.getElementById('surpriseMessage');

    loveButton.addEventListener('click', function () {
        surpriseMessage.classList.toggle('show');

        if (surpriseMessage.classList.contains('show')) {
            loveButton.querySelector('.button-text').textContent = 'Hide Message';
        } else {
            loveButton.querySelector('.button-text').textContent = 'A Special Message';
        }
    });
}

// ===== Initialize Everything =====
document.addEventListener('DOMContentLoaded', async function () {
    // Fetch internet time first
    await fetchInternetTime();

    // Then initialize everything else
    setDynamicYears();
    createFloatingHearts();
    startCountdown();
    setupSkipButton();
    setupLoveButton();
});
