// AOS Animasyon Başlatma
AOS.init({
    duration: 1000,
    once: true,
    easing: 'ease-in-out'
});

// Daktilo Efekti (Typewriter)
const textElement = document.getElementById('typewriter');
if (textElement) {
    const texts = ["Geleceğin Bilgisayar Mühendisi", "Siber Güvenlik Araştırmacısı", "Yapay Zeka Meraklısı"];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            textElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            textElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000; // Bekleme süresi
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    document.addEventListener('DOMContentLoaded', type);
}