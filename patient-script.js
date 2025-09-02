// JavaScript pentru pagina pacientului - funcționalități interactive pentru copii

document.addEventListener('DOMContentLoaded', function() {
    // Inițializează graficul BMI
    initializeBMIChart();
    
    // Adaugă efecte interactive pentru elementele paginii
    setupPatientInteractivity();
    
    // Animații pentru încărcarea paginii
    animatePageLoad();
    
    // Efecte pentru recordurile istorice
    setupRecordInteractions();
    
    // Efecte pentru scalele și valorile
    setupValueInteractions();
});

// Inițializează graficul BMI cu Chart.js
function initializeBMIChart() {
    const ctx = document.getElementById('bmi_chart');
    if (!ctx) return;
    
    // Date simulate pentru graficul BMI
    const bmiData = {
        labels: ['Ian', 'Feb', 'Mar', 'Apr', 'Mai', 'Iun', 'Iul', 'Aug'],
        datasets: [{
            label: 'BMI Evolution',
            data: [17.8, 18.1, 18.0, 18.2, 18.3, 18.1, 18.2, 18.31],
            backgroundColor: [
                'rgba(76, 175, 80, 0.8)',
                'rgba(33, 150, 243, 0.8)',
                'rgba(255, 152, 0, 0.8)',
                'rgba(233, 30, 99, 0.8)',
                'rgba(156, 39, 176, 0.8)',
                'rgba(76, 175, 80, 0.8)',
                'rgba(33, 150, 243, 0.8)',
                'rgba(255, 152, 0, 0.8)'
            ],
            borderColor: [
                '#4CAF50',
                '#2196F3',
                '#FF9800',
                '#E91E63',
                '#9C27B0',
                '#4CAF50',
                '#2196F3',
                '#FF9800'
            ],
            borderWidth: 3,
            borderRadius: 8,
            borderSkipped: false,
        }]
    };
    
    const config = {
        type: 'bar',
        data: bmiData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    titleColor: 'white',
                    bodyColor: 'white',
                    borderColor: '#4CAF50',
                    borderWidth: 2,
                    cornerRadius: 8,
                    titleFont: {
                        family: 'Comic Neue',
                        size: 14,
                        weight: 'bold'
                    },
                    bodyFont: {
                        family: 'Comic Neue',
                        size: 12
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    min: 15,
                    max: 25,
                    grid: {
                        color: 'rgba(0,0,0,0.1)',
                        lineWidth: 2
                    },
                    ticks: {
                        font: {
                            family: 'Comic Neue',
                            size: 12,
                            weight: 'bold'
                        },
                        color: '#2C3E50'
                    }
                },
                x: {
                    grid: {
                        color: 'rgba(0,0,0,0.1)',
                        lineWidth: 2
                    },
                    ticks: {
                        font: {
                            family: 'Comic Neue',
                            size: 12,
                            weight: 'bold'
                        },
                        color: '#2C3E50'
                    }
                }
            },
            animation: {
                duration: 2000,
                easing: 'easeInOutQuart',
                delay: (context) => context.dataIndex * 200
            },
            interaction: {
                intersect: false,
                mode: 'index'
            }
        }
    };
    
    new Chart(ctx, config);
}

// Setup pentru interactivitatea paginii pacientului
function setupPatientInteractivity() {
    // Efecte pentru data items (BMI și P)
    const dataItems = document.querySelectorAll('.data-item');
    dataItems.forEach(item => {
        item.addEventListener('click', function() {
            createSparkleEffect(this);
            showDataTooltip(this);
        });
        
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.08)';
            this.style.boxShadow = '0 12px 30px rgba(0,0,0,0.25)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = 'none';
        });
    });
    
    // Efecte pentru scale bar
    const scaleBar = document.querySelector('.scale-bar');
    if (scaleBar) {
        scaleBar.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const percentage = (clickX / rect.width) * 100;
            
            // Animează markerul la poziția click-ului
            const marker = document.querySelector('.current-marker');
            if (marker) {
                marker.style.left = percentage + '%';
                createClickEffect(e.clientX, e.clientY);
            }
        });
    }
    
    // Efecte pentru weight data
    const weightItems = document.querySelectorAll('.weight-item, .weight-status');
    weightItems.forEach(item => {
        item.addEventListener('click', function() {
            createBounceEffect(this);
            showWeightMessage(this);
        });
    });
}

