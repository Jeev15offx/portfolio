/* ----------------------------------------------------
   JEEV - CLOUD & DEVSECOPS PORTFOLIO INTERACTIVES
   Awwwards Nominee Aesthetics & Motion Integration
   ---------------------------------------------------- */

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Global Variables
let termHistory = [];
let konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiPosition = 0;

// Theme switcher state
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
  document.documentElement.classList.add('dark-theme');
  const themeIcon = document.getElementById('theme-icon');
  if (themeIcon) {
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
  }
}

function toggleTheme() {
  const html = document.documentElement;
  const themeIcon = document.getElementById('theme-icon');
  
  html.classList.toggle('dark-theme');
  
  if (html.classList.contains('dark-theme')) {
    localStorage.setItem('theme', 'dark');
    if (themeIcon) {
      themeIcon.classList.remove('fa-moon');
      themeIcon.classList.add('fa-sun');
    }
    triggerToast("Dark Theme Activated");
  } else {
    localStorage.setItem('theme', 'light');
    if (themeIcon) {
      themeIcon.classList.remove('fa-sun');
      themeIcon.classList.add('fa-moon');
    }
    triggerToast("Light Theme Activated");
  }
}

// 1. Awwwards Loader Page Timer - Optimized for fast exit
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  const progress = document.getElementById('loader-progress');
  
  let width = 0;
  const interval = setInterval(() => {
    // Fast increments to respect user time and show performance
    width += 10;
    if (progress) progress.style.width = width + '%';
    
    if (width >= 100) {
      clearInterval(interval);
      
      // Animate Loader out
      gsap.to(loader, {
        opacity: 0,
        duration: 0.5,
        ease: 'power3.inOut',
        onComplete: () => {
          if (loader) loader.style.display = 'none';
          triggerHeroAnimations();
        }
      });
    }
  }, 20);
});

// 2. Custom Cursor Blob (Follows system pointer without hiding it)
const cursorBlob = document.getElementById('cursor-blob');
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let blobX = mouseX;
let blobY = mouseY;

window.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

// Smooth lerp for the trailing glass blob
gsap.ticker.add(() => {
  const dt = 1.0 - Math.pow(1.0 - 0.15, gsap.ticker.deltaRatio());
  blobX += (mouseX - blobX) * dt;
  blobY += (mouseY - blobY) * dt;
  
  gsap.set(cursorBlob, {
    x: blobX,
    y: blobY
  });
});

// Link and Interactive element hovers (Cursor expands)
const interactiveSelectors = 'a, button, input, textarea, .project-card, .profile-image-slot, [data-tilt]';
document.body.addEventListener('mouseover', (e) => {
  if (e.target.closest(interactiveSelectors)) {
    cursorBlob.style.width = '70px';
    cursorBlob.style.height = '70px';
    cursorBlob.style.backgroundColor = 'rgba(0, 71, 65, 0.08)';
    cursorBlob.style.borderColor = 'rgba(0, 71, 65, 0.3)';
  }
});

document.body.addEventListener('mouseout', (e) => {
  if (e.target.closest(interactiveSelectors)) {
    cursorBlob.style.width = '40px';
    cursorBlob.style.height = '40px';
    cursorBlob.style.backgroundColor = 'rgba(0, 71, 65, 0.03)';
    cursorBlob.style.borderColor = 'rgba(0, 71, 65, 0.1)';
  }
});

