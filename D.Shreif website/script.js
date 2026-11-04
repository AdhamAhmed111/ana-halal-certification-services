document.addEventListener("DOMContentLoaded", function() {
    const preloader = document.getElementById('page-preload') || document.getElementById('preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 400);
    }
});

window.addEventListener('load', function() {
    const preloader = document.getElementById('page-preload') || document.getElementById('preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 400);
    }
});
document.addEventListener("DOMContentLoaded", function() {
    const preloader = document.getElementById('page-preload');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 400);
    }
});