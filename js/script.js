// import emailjs from "https://cdn.jsdelivr.net/npm/emailjs-com@3/dist/email.min.js"

const hamMenu = document.getElementById('ham-menu')
const navMenu = document.querySelector('.navbar-nav')

hamMenu.addEventListener('click', () => {
    navMenu.classList.toggle('active')
})

// Klik diluar sidebar
document.addEventListener('click', function (e) {
    if (!hamMenu.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active')
    }
})


emailjs.init("cG-YXduoHmknJd52l")

document.getElementById("kirimPesan").addEventListener("submit", function (e) {
    e.preventDefault()

    emailjs.sendForm(
        "service_puaqrfm",
        "template_ldwsj6r",
        this
    ).then(() => {
        alert("Pesan Terkirim")
        this.reset()
    }).catch(() => {
        alert("Gagal Mengirim Pesan Cuyy")
    })
})

// Fade In Animation

document.addEventListener("DOMContentLoaded", () => {
    const fadeElement = document.querySelectorAll('.fade-in')
     const observer = new IntersectionObserver((masuk, obs) => {
        masuk.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                obs.unobserve(entry.target);
            }
        }, {
            threshould: 0.1
        })
     })
     fadeElement.forEach(el => observer.observe(el));  
})