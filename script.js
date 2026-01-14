// ==================== GLOBAL VARIABLES ====================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const submitBtn = document.getElementById('submitBtn');

// ==================== NAVIGATION MENU TOGGLE ====================
// Hamburger menüyü açıp kapatma
if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Menü linklerine tıklandığında menüyü kapat (mobil için)
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Sayfa dışına tıklandığında menüyü kapat
document.addEventListener('click', (e) => {
    if (hamburger && navMenu) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }
});

// ==================== FADE-IN ANIMATION ON SCROLL ====================
// Sayfa yüklendiğinde ve scroll sırasında fade-in animasyonları
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Fade-in sınıfına sahip tüm elementleri gözlemle
document.addEventListener('DOMContentLoaded', () => {
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));
});

// ==================== SMOOTH SCROLLING ====================
// Sayfa içi linklere yumuşak scroll efekti
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== FORM VALIDATION (Contact Page) ====================
if (submitBtn) {
    submitBtn.addEventListener('click', handleFormSubmit);
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    // Form alanlarını al
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    
    // Hata mesajı alanları
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    
    // Hata mesajlarını temizle
    nameError.textContent = '';
    emailError.textContent = '';
    messageError.textContent = '';
    
    // Validation flag
    let isValid = true;
    
    // Ad Soyad Kontrolü
    if (!nameInput.value.trim()) {
        nameError.textContent = 'Lütfen adınızı girin.';
        nameInput.style.borderColor = '#EF4444';
        isValid = false;
    } else if (nameInput.value.trim().length < 2) {
        nameError.textContent = 'İsim en az 2 karakter olmalıdır.';
        nameInput.style.borderColor = '#EF4444';
        isValid = false;
    } else {
        nameInput.style.borderColor = 'rgba(139, 92, 246, 0.3)';
    }
    
    // E-posta Kontrolü
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim()) {
        emailError.textContent = 'Lütfen e-posta adresinizi girin.';
        emailInput.style.borderColor = '#EF4444';
        isValid = false;
    } else if (!emailRegex.test(emailInput.value.trim())) {
        emailError.textContent = 'Geçerli bir e-posta adresi girin.';
        emailInput.style.borderColor = '#EF4444';
        isValid = false;
    } else {
        emailInput.style.borderColor = 'rgba(139, 92, 246, 0.3)';
    }
    
    // Mesaj Kontrolü
    if (!messageInput.value.trim()) {
        messageError.textContent = 'Lütfen mesajınızı yazın.';
        messageInput.style.borderColor = '#EF4444';
        isValid = false;
    } else if (messageInput.value.trim().length < 10) {
        messageError.textContent = 'Mesaj en az 10 karakter olmalıdır.';
        messageInput.style.borderColor = '#EF4444';
        isValid = false;
    } else {
        messageInput.style.borderColor = 'rgba(139, 92, 246, 0.3)';
    }
    
    // Tüm kontroller geçtiyse başarı mesajı göster
    if (isValid) {
        // Başarı animasyonu
        submitBtn.textContent = 'Gönderiliyor...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            alert(`Mesajınız alındı!\n\nAd: ${nameInput.value}\nE-posta: ${emailInput.value}\n\nEn kısa sürede geri dönüş yapacağım. Teşekkürler!`);
            
            // Formu temizle
            nameInput.value = '';
            emailInput.value = '';
            messageInput.value = '';
            
            // Buton durumunu sıfırla
            submitBtn.textContent = 'Gönder';
            submitBtn.disabled = false;
            
            // Border renklerini sıfırla
            nameInput.style.borderColor = 'rgba(139, 92, 246, 0.3)';
            emailInput.style.borderColor = 'rgba(139, 92, 246, 0.3)';
            messageInput.style.borderColor = 'rgba(139, 92, 246, 0.3)';
        }, 1500);
    }
}

// Form input'larına focus olduğunda hata mesajlarını temizle
const formInputs = document.querySelectorAll('.contact-form input, .contact-form textarea');
formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        const errorId = this.id + 'Error';
        const errorElement = document.getElementById(errorId);
        if (errorElement) {
            errorElement.textContent = '';
        }
        this.style.borderColor = '#8B5CF6';
    });
    
    input.addEventListener('blur', function() {
        this.style.borderColor = 'rgba(139, 92, 246, 0.3)';
    });
});

// ==================== ACTIVE NAV LINK HIGHLIGHTING ====================
// Mevcut sayfaya göre navigation linkini aktif yap
document.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        // Linkin href'ini al
        const linkPage = link.getAttribute('href');
        
        // Eğer link mevcut sayfa ile eşleşiyorsa aktif yap
        if (linkPage === currentPage || 
            (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});

// ==================== SCROLL TO TOP BUTTON ====================
// Sayfa scroll edildiğinde "yukarı çık" butonu (isteğe bağlı)
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '↑';
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, #8B5CF6, #6D28D9);
    color: white;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 1000;
    box-shadow: 0 4px 16px rgba(139, 92, 246, 0.3);
`;

document.body.appendChild(scrollToTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.opacity = '1';
        scrollToTopBtn.style.visibility = 'visible';
    } else {
        scrollToTopBtn.style.opacity = '0';
        scrollToTopBtn.style.visibility = 'hidden';
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Hover efekti
scrollToTopBtn.addEventListener('mouseenter', () => {
    scrollToTopBtn.style.transform = 'translateY(-5px)';
    scrollToTopBtn.style.boxShadow = '0 8px 24px rgba(139, 92, 246, 0.4)';
});

scrollToTopBtn.addEventListener('mouseleave', () => {
    scrollToTopBtn.style.transform = 'translateY(0)';
    scrollToTopBtn.style.boxShadow = '0 4px 16px rgba(139, 92, 246, 0.3)';
});

// ==================== TYPING EFFECT (Optional Enhancement) ====================
// Ana sayfada başlık için typing efekti eklenebilir
const heroSubtitle = document.querySelector('.hero-subtitle');
if (heroSubtitle) {
    const originalText = heroSubtitle.textContent;
    let charIndex = 0;
    
    // İlk başta metni temizle
    heroSubtitle.textContent = '';
    heroSubtitle.style.borderRight = '2px solid #8B5CF6';
    
    function typeWriter() {
        if (charIndex < originalText.length) {
            heroSubtitle.textContent += originalText.charAt(charIndex);
            charIndex++;
            setTimeout(typeWriter, 80);
        } else {
            // Typing bittikten sonra cursor'ı yanıp söndür
            setTimeout(() => {
                heroSubtitle.style.borderRight = 'none';
            }, 500);
        }
    }
    
    // Sayfa yüklendiğinde typing efektini başlat
    setTimeout(typeWriter, 500);
}

// ==================== PROJECT CARDS HOVER EFFECT ====================
// Proje kartlarına 3D tilt efekti
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'transform 0.1s ease';
    });
    
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transition = 'transform 0.3s ease';
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// ==================== CONSOLE MESSAGE ====================
// Developer console'da eğlenceli mesaj
console.log('%c🚀 Eren Portfolio', 'color: #8B5CF6; font-size: 24px; font-weight: bold;');
console.log('%cKodun ötesini tasarlayan geliştirici', 'color: #EC4899; font-size: 14px;');
console.log('%cBu siteyi beğendiniz mi? Benimle iletişime geçin!', 'color: #10B981; font-size: 12px;');