const hamMenu = document.getElementById('ham-menu')
const navMenu = document.querySelector('.navbar-nav')

hamMenu.addEventListener('click', () => {
    navMenu.classList.toggle('active')
})

// Klik diluar sidebar
document.addEventListener('click', function(e) {
    if(!hamMenu.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active')
    }
})