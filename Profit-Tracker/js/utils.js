// Theme toggle logic (Common for both pages) 
function loadTheme() {
    const currentTheme = localStorage.getItem('theme');
    const themeIcon = document.querySelector('.theme-btn i');

    if (currentTheme === 'dark') {
        document.body.classList.add('dark-mode');
        if(themeIcon) themeIcon.classList.replace('fa-moon', 'fa-sun');
    }
}

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const icon = document.querySelector('.theme-btn i');

    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
        if(icon) icon.classList.replace('fa-moon', 'fa-sun');
    } else {
        localStorage.setItem('theme', 'light');
        if(icon) icon.classList.replace('fa-sun', 'fa-moon');
    }
}

loadTheme();