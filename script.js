const GROUPS = ['@Zippy', '@Bloop', '@Blu', '@Wava', '@Echo'];
const DURATION_MS = 24 * 60 * 60 * 1000; // 24 hours in milliseconds
const START_TIME = new Date('2025-09-14T17:00:00Z').getTime(); // Change this if start date is different

// Elements
const currentGroupEl = document.getElementById('current-group');
const countdownEl = document.getElementById('countdown-timer');
const timeLeftEl = document.getElementById('time-left');
const nextGroupInfoEl = document.getElementById('next-group-info');

// Add progress bar element
countdownEl.innerHTML = '<span class="time"></span><div class="progress"></div>';

function updateTimer() {
    const now = Date.now();
    const elapsed = now - START_TIME;
    
    // Find current group index
    const groupIndex = Math.floor(elapsed / DURATION_MS) % GROUPS.length;
    const currentGroup = GROUPS[groupIndex];
    currentGroupEl.textContent = `Current Group: ${currentGroup}`;
    
    // Time left in current slot (until next group)
    const timeInSlot = elapsed % DURATION_MS;
    const timeLeftMs = DURATION_MS - timeInSlot;
    
    // Next group
    const nextIndex = (groupIndex + 1) % GROUPS.length;
    const nextGroup = GROUPS[nextIndex];
    
    // Format time left as HH:MM:SS
    const totalSeconds = Math.floor(timeLeftMs / 1000);
    const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
    const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
    const seconds = String(totalSeconds % 60).padStart(2, '0');
    countdownEl.querySelector('.time').textContent = `${hours}:${minutes}:${seconds}`;
    
    // Update progress bar (percentage of time left in 24h)
    const progressPercent = ((DURATION_MS - timeLeftMs) / DURATION_MS) * 100;
    countdownEl.querySelector('.progress').style.width = `${progressPercent}%`;
    
    timeLeftEl.textContent = `${Math.floor(timeLeftMs / 1000 / 60 / 60)} hours (Next: ${nextGroup})`;
    
    // Update every second
    setTimeout(updateTimer, 1000);
}

// Start the timer
updateTimer();