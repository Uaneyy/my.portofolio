document.addEventListener('DOMContentLoaded', () => {

    

window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    
 
    preloader.classList.add('preloader-finish');
});



document.addEventListener('DOMContentLoaded', () => {

});
    

    const typingText = document.querySelector('.typing-text');
    const words = ["Rafi", "Ibnu", "Malik"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentWord = words[wordIndex];
        const currentChars = isDeleting 
            ? currentWord.substring(0, charIndex - 1)
            : currentWord.substring(0, charIndex + 1);

        typingText.textContent = currentChars;

        if (!isDeleting && charIndex < currentWord.length) {
            charIndex++;
            setTimeout(type, 150);
        } else if (isDeleting && charIndex > 0) {
            charIndex--;
            setTimeout(type, 100);
        } else {
            isDeleting = !isDeleting;
            if (!isDeleting) {
                wordIndex = (wordIndex + 1) % words.length;
            }
            setTimeout(type, 1200);
        }
    }

    type();


    const orbitContainer = document.querySelector('.orbit');
    const icons = document.querySelectorAll('.orbiting-icon');
    const radius = 160;
    let angle = 0;

    function animateIcons() {
        angle += 0.005; 

        icons.forEach((icon, index) => {
       
            const angleOffset = (2 * Math.PI / icons.length) * index;
            const currentAngle = angle + angleOffset;

           
            const x = Math.cos(currentAngle) * radius;
            const y = Math.sin(currentAngle) * radius;

    
            icon.style.transform = `translate(${x}px, ${y}px)`;
        });

        requestAnimationFrame(animateIcons);
    }

    animateIcons();

 
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('header nav a');

    window.onscroll = () => {
        sections.forEach(sec => {
            let top = window.scrollY;
            let offset = sec.offsetTop - 150;
            let height = sec.offsetHeight;
            let id = sec.getAttribute('id');

            if (top >= offset && top < offset + height) {
                navLinks.forEach(links => {
                    links.classList.remove('active');
                    document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
                });
            };
        });
    };
});