// Animații pentru încărcarea paginii
function animatePageLoad() {
    // Animație pentru welcome message
    const welcomeMessage = document.querySelector('#welcome_message');
    if (welcomeMessage) {
        welcomeMessage.style.opacity = '0';
        welcomeMessage.style.transform = 'translateY(-30px)';
        
        setTimeout(() => {
            welcomeMessage.style.transition = 'all 0.8s ease';
            welcomeMessage.style.opacity = '1';
            welcomeMessage.style.transform = 'translateY(0)';
        }, 300);
    }
    
    // Animație pentru data count badge
    const dataCount = document.querySelector('#data_count');
    if (dataCount) {
        dataCount.style.opacity = '0';
        dataCount.style.transform = 'scale(0.5)';
        
        setTimeout(() => {
            dataCount.style.transition = 'all 0.6s ease';
            dataCount.style.opacity = '1';
            dataCount.style.transform = 'scale(1)';
        }, 600);
    }
    
    // Animație pentru secțiuni
    const sections = document.querySelectorAll('.chart-section, .values-section, .history-section');
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        
        setTimeout(() => {
            section.style.transition = 'all 0.8s ease';
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, 900 + (index * 200));
    });
}

// Setup pentru interacțiunile cu recordurile istorice
function setupRecordInteractions() {
    const records = document.querySelectorAll('.record-item');
    
    records.forEach((record, index) => {
        // Animație de intrare
        record.style.opacity = '0';
        record.style.transform = 'translateX(-50px)';
        
        setTimeout(() => {
            record.style.transition = 'all 0.6s ease';
            record.style.opacity = '1';
            record.style.transform = 'translateX(0)';
        }, 1200 + (index * 150));
        
        // Efecte interactive
        record.addEventListener('click', function() {
            createRecordEffect(this);
            showRecordDetails(this);
        });
        
        record.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(15px) scale(1.03)';
            this.style.boxShadow = '0 12px 35px rgba(0,0,0,0.2)';
            
            // Animație pentru status icon
            const status = this.querySelector('.record-status');
            if (status) {
                status.style.animation = 'bounce 0.6s ease';
            }
        });
        
        record.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0) scale(1)';
            this.style.boxShadow = 'none';
        });
    });
}

// Setup pentru interacțiunile cu valorile
function setupValueInteractions() {
    // Efecte pentru range items
    const rangeItems = document.querySelectorAll('.range-item');
    rangeItems.forEach(item => {
        item.addEventListener('click', function() {
            createRangeEffect(this);
            showRangeInfo(this);
        });
    });
    
    // Efecte pentru fruits în footer
    const fruits = document.querySelectorAll('.fruit');
    fruits.forEach((fruit, index) => {
        fruit.addEventListener('click', function() {
            createFruitEffect(this);
            showFruitMessage(this);
        });
        
        // Animație de intrare
        fruit.style.opacity = '0';
        fruit.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            fruit.style.transition = 'all 0.5s ease';
            fruit.style.opacity = '1';
            fruit.style.transform = 'translateY(0)';
        }, 2000 + (index * 100));
    });
}

// Funcții pentru efecte vizuale
function createSparkleEffect(element) {
    const rect = element.getBoundingClientRect();
    const colors = ['#4CAF50', '#2196F3', '#FF9800', '#E91E63', '#9C27B0'];
    
    for (let i = 0; i < 8; i++) {
        const sparkle = document.createElement('div');
        sparkle.style.position = 'fixed';
        sparkle.style.width = '8px';
        sparkle.style.height = '8px';
        sparkle.style.background = colors[Math.floor(Math.random() * colors.length)];
        sparkle.style.borderRadius = '50%';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '9999';
        sparkle.style.left = rect.left + rect.width / 2 + 'px';
        sparkle.style.top = rect.top + rect.height / 2 + 'px';
        
        document.body.appendChild(sparkle);
        
        const angle = (Math.PI * 2 * i) / 8;
        const velocity = 60 + Math.random() * 40;
        const x = Math.cos(angle) * velocity;
        const y = Math.sin(angle) * velocity;
        
        sparkle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${x}px, ${y}px) scale(0)`, opacity: 0 }
        ], {
            duration: 1000,
            easing: 'ease-out'
        }).onfinish = () => {
            sparkle.remove();
        };
    }
}

function createClickEffect(x, y) {
    const effect = document.createElement('div');
    effect.style.position = 'fixed';
    effect.style.left = x + 'px';
    effect.style.top = y + 'px';
    effect.style.width = '20px';
    effect.style.height = '20px';
    effect.style.background = 'radial-gradient(circle, #2196F3, transparent)';
    effect.style.borderRadius = '50%';
    effect.style.pointerEvents = 'none';
    effect.style.zIndex = '9999';
    effect.style.transform = 'translate(-50%, -50%)';
    
    document.body.appendChild(effect);
    
    effect.animate([
        { transform: 'translate(-50%, -50%) scale(0)', opacity: 1 },
        { transform: 'translate(-50%, -50%) scale(3)', opacity: 0 }
    ], {
        duration: 600,
        easing: 'ease-out'
    }).onfinish = () => {
        effect.remove();
    };
}

function createBounceEffect(element) {
    element.style.animation = 'none';
    element.offsetHeight; // Trigger reflow
    element.style.animation = 'bounce 0.6s ease';
}

function createRecordEffect(record) {
    const colors = ['#4CAF50', '#2196F3', '#FF9800', '#E91E63'];
    const rect = record.getBoundingClientRect();
    
    for (let i = 0; i < 6; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.width = '6px';
        particle.style.height = '6px';
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        particle.style.left = rect.left + Math.random() * rect.width + 'px';
        particle.style.top = rect.top + Math.random() * rect.height + 'px';
        
        document.body.appendChild(particle);
        
        particle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${(Math.random() - 0.5) * 100}px, ${(Math.random() - 0.5) * 100}px) scale(0)`, opacity: 0 }
        ], {
            duration: 800,
            easing: 'ease-out'
        }).onfinish = () => {
            particle.remove();
        };
    }
}

