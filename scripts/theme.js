const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const themeText = document.getElementById('themeText');
const html = document.documentElement;

const savedTheme = localStorage.getItem('theme') || 'Dark';
html.setAttribute('data-theme', savedTheme);

if (savedTheme === 'Light') {
    themeIcon.textContent = '🌙';
    themeText.textContent = 'Dark';
} else {
    themeIcon.textContent = '🌞';
    themeText.textContent = 'Light';
}

themeToggle.addEventListener('click', () => {
    const theme = html.getAttribute('data-theme');
    const newTheme = theme === 'Dark' ? 'Light' : 'Dark';

    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);

    if (newTheme === 'Light') {
        themeIcon.textContent = '🌙';
        themeText.textContent = 'Dark';
    } else {
        themeIcon.textContent = '🌞';
        themeText.textContent = 'Light';
    }
});