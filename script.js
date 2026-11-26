const card = document.getElementById('profile-card');
const statusText = document.getElementById('status-text');
const themeButton = document.getElementById('theme-button');
const statusButton = document.getElementById('status-button');
const followButton = document.getElementById('follow-button');
const followCount = document.getElementById('follow-count');
const statusForm = document.getElementById('status-form');
const customStatusInput = document.getElementById('custom-status-input');

const statuses = ['Status: Available for projects', 'Status: Busy coding!'];
let statusIndex = 0;
let followers = 0;

// Switch the profile card between its light and dark themes.
themeButton.addEventListener('click', () => {
  const isDark = card.classList.toggle('dark-mode');
  themeButton.setAttribute('aria-pressed', String(isDark));
});

// Cycle between the two sample statuses.
statusButton.addEventListener('click', () => {
  statusIndex = (statusIndex + 1) % statuses.length;
  statusText.textContent = statuses[statusIndex];
});

// Add one to the follow counter each time the button is pressed.
followButton.addEventListener('click', () => {
  followers += 1;
  followCount.textContent = String(followers);
});

// Let the visitor set a short custom status.
statusForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const message = customStatusInput.value.trim();
  if (message) {
    statusText.textContent = `Status: ${message}`;
    customStatusInput.value = '';
  }
});
