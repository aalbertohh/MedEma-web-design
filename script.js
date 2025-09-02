// JavaScript pentru interactivitate și funcționalități pentru copii

document.addEventListener('DOMContentLoaded', function() {
    // Animații pentru elemente când se încarcă pagina
    animateElements();
    
    // Adaugă efecte interactive pentru butoane
    addInteractiveEffects();
    
    // Funcționalitate pentru mobile menu
    setupMobileMenu();
    
    // Efecte sonore și vizuale pentru acțiuni
    setupActionButtons();
    
    // Animații pentru hover effects
    setupHoverAnimations();
});

// Animații pentru elemente
function animateElements() {
    // Animație pentru logo
    const logo = document.querySelector('.logo-text');
    if (logo) {
        logo.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) rotate(5deg)';
            this.style.transition = 'all 0.3s ease';
        });
        
        logo.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    }
    
    // Animație pentru rândurile din tabel
    const rows = document.querySelectorAll('.patient-row');
    rows.forEach((row, index) => {
        row.style.animationDelay = `${index * 0.1}s`;
    });
}

// Efecte interactive pentru butoane
function addInteractiveEffects() {
    const buttons = document.querySelectorAll('.icon-btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Efect vizual la click
            this.style.transform = 'scale(0.9)';
            setTimeout(() => {
                this.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 150);
            }, 100);
            
            // Adaugă efect de particule
            createParticleEffect(this);
            
            // Mesaj pentru copii
            showActionMessage(this);
        });
    });
}

// Creează efect de particule
function createParticleEffect(element) {
    const rect = element.getBoundingClientRect();
    const colors = ['#4CAF50', '#2196F3', '#FF9800', '#E91E63', '#9C27B0'];
    
    for (let i = 0; i < 5; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.width = '6px';
        particle.style.height = '6px';
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        particle.style.left = rect.left + rect.width / 2 + 'px';
        particle.style.top = rect.top + rect.height / 2 + 'px';
        
        document.body.appendChild(particle);
        
        // Animația particulei
        const angle = (Math.PI * 2 * i) / 5;
        const velocity = 50 + Math.random() * 50;
        const x = Math.cos(angle) * velocity;
        const y = Math.sin(angle) * velocity;
        
        particle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${x}px, ${y}px) scale(0)`, opacity: 0 }
        ], {
            duration: 800,
            easing: 'ease-out'
        }).onfinish = () => {
            particle.remove();
        };
    }
}

// Mesaje pentru acțiuni
function showActionMessage(button) {
    const messages = {
        'search-btn': '🔍 Căutăm pacientul...',
        'add-btn': '➕ Adăugăm pacient nou!',
        'folder-btn': '📁 Deschidem folderul...',
        'edit-btn': '✏️ Edităm informațiile...',
        'delete-btn': '🗑️ Ștergem pacientul...'
    };
    
    const buttonType = button.classList[1];
    const message = messages[buttonType] || '✨ Acțiune efectuată!';
    
    // Creează notificarea
    const notification = document.createElement('div');
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.background = 'linear-gradient(135deg, #4CAF50, #2196F3)';
    notification.style.color = 'white';
    notification.style.padding = '1rem 1.5rem';
    notification.style.borderRadius = '12px';
    notification.style.fontFamily = 'Comic Neue, cursive';
    notification.style.fontSize = '1.1rem';
    notification.style.fontWeight = '600';
    notification.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
    notification.style.zIndex = '10000';
    notification.style.transform = 'translateX(100%)';
    notification.style.transition = 'transform 0.3s ease';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animația de intrare
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Animația de ieșire
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 2000);
}

// Setup pentru mobile menu
function setupMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav_menu');
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.classList.toggle('active');
            
            // Animația pentru hamburger menu
            const spans = this.querySelectorAll('span');
            if (this.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }
}

// Setup pentru butoanele de acțiune
function setupActionButtons() {
    // Butonul de căutare
    const searchButtons = document.querySelectorAll('.search-btn');
    searchButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Simulează căutarea
            const searchTerm = prompt('🔍 Caută un pacient:');
            if (searchTerm) {
                showActionMessage(this);
                // Aici poți adăuga logica reală de căutare
            }
        });
    });
    
    // Butonul de adăugare
    const addButtons = document.querySelectorAll('.add-btn');
    addButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            showActionMessage(this);
            // Aici poți adăuga logica pentru adăugarea unui pacient nou
        });
    });
    
    // Butonul de editare
    const editButtons = document.querySelectorAll('.edit-btn');
    editButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            showActionMessage(this);
            // Aici poți adăuga logica pentru editarea unui pacient
        });
    });
    
    // Butonul de ștergere
    const deleteButtons = document.querySelectorAll('.delete-btn');
    deleteButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            if (confirm('🗑️ Ești sigur că vrei să ștergi acest pacient?')) {
                showActionMessage(this);
                // Aici poți adăuga logica pentru ștergerea unui pacient
            }
        });
    });
}

// Setup pentru animații hover
function setupHoverAnimations() {
    // Animații pentru linkurile din navigare
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Animații pentru rândurile din tabel
    const tableRows = document.querySelectorAll('.patient-row');
    tableRows.forEach(row => {
        row.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px) scale(1.02)';
            this.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
        });
        
        row.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0) scale(1)';
            this.style.boxShadow = 'none';
        });
    });
    
    // Animații pentru linkurile din tabel
    const patientLinks = document.querySelectorAll('.patient-link a');
    patientLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(5px) scale(1.1)';
            this.style.color = '#2E7D32';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0) scale(1)';
            this.style.color = '#2196F3';
        });
    });
}

// Funcție pentru a adăuga efecte de sunet (opțional)
function playSound(type) {
    // Aici poți adăuga efecte sonore pentru copii
    // De exemplu, folosind Web Audio API sau fișiere audio
    console.log(`Playing sound: ${type}`);
}

// Funcție pentru a adăuga confetti la acțiuni importante
function createConfetti() {
    const colors = ['#4CAF50', '#2196F3', '#FF9800', '#E91E63', '#9C27B0', '#FFC107'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-10px';
        confetti.style.zIndex = '9999';
        confetti.style.pointerEvents = 'none';
        confetti.style.borderRadius = '50%';
        
        document.body.appendChild(confetti);
        
        // Animația confetti
        confetti.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(${window.innerHeight + 100}px) rotate(720deg)`, opacity: 0 }
        ], {
            duration: 3000 + Math.random() * 2000,
            easing: 'ease-in'
        }).onfinish = () => {
            confetti.remove();
        };
    }
}

// Adaugă confetti la acțiuni importante
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('add-btn')) {
        setTimeout(createConfetti, 500);
    }
});

// Funcție pentru a face elementele să "danseze"
function makeElementsDance() {
    const elements = document.querySelectorAll('.patient-row');
    elements.forEach((element, index) => {
        setTimeout(() => {
            element.style.animation = 'none';
            element.offsetHeight; // Trigger reflow
            element.style.animation = 'bounce 0.6s ease';
        }, index * 100);
    });
}

// Adaugă funcționalitate pentru a face elementele să danseze la dublu-click pe titlu
const panelTitle = document.querySelector('#panel_title');
if (panelTitle) {
    panelTitle.addEventListener('dblclick', makeElementsDance);
}