// 3. Ambient Particle Background Canvas
const ambientCanvas = document.getElementById('ambient-canvas');
if (ambientCanvas) {
  const ctx = ambientCanvas.getContext('2d');
  let particles = [];
  
  const resizeCanvas = () => {
    ambientCanvas.width = window.innerWidth;
    ambientCanvas.height = window.innerHeight;
  };
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  class Particle {
    constructor() {
      this.x = Math.random() * ambientCanvas.width;
      this.y = Math.random() * ambientCanvas.height;
      this.radius = Math.random() * 2 + 1;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = (Math.random() - 0.5) * 0.3;
      this.alpha = Math.random() * 0.5 + 0.1;
    }
    
    update() {
      this.x += this.vx;
      this.y += this.vy;
      
      if (this.x < 0 || this.x > ambientCanvas.width) this.vx *= -1;
      if (this.y < 0 || this.y > ambientCanvas.height) this.vy *= -1;
    }
    
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      
      const isDark = document.documentElement.classList.contains('dark-theme');
      ctx.fillStyle = isDark ? `rgba(240, 237, 228, ${this.alpha})` : `rgba(0, 71, 65, ${this.alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < 45; i++) {
    particles.push(new Particle());
  }

  const animateAmbient = () => {
    ctx.clearRect(0, 0, ambientCanvas.width, ambientCanvas.height);
    
    const isDark = document.documentElement.classList.contains('dark-theme');
    
    // Draw very soft ambient background gradients
    const grad = ctx.createRadialGradient(
      ambientCanvas.width * 0.8, ambientCanvas.height * 0.2, 50,
      ambientCanvas.width * 0.7, ambientCanvas.height * 0.3, ambientCanvas.width
    );
    
    if (isDark) {
      grad.addColorStop(0, '#003a35');
      grad.addColorStop(1, '#001a18');
    } else {
      grad.addColorStop(0, '#f2efe7');
      grad.addColorStop(1, '#e5e1d5');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, ambientCanvas.width, ambientCanvas.height);

    particles.forEach(p => {
      p.update();
      p.draw();
    });
    
    // Draw links between nearby particles
    ctx.strokeStyle = isDark ? 'rgba(240, 237, 228, 0.03)' : 'rgba(0, 71, 65, 0.03)';
    ctx.lineWidth = 0.5;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    
    requestAnimationFrame(animateAmbient);
  };
  animateAmbient();
}

// 4. Hero Section Typography Reveal Loop
const tickerRoles = [
  "SYSTEMS ENGINEERING",
  "DEVSECOPS ENGINEERING",
  "PLATFORM ORCHESTRATION",
  "INFRASTRUCTURE AS CODE"
];
let currentTickerIndex = 0;
const tickerTextElement = document.getElementById('ticker-text');

function rotateTickerText() {
  if (!tickerTextElement) return;
  
  gsap.to(tickerTextElement, {
    y: -30,
    opacity: 0,
    duration: 0.4,
    ease: 'power2.in',
    onComplete: () => {
      currentTickerIndex = (currentTickerIndex + 1) % tickerRoles.length;
      tickerTextElement.innerHTML = `<span>${tickerRoles[currentTickerIndex]}</span>`;
      gsap.set(tickerTextElement, { y: 30 });
      gsap.to(tickerTextElement, {
        y: 0,
        opacity: 1,
        duration: 0.5,
        ease: 'power2.out'
      });
    }
  });
}
setInterval(rotateTickerText, 3500);

// Hero Entrance Animations
function triggerHeroAnimations() {
  gsap.from('#hero-title', {
    y: 80,
    opacity: 0,
    duration: 1.2,
    ease: 'power4.out'
  });
  
  gsap.from('.ticker-wrapper', {
    opacity: 0,
    x: -30,
    duration: 1,
    delay: 0.4,
    ease: 'power3.out'
  });

  gsap.from('.hero-description', {
    opacity: 0,
    y: 20,
    duration: 1,
    delay: 0.6,
    ease: 'power3.out'
  });

  gsap.from('.hero-actions', {
    opacity: 0,
    y: 20,
    duration: 1,
    delay: 0.8,
    ease: 'power3.out'
  });

  gsap.from('.profile-image-slot', {
    opacity: 0,
    scale: 0.95,
    duration: 1.2,
    delay: 0.5,
    ease: 'power4.out'
  });

  gsap.from('.philosophy-card', {
    opacity: 0,
    x: 40,
    duration: 1.2,
    delay: 0.7,
    ease: 'power4.out'
  });
}

// 5. GSAP ScrollTrigger reveals for text elements and cards
gsap.utils.toArray('.reveal-words').forEach(heading => {
  gsap.from(heading, {
    scrollTrigger: {
      trigger: heading,
      start: 'top 85%'
    },
    y: 50,
    opacity: 0,
    duration: 1,
    ease: 'power3.out'
  });
});

gsap.utils.toArray('.reveal-fade-up').forEach(item => {
  gsap.from(item, {
    scrollTrigger: {
      trigger: item,
      start: 'top 85%'
    },
    y: 60,
    opacity: 0,
    duration: 0.8,
    ease: 'power2.out'
  });
});

// Dynamic stat counter trigger
const statNumbers = document.querySelectorAll('.stat-number');
statNumbers.forEach(stat => {
  const target = parseInt(stat.getAttribute('data-target'), 10);
  
  ScrollTrigger.create({
    trigger: stat,
    start: 'top 90%',
    onEnter: () => {
      let currentVal = 0;
      const step = target / 50;
      const countInterval = setInterval(() => {
        currentVal += step;
        if (currentVal >= target) {
          stat.innerText = target + (target === 1500 ? '+' : '');
          clearInterval(countInterval);
        } else {
          stat.innerText = Math.floor(currentVal);
        }
      }, 30);
    }
  });
});

// Parallax/Tilt Cards
const tiltCards = document.querySelectorAll('[data-tilt]');
tiltCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const xPercent = (x / rect.width - 0.5) * 12; // tilt amount
    const yPercent = (y / rect.height - 0.5) * -12;
    
    gsap.to(card, {
      rotateX: yPercent,
      rotateY: xPercent,
      transformPerspective: 800,
      ease: 'power2.out',
      duration: 0.3
    });
  });
  
  card.addEventListener('mouseleave', () => {
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      ease: 'power2.out',
      duration: 0.5
    });
  });
});

// Project Tab Switcher
function switchProjTab(btn, paneId) {
  const container = btn.closest('.project-card');
  const buttons = container.querySelectorAll('.project-tab-btn');
  const panes = container.querySelectorAll('.project-tab-pane');
  
  buttons.forEach(b => b.classList.remove('active'));
  panes.forEach(p => p.classList.remove('active'));
  
  btn.classList.add('active');
  const activePane = container.querySelector(`#${paneId}`);
  if (activePane) activePane.classList.add('active');
}

// 6. Secret Developer Terminal Mode Overlay
function toggleTerminal() {
  const modal = document.getElementById('terminal-modal');
  modal.classList.toggle('active');
  
  if (modal.classList.contains('active')) {
    setTimeout(() => {
      document.getElementById('terminal-input').focus();
    }, 200);
  }
}

// Listen to escape key/tilde for prompt toggles
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' || e.key === '`') {
    e.preventDefault();
    toggleTerminal();
  }
  
  // Konami Code listener
  if (e.key === konamiCode[konamiPosition]) {
    konamiPosition++;
    if (konamiPosition === konamiCode.length) {
      activateEasterEgg();
      konamiPosition = 0;
    }
  } else {
    konamiPosition = 0;
  }
});

function activateEasterEgg() {
  triggerToast("System Hack Mode Activated!");
  // Change canvas styles dynamically
  gsap.to('.ambient-canvas', {
    background: 'radial-gradient(circle at 50% 50%, #001210 0%, #000000 100%)',
    duration: 1.5
  });
  toggleTerminal();
  
  const history = document.getElementById('terminal-history');
  const line = document.createElement('div');
  line.className = 'terminal-line result-success';
  line.innerText = `>>> DECLASSIFIED DEVSECOPS LOGS LOADED. SYSTEM SECURITY OVERRIDDEN!`;
  history.appendChild(line);
}

// Terminal Commands Parser
const terminalInput = document.getElementById('terminal-input');
const terminalHistory = document.getElementById('terminal-history');

if (terminalInput) {
  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const command = terminalInput.value.trim().toLowerCase();
      terminalInput.value = '';
      
      // Echo command
      const echoLine = document.createElement('div');
      echoLine.className = 'terminal-line command-echo';
      echoLine.innerText = `jeev@cloud-core:~$ ${command}`;
      terminalHistory.appendChild(echoLine);
      
      processCommand(command);
      
      // Scroll to bottom
      const body = document.getElementById('terminal-body');
      if (body) body.scrollTop = body.scrollHeight;
    }
  });
}

function processCommand(cmd) {
  const line = document.createElement('div');
  line.className = 'terminal-line';
  
  switch(cmd) {
    case 'help':
      line.innerHTML = `Available Commands:<br>
      - <span class="term-highlight">about</span> : Learn about Jeev's background<br>
      - <span class="term-highlight">projects</span> : Prints cloud systems projects portfolio<br>
      - <span class="term-highlight">skills</span> : Lists core technical stack<br>
      - <span class="term-highlight">neofetch</span> : Prints developer instance parameters<br>
      - <span class="term-highlight">ascii</span> : Displays ASCII Architecture Diagram<br>
      - <span class="term-highlight">matrix</span> : Starts dropping green hacker telemetry<br>
      - <span class="term-highlight">clear</span> : Wipes command logs`;
      break;
    case 'about':
      line.innerText = `Jeev is a Systems Engineer focused on high-availability deployments, containerized architectures, and infrastructure automation from first principles. Core focus: Networking, Linux, SRE logs.`;
      break;
    case 'projects':
      line.innerText = `Recent deployments:\n1. AI Root Cause Analyzer (Anomaly Telemetry logs)\n2. DevSecOps auditing pipeline\n3. Multi-tier AWS Terraform deployment`;
      break;
    case 'skills':
      line.innerText = `Cloud: AWS, S3, IAM, CloudWatch\nDevOps: Docker, Compose, Terraform, GitHub Actions\nSystems: Linux, Networking (TCP/IP, HTTP/HTTPS, DNS), Bash`;
      break;
    case 'neofetch':
      line.innerHTML = `<span class="term-highlight">OS</span>: Linux (Ubuntu Core Server v22.04 LTS)<br>
      <span class="term-highlight">CPU</span>: AWS t3.medium Hyper-V node v2.0<br>
      <span class="term-highlight">RAM</span>: 4096MB virtual container namespace allocation<br>
      <span class="term-highlight">Shell</span>: bash (Git Actions Runner CLI)<br>
      <span class="term-highlight">Active Connections</span>: 1 Gateway, 2 App Subnets, 1 telemetry endpoint`;
      break;
    case 'ascii':
      line.innerText = `
        [CLIENT] ---> [HTTPS/SSL GATEWAY]
                             |
                      [NGINX BALANCER]
                       /            \\
             [SUBNET ALPHA]      [SUBNET BETA]
             (Docker App)       (Docker Replica)
                   \\                /
                 [SECURE S3 STORAGE VAULT]
                 (KMS encrypted / IAM blocked)
      `;
      break;
    case 'matrix':
      line.className = 'terminal-line result-success';
      line.innerText = `01001001 00100000 01100010 01110101 01101001 01101100 01100100 00100000 01110011 01111001 01110011 01111001 01110011 01110100 01100101 01101101 01110011 00101110\nInitializing matrix core metrics loop...\nLoading secure DevSecOps pipelines... Done.`;
      break;
    case 'clear':
      terminalHistory.innerHTML = '';
      return;
    case '':
      return;
    default:
      line.className = 'terminal-line result-error';
      line.innerText = `command not found: '${cmd}'. Type 'help' for command directory list.`;
  }
  
  terminalHistory.appendChild(line);
}

// 7. Toast Notification Handler
function triggerToast(msg) {
  const toast = document.getElementById('toast-notify');
  const toastMsg = document.getElementById('toast-message');
  
  if (toast && toastMsg) {
    toastMsg.innerText = msg;
    toast.classList.add('active');
    
    setTimeout(() => {
      toast.classList.remove('active');
    }, 4000);
  }
}

function triggerDemoToast(e) {
  e.preventDefault();
  triggerToast("Demo node hosting initializing... Redirecting cloud instance simulation.");
}

function triggerResumeToast(e) {
  e.preventDefault();
  triggerToast("Downloading Jeev_Cloud_Resume.pdf secure artifact...");
}

// Contact Form submission simulate
function handleFormSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('form-name').value;
  const email = document.getElementById('form-email').value;
  
  triggerToast(`Deploying webhook packet... Transmission from ${name} success!`);
  
  // Clear inputs
  document.getElementById('contact-form').reset();
}