function createRangeEffect(element) {
    element.style.transform = 'scale(1.1)';
    element.style.transition = 'transform 0.2s ease';
    
    setTimeout(() => {
        element.style.transform = 'scale(1)';
    }, 200);
}

function createFruitEffect(fruit) {
    const rect = fruit.getBoundingClientRect();
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD'];
    
    for (let i = 0; i < 10; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.width = '4px';
        particle.style.height = '4px';
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        particle.style.left = rect.left + rect.width / 2 + 'px';
        particle.style.top = rect.top + rect.height / 2 + 'px';
        
        document.body.appendChild(particle);
        
        const angle = (Math.PI * 2 * i) / 10;
        const velocity = 30 + Math.random() * 30;
        const x = Math.cos(angle) * velocity;
        const y = Math.sin(angle) * velocity;
        
        particle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${x}px, ${y}px) scale(0)`, opacity: 0 }
        ], {
            duration: 600,
            easing: 'ease-out'
        }).onfinish = () => {
            particle.remove();
        };
    }
}

// Funcții pentru mesaje și tooltip-uri
function showDataTooltip(element) {
    const tooltip = document.createElement('div');
    tooltip.style.position = 'fixed';
    tooltip.style.top = '20px';
    tooltip.style.right = '20px';
    tooltip.style.background = 'linear-gradient(135deg, #4CAF50, #2196F3)';
    tooltip.style.color = 'white';
    tooltip.style.padding = '1rem 1.5rem';
    tooltip.style.borderRadius = '12px';
    tooltip.style.fontFamily = 'Comic Neue, cursive';
    tooltip.style.fontSize = '1.1rem';
    tooltip.style.fontWeight = '600';
    tooltip.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
    tooltip.style.zIndex = '10000';
    tooltip.style.transform = 'translateX(100%)';
    tooltip.style.transition = 'transform 0.3s ease';
    
    const isBMI = element.classList.contains('bmi-item');
    tooltip.textContent = isBMI ? '📏 BMI-ul tău este sănătos!' : '📊 Procentul este în limite normale!';
    
    document.body.appendChild(tooltip);
    
    setTimeout(() => {
        tooltip.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        tooltip.style.transform = 'translateX(100%)';
        setTimeout(() => {
            tooltip.remove();
        }, 300);
    }, 2000);
}

function showWeightMessage(element) {
    const messages = [
        '⚖️ Greutatea ta este perfectă!',
        '💪 Continuă să mănânci sănătos!',
        '🌟 Ești pe drumul cel bun!'
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    const notification = document.createElement('div');
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.left = '20px';
    notification.style.background = 'linear-gradient(135deg, #FF9800, #FFC107)';
    notification.style.color = 'white';
    notification.style.padding = '1rem 1.5rem';
    notification.style.borderRadius = '12px';
    notification.style.fontFamily = 'Comic Neue, cursive';
    notification.style.fontSize = '1.1rem';
    notification.style.fontWeight = '600';
    notification.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
    notification.style.zIndex = '10000';
    notification.style.transform = 'translateX(-100%)';
    notification.style.transition = 'transform 0.3s ease';
    notification.textContent = randomMessage;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(-100%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 2000);
}

function showRecordDetails(record) {
    const date = record.querySelector('.date-text').textContent;
    const notification = document.createElement('div');
    notification.style.position = 'fixed';
    notification.style.top = '50%';
    notification.style.left = '50%';
    notification.style.transform = 'translate(-50%, -50%)';
    notification.style.background = 'linear-gradient(135deg, #9C27B0, #E91E63)';
    notification.style.color = 'white';
    notification.style.padding = '2rem';
    notification.style.borderRadius = '20px';
    notification.style.fontFamily = 'Comic Neue, cursive';
    notification.style.fontSize = '1.2rem';
    notification.style.fontWeight = '600';
    notification.style.boxShadow = '0 8px 32px rgba(0,0,0,0.3)';
    notification.style.zIndex = '10000';
    notification.style.textAlign = 'center';
    notification.style.maxWidth = '400px';
    notification.innerHTML = `
        <div style="font-size: 2rem; margin-bottom: 1rem;">📋</div>
        <div>Detalii înregistrare</div>
        <div style="font-size: 1rem; margin-top: 0.5rem; opacity: 0.9;">${date}</div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

function showRangeInfo(element) {
    const isMin = element.classList.contains('min-range');
    const message = isMin ? '📉 Aceasta este greutatea minimă recomandată!' : '📈 Aceasta este greutatea maximă recomandată!';
    
    const notification = document.createElement('div');
    notification.style.position = 'fixed';
    notification.style.bottom = '20px';
    notification.style.right = '20px';
    notification.style.background = 'linear-gradient(135deg, #4CAF50, #81C784)';
    notification.style.color = 'white';
    notification.style.padding = '1rem 1.5rem';
    notification.style.borderRadius = '12px';
    notification.style.fontFamily = 'Comic Neue, cursive';
    notification.style.fontSize = '1.1rem';
    notification.style.fontWeight = '600';
    notification.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
    notification.style.zIndex = '10000';
    notification.style.transform = 'translateY(100%)';
    notification.style.transition = 'transform 0.3s ease';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateY(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateY(100%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 2000);
}

function showFruitMessage(fruit) {
    const fruitEmojis = {
        '🍎': 'Merele sunt pline de vitamine!',
        '🍌': 'Bananele dau energie!',
        '🍊': 'Portocalele au vitamina C!',
        '🍇': 'Strugurii sunt dulci și sănătoși!',
        '🥕': 'Morcovii sunt buni pentru ochi!',
        '🥬': 'Salata verde este foarte sănătoasă!'
    };
    
    const fruitEmoji = fruit.textContent;
    const message = fruitEmojis[fruitEmoji] || 'Fructele și legumele sunt foarte sănătoase!';
    
    const notification = document.createElement('div');
    notification.style.position = 'fixed';
    notification.style.top = '50%';
    notification.style.left = '50%';
    notification.style.transform = 'translate(-50%, -50%)';
    notification.style.background = 'linear-gradient(135deg, #FF9800, #FFC107)';
    notification.style.color = 'white';
    notification.style.padding = '1.5rem 2rem';
    notification.style.borderRadius = '20px';
    notification.style.fontFamily = 'Comic Neue, cursive';
    notification.style.fontSize = '1.3rem';
    notification.style.fontWeight = '600';
    notification.style.boxShadow = '0 8px 32px rgba(0,0,0,0.3)';
    notification.style.zIndex = '10000';
    notification.style.textAlign = 'center';
    notification.style.maxWidth = '350px';
    notification.innerHTML = `
        <div style="font-size: 3rem; margin-bottom: 1rem;">${fruitEmoji}</div>
        <div>${message}</div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Funcție pentru a face elementele să "danseze" la dublu-click pe titlu
const welcomeMessage = document.querySelector('#welcome_message');
if (welcomeMessage) {
    welcomeMessage.addEventListener('dblclick', function() {
        const elements = document.querySelectorAll('.data-item, .record-item, .fruit');
        elements.forEach((element, index) => {
            setTimeout(() => {
                element.style.animation = 'none';
                element.offsetHeight; // Trigger reflow
                element.style.animation = 'bounce 0.6s ease';
            }, index * 50);
        });
    });
}

// Funcție pentru a adăuga confetti la acțiuni importante
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('data-item')) {
        setTimeout(() => {
            createConfetti();
        }, 500);
    }
});

// Funcție pentru confetti
function createConfetti() {
    const colors = ['#4CAF50', '#2196F3', '#FF9800', '#E91E63', '#9C27B0', '#FFC107'];
    
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '8px';
        confetti.style.height = '8px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-10px';
        confetti.style.zIndex = '9999';
        confetti.style.pointerEvents = 'none';
        confetti.style.borderRadius = '50%';
        
        document.body.appendChild(confetti);
        
        confetti.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(${window.innerHeight + 100}px) rotate(720deg)`, opacity: 0 }
        ], {
            duration: 2000 + Math.random() * 1000,
            easing: 'ease-in'
        }).onfinish = () => {
            confetti.remove();
        };
    }
}
