/**
 * FOR MY PRINCESS MANMONY - INTERACTIVE ROMANTIC ENGINE
 * Multi-Stage Personalized Love Letter & Birthday Experience
 * Aesthetic: Apple-Native Polish, Fluid Spring Physics, Lana Del Rey Soundtrack
 */

(function () {
  'use strict';

  // ---------------- Configuration & State ----------------
  const CORRECT_PASSWORDS = [
    '5/12/2006',
    '05/12/2006',
    '5-12-2006',
    '05-12-2006',
    '5.12.2006',
    '05.12.2006'
  ];

  let currentStage = 1;
  let isEnvelopeOpened = false;
  let isTyping = false;
  let activeTypeTimeout = null;
  let isAudioStarted = false;

  // DOM Elements - Loading & Cinematic Overlays
  const loadingScreen = document.getElementById('loading-screen');
  const cinematicOverlay = document.getElementById('cinematic-overlay');

  // DOM Elements - Stages
  const stage1 = document.getElementById('stage-1');
  const stage3 = document.getElementById('stage-3');
  const stage4 = document.getElementById('stage-4');
  const stageMemories = document.getElementById('stage-memories');
  const stageHacker = document.getElementById('stage-hacker');
  const stage5 = document.getElementById('stage-5');

  // Stage 1 & 2 Elements
  const envelope = document.getElementById('envelope');
  const waxSeal = document.getElementById('wax-seal');
  const passwordInput = document.getElementById('password-input');
  const passwordForm = document.getElementById('password-form');
  const togglePwdBtn = document.getElementById('toggle-pwd-btn');
  const errorMessage = document.getElementById('error-message');
  const passwordCard = document.getElementById('password-card');

  // Stage 3 Elements (The Birthday Letter)
  const letterCard = document.getElementById('romantic-letter-card');
  const typewriterLine1 = document.getElementById('typewriter-line-1');
  const typewriterLine2 = document.getElementById('typewriter-line-2');
  const typewriterLine3 = document.getElementById('typewriter-line-3');
  const typewriterCursor1 = document.getElementById('typewriter-cursor-1');
  const letterSignature = document.getElementById('letter-signature');

  // Stage 4 Elements (One More Surprise)
  const surpriseLoveCard = document.getElementById('surprise-love-card');
  const surpriseLine1 = document.getElementById('surprise-line-1');
  const surpriseLine2 = document.getElementById('surprise-line-2');
  const surpriseLine3 = document.getElementById('surprise-line-3');
  const typewriterCursor2 = document.getElementById('typewriter-cursor-2');
  const stage4Action = document.getElementById('stage-4-action');
  const toMemoriesBtn = document.getElementById('to-memories-btn');

  // Stage Memories Elements (Our Little Memories)
  const toFinalBtn = document.getElementById('to-final-btn') || document.getElementById('to-hacker-btn');
  const memoryCards = document.querySelectorAll('.memory-card');

  // Stage Hacker / LED Wall Elements
  const ledCanvas = document.getElementById('led-canvas') || document.getElementById('hacker-canvas');
  const ledWishCardBtn = document.getElementById('led-wish-card-btn');
  const backToLedBtn = document.getElementById('back-to-led-btn');

  // Music Widget & Canvas
  const musicBtn = document.getElementById('music-btn');
  const musicLabel = document.getElementById('music-label');
  const birthdayAudio = document.getElementById('birthdayAudio');
  const canvas = document.getElementById('ambient-canvas');
  const ctx = canvas.getContext('2d');

  // ---------------- 1. LOADING SCREEN TRANSITION ----------------
  function hideLoader() {
    if (loadingScreen && loadingScreen.style.display !== 'none') {
      loadingScreen.classList.add('fade-out');
      setTimeout(() => {
        loadingScreen.style.display = 'none';
      }, 700);
    }
  }

  function initLoadingScreen() {
    setTimeout(hideLoader, 1600);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLoadingScreen);
  } else {
    initLoadingScreen();
  }

  // Safety fallbacks: hide loader on window load or tap
  window.addEventListener('load', () => {
    setTimeout(hideLoader, 600);
  });
  if (loadingScreen) {
    loadingScreen.addEventListener('click', hideLoader);
  }

  // ---------------- 2. MUSIC SYSTEM (Cinnamon Girl by Lana Del Rey) ----------------
  function startSoundtrack() {
    if (!birthdayAudio) return;

    // Gentle romantic volume level by default (0.6)
    birthdayAudio.volume = 0.6;
    birthdayAudio.muted = false;

    const playPromise = birthdayAudio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          isAudioStarted = true;
          musicBtn.classList.add('playing');
          musicBtn.classList.remove('muted');
          musicBtn.setAttribute('aria-pressed', 'true');
          musicBtn.setAttribute('title', 'Mute music');
          if (musicLabel) musicLabel.textContent = 'Cinnamon Girl 🎵';
        })
        .catch((err) => {
          console.warn('Audio play waiting for interaction:', err);
        });
    }
  }

  // Floating music control: Mute or Unmute the music
  function toggleMute() {
    if (!birthdayAudio) return;

    if (birthdayAudio.paused) {
      birthdayAudio.muted = false;
      birthdayAudio.play().then(() => {
        isAudioStarted = true;
        musicBtn.classList.add('playing');
        musicBtn.classList.remove('muted');
        musicBtn.setAttribute('aria-pressed', 'true');
        musicBtn.setAttribute('title', 'Mute music');
      }).catch(err => console.warn(err));
      return;
    }

    if (birthdayAudio.muted) {
      birthdayAudio.muted = false;
      musicBtn.classList.remove('muted');
      musicBtn.classList.add('playing');
      musicBtn.setAttribute('aria-pressed', 'true');
      musicBtn.setAttribute('title', 'Mute music');
    } else {
      birthdayAudio.muted = true;
      musicBtn.classList.add('muted');
      musicBtn.classList.remove('playing');
      musicBtn.setAttribute('aria-pressed', 'false');
      musicBtn.setAttribute('title', 'Unmute music');
    }
  }

  musicBtn.addEventListener('click', toggleMute);

  // ---------------- 3. iOS SF-Style Eye Peek Password Toggle ----------------
  togglePwdBtn.addEventListener('click', () => {
    const eyeIcon = document.getElementById('eye-icon');
    if (passwordInput.type === 'password') {
      passwordInput.type = 'text';
      if (eyeIcon) {
        eyeIcon.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>';
      }
    } else {
      passwordInput.type = 'password';
      if (eyeIcon) {
        eyeIcon.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>';
      }
    }
  });

  // ---------------- 4. Ambient Particle System ----------------
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const ambientParticles = [];
  const TOTAL_AMBIENT = 40;
  let isStage5Celebration = false;

  class AmbientParticle {
    constructor(isBurst = false, x = null, y = null) {
      this.reset(isBurst, x, y);
    }

    reset(isBurst = false, x = null, y = null) {
      this.type = Math.random() < 0.5 ? 'heart' : Math.random() < 0.8 ? 'petal' : 'sparkle';
      this.x = x !== null ? x : Math.random() * width;
      this.y = y !== null ? y : (isBurst ? y : height + Math.random() * 80);

      this.size = Math.random() * 14 + 10;
      const speedMultiplier = isStage5Celebration ? 1.4 : 1.0;
      this.speedY = isBurst ? (Math.random() - 0.5) * 6 : -(Math.random() * 0.9 + 0.4) * speedMultiplier;
      this.speedX = isBurst ? (Math.random() - 0.5) * 6 : (Math.random() - 0.5) * 0.8;

      this.angle = Math.random() * Math.PI * 2;
      this.angleSpeed = (Math.random() - 0.5) * 0.035;
      this.opacity = isBurst ? 1 : Math.random() * 0.45 + 0.35;
      this.fadeSpeed = isBurst ? Math.random() * 0.02 + 0.015 : 0;
      this.color = Math.random() < 0.55 ? 'rgba(255, 117, 143,' : 'rgba(232, 180, 184,';
      this.isBurst = isBurst;
    }

    update() {
      this.y += this.speedY;
      this.x += this.speedX + Math.sin(this.angle) * 0.6;
      this.angle += this.angleSpeed;

      if (this.isBurst) {
        this.opacity -= this.fadeSpeed;
        return this.opacity > 0;
      } else {
        if (this.y < -40) {
          this.reset(false);
        }
        return true;
      }
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.angle);
      ctx.globalAlpha = Math.max(0, this.opacity);

      if (this.type === 'heart') {
        ctx.fillStyle = `${this.color} ${this.opacity})`;
        ctx.beginPath();
        const topCurveHeight = this.size * 0.3;
        ctx.moveTo(0, topCurveHeight);
        ctx.bezierCurveTo(0, 0, -this.size / 2, 0, -this.size / 2, topCurveHeight);
        ctx.bezierCurveTo(-this.size / 2, (this.size + topCurveHeight) / 2, 0, this.size, 0, this.size);
        ctx.bezierCurveTo(0, this.size, this.size / 2, (this.size + topCurveHeight) / 2, this.size / 2, topCurveHeight);
        ctx.bezierCurveTo(this.size / 2, 0, 0, 0, 0, topCurveHeight);
        ctx.closePath();
        ctx.fill();
      } else if (this.type === 'petal') {
        ctx.fillStyle = `rgba(255, 143, 163, ${this.opacity * 0.85})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size * 0.45, this.size * 0.8, Math.PI / 4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = `rgba(245, 208, 160, ${this.opacity * 0.9})`;
        const spikes = 4;
        const outerRadius = this.size * 0.6;
        const innerRadius = this.size * 0.2;
        ctx.beginPath();
        for (let i = 0; i < spikes * 2; i++) {
          const r = i % 2 === 0 ? outerRadius : innerRadius;
          const a = (i * Math.PI) / spikes;
          ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
      }

      ctx.restore();
    }
  }

  for (let i = 0; i < TOTAL_AMBIENT; i++) {
    const p = new AmbientParticle();
    p.y = Math.random() * height;
    ambientParticles.push(p);
  }

  function spawnBurstAt(x, y, count = 20) {
    for (let i = 0; i < count; i++) {
      ambientParticles.push(new AmbientParticle(true, x, y));
    }
  }

  function animateAmbient() {
    ctx.clearRect(0, 0, width, height);

    for (let i = ambientParticles.length - 1; i >= 0; i--) {
      const p = ambientParticles[i];
      const isAlive = p.update();
      if (isAlive) {
        p.draw();
      } else {
        ambientParticles.splice(i, 1);
      }
    }

    requestAnimationFrame(animateAmbient);
  }
  requestAnimationFrame(animateAmbient);

  // Soft touch heart sparkles
  window.addEventListener('pointerdown', (e) => {
    if (e.target.tagName !== 'BUTTON' && e.target.tagName !== 'INPUT') {
      spawnBurstAt(e.clientX, e.clientY, 8);
    }
  });

  // ---------------- Stage Transition Helper ----------------
  function transitionStage(hideEl, showEl, callback) {
    hideEl.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    hideEl.style.opacity = '0';
    hideEl.style.transform = 'scale(0.96) translateY(-10px)';

    setTimeout(() => {
      hideEl.classList.remove('active');
      hideEl.classList.add('hidden');
      hideEl.style.opacity = '';
      hideEl.style.transform = '';

      showEl.classList.remove('hidden');
      showEl.classList.add('active');

      window.scrollTo({ top: 0, behavior: 'smooth' });

      if (callback) callback();
    }, 600);
  }

  // ---------------- STAGE 1 & 2: Password Validation & Cinematic Envelope ----------------
  function validatePassword() {
    const entered = (passwordInput.value || '').trim();
    if (!entered) return;

    if (CORRECT_PASSWORDS.includes(entered)) {
      handleSuccessUnlock();
    } else {
      handleIncorrectPassword();
    }
  }

  function handleIncorrectPassword() {
    errorMessage.classList.add('visible');
    passwordCard.classList.remove('shake');
    void passwordCard.offsetWidth;
    passwordCard.classList.add('shake');
    passwordInput.focus();

    const rect = passwordCard.getBoundingClientRect();
    spawnBurstAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 6);
  }

  passwordForm.addEventListener('submit', (e) => {
    e.preventDefault();
    validatePassword();
  });

  passwordInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      validatePassword();
    } else {
      if (errorMessage.classList.contains('visible')) {
        errorMessage.classList.remove('visible');
      }
    }
  });

  // Clicking wax seal prompts input or validates
  waxSeal.addEventListener('click', () => {
    if (!isEnvelopeOpened) {
      if (passwordInput.value) {
        validatePassword();
      } else {
        passwordInput.focus();
        spawnBurstAt(window.innerWidth / 2, window.innerHeight * 0.38, 8);
      }
    }
  });

  // 3. CINEMATIC ENVELOPE OPENING
  function handleSuccessUnlock() {
    if (isEnvelopeOpened) return;
    isEnvelopeOpened = true;
    currentStage = 2;

    errorMessage.classList.remove('visible');
    passwordInput.blur();

    // 1. Gently blur and dim the background
    if (cinematicOverlay) {
      cinematicOverlay.classList.add('active');
    }

    // 2. Start Cinnamon Girl by Lana Del Rey immediately at this moment
    startSoundtrack();

    // 3. Make the envelope glow softly & gently shake
    envelope.classList.add('cinematic-glow', 'gentle-shake');

    // 4. Animate the heart seal
    waxSeal.classList.add('glowing');

    const envRect = envelope.getBoundingClientRect();
    const centerX = envRect.left + envRect.width / 2;
    const centerY = envRect.top + envRect.height / 2;
    spawnBurstAt(centerX, centerY, 20);

    // Fade out password card
    passwordCard.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    passwordCard.style.opacity = '0';
    passwordCard.style.transform = 'scale(0.9) translateY(20px)';

    // 5. Open the envelope slowly and realistically
    setTimeout(() => {
      envelope.classList.remove('gentle-shake');
      envelope.classList.add('opening');
      spawnBurstAt(centerX, centerY, 35);

      // 6. Transition smoothly into the birthday letter
      setTimeout(() => {
        if (cinematicOverlay) {
          cinematicOverlay.classList.remove('active');
        }
        transitionStage(stage1, stage3, () => {
          currentStage = 3;
          spawnBurstAt(window.innerWidth * 0.5, window.innerHeight * 0.3, 22);
          startStage3Typewriter();
        });
      }, 1400);

    }, 700);
  }

  // ---------------- 4. BIRTHDAY LETTER & ROSE GOLD NAME ----------------
  const STAGE_3_TOKENS_LINE_1 = [
    { text: "Happy birthday " },
    { text: "Manmony", className: "rose-gold-name" },
    { text: " ❤️" }
  ];
  const STAGE_3_LINE_2 = "I wish you a long life with me in happiness.";
  const STAGE_3_LINE_3 = "I love you so much, my princess. 💗";

  function startStage3Typewriter() {
    if (isTyping) return;
    isTyping = true;

    typewriterLine1.innerHTML = '';
    typewriterLine2.innerHTML = '';
    typewriterLine3.innerHTML = '';
    typewriterCursor1.classList.remove('finished');
    letterSignature.classList.remove('visible');

    // Type Line 1 with Rose Gold "Manmony"
    typeTokens(STAGE_3_TOKENS_LINE_1, typewriterLine1, typewriterCursor1, 65, () => {
      activeTypeTimeout = setTimeout(() => {
        // Type Line 2
        typeText(STAGE_3_LINE_2, typewriterLine2, typewriterCursor1, 45, () => {
          activeTypeTimeout = setTimeout(() => {
            // Type Line 3
            typeText(STAGE_3_LINE_3, typewriterLine3, typewriterCursor1, 55, () => {
              activeTypeTimeout = setTimeout(() => {
                typewriterCursor1.classList.add('finished');
                isTyping = false;

                // Reveal elegant signature
                letterSignature.classList.remove('hidden');
                letterSignature.classList.add('visible');
                spawnBurstAt(window.innerWidth / 2, window.innerHeight * 0.72, 16);

                // Auto-transition to Stage 4 after message is read (2.2 seconds pause)
                activeTypeTimeout = setTimeout(() => {
                  transitionStage(stage3, stage4, () => {
                    currentStage = 4;
                    spawnBurstAt(window.innerWidth * 0.5, window.innerHeight * 0.35, 20);
                    startStage4Typewriter();
                  });
                }, 2200);
              }, 400);
            });
          }, 450);
        });
      }, 400);
    });
  }

  // Tokenized Typewriter for formatted text (Rose Gold Name)
  function typeTokens(tokens, targetElement, cursorElement, speed, onComplete) {
    let tokenIdx = 0;
    let charIdx = 0;
    let currentSpan = null;

    targetElement.appendChild(cursorElement);

    function nextTokenChar() {
      if (!isTyping) return;
      if (tokenIdx >= tokens.length) {
        if (onComplete) onComplete();
        return;
      }

      const token = tokens[tokenIdx];
      if (charIdx === 0) {
        if (token.className) {
          currentSpan = document.createElement('span');
          currentSpan.className = token.className;
          targetElement.insertBefore(currentSpan, cursorElement);
        } else {
          currentSpan = null;
        }
      }

      const chars = Array.from(token.text);
      if (charIdx < chars.length) {
        const textNode = document.createTextNode(chars[charIdx]);
        if (currentSpan) {
          currentSpan.appendChild(textNode);
        } else {
          targetElement.insertBefore(textNode, cursorElement);
        }
        charIdx++;
        const c = chars[charIdx - 1];
        const extraDelay = (c === ',' || c === '.') ? 200 : 0;
        activeTypeTimeout = setTimeout(nextTokenChar, speed + extraDelay);
      } else {
        tokenIdx++;
        charIdx = 0;
        activeTypeTimeout = setTimeout(nextTokenChar, 80);
      }
    }

    nextTokenChar();
  }

  // Plain Text Typewriter
  function typeText(text, targetElement, cursorElement, speed, onComplete) {
    let index = 0;
    const chars = Array.from(text);

    targetElement.appendChild(cursorElement);

    function nextChar() {
      if (!isTyping) return;

      if (index < chars.length) {
        const textNode = document.createTextNode(chars[index]);
        targetElement.insertBefore(textNode, cursorElement);
        index++;

        const currentChar = chars[index - 1];
        const extraDelay = (currentChar === ',' || currentChar === '.') ? 220 : 0;

        activeTypeTimeout = setTimeout(nextChar, speed + extraDelay);
      } else {
        if (onComplete) onComplete();
      }
    }

    nextChar();
  }

  // Allow clicking letter to instant complete typing
  letterCard.addEventListener('click', () => {
    if (isTyping && currentStage === 3) {
      isTyping = false;
      if (activeTypeTimeout) {
        clearTimeout(activeTypeTimeout);
        activeTypeTimeout = null;
      }
      typewriterLine1.innerHTML = 'Happy birthday <span class="rose-gold-name">Manmony</span> ❤️';
      typewriterLine2.textContent = STAGE_3_LINE_2;
      typewriterLine3.textContent = STAGE_3_LINE_3;
      typewriterCursor1.classList.add('finished');
      letterSignature.classList.remove('hidden');
      letterSignature.classList.add('visible');
      spawnBurstAt(window.innerWidth / 2, window.innerHeight * 0.5, 15);

      // Auto-transition to Stage 4 after reading pause
      setTimeout(() => {
        transitionStage(stage3, stage4, () => {
          currentStage = 4;
          spawnBurstAt(window.innerWidth * 0.5, window.innerHeight * 0.35, 20);
          startStage4Typewriter();
        });
      }, 2200);
    }
  });

  // ---------------- 5. ONE MORE SURPRISE TYPEWRITER ----------------
  const STAGE_4_LINE_1 = "You are my favorite person, my sweetest blessing, and the most beautiful part of my life.";
  const STAGE_4_LINE_2 = "I hope every birthday of yours is as special as you are to me.";
  const STAGE_4_LINE_3 = "I wish I could make every moment of your life as beautiful as you make mine. ❤️";

  function startStage4Typewriter() {
    if (isTyping) return;
    isTyping = true;

    surpriseLine1.innerHTML = '';
    surpriseLine2.innerHTML = '';
    surpriseLine3.innerHTML = '';
    typewriterCursor2.classList.remove('finished');
    stage4Action.classList.remove('visible');
    stage4Action.classList.add('hidden');

    typeText(STAGE_4_LINE_1, surpriseLine1, typewriterCursor2, 45, () => {
      activeTypeTimeout = setTimeout(() => {
        typeText(STAGE_4_LINE_2, surpriseLine2, typewriterCursor2, 45, () => {
          activeTypeTimeout = setTimeout(() => {
            typeText(STAGE_4_LINE_3, surpriseLine3, typewriterCursor2, 50, () => {
              activeTypeTimeout = setTimeout(() => {
                typewriterCursor2.classList.add('finished');
                isTyping = false;

                // Reveal Action Button to Memories Scene: "Open your gift 🎁"
                stage4Action.classList.remove('hidden');
                void stage4Action.offsetWidth;
                stage4Action.classList.add('visible');
                spawnBurstAt(window.innerWidth / 2, window.innerHeight * 0.75, 20);
              }, 400);
            });
          }, 450);
        });
      }, 400);
    });
  }

  // Allow clicking surprise card to instant complete typing
  surpriseLoveCard.addEventListener('click', () => {
    if (isTyping && currentStage === 4) {
      isTyping = false;
      if (activeTypeTimeout) {
        clearTimeout(activeTypeTimeout);
        activeTypeTimeout = null;
      }
      surpriseLine1.textContent = STAGE_4_LINE_1;
      surpriseLine2.textContent = STAGE_4_LINE_2;
      surpriseLine3.textContent = STAGE_4_LINE_3;
      typewriterCursor2.classList.add('finished');
      stage4Action.classList.remove('hidden');
      stage4Action.classList.add('visible');
      spawnBurstAt(window.innerWidth / 2, window.innerHeight * 0.5, 15);
    }
  });

  // ---------------- 6. ADVANCE TO PHOTO MEMORIES SECTION ----------------
  toMemoriesBtn.addEventListener('click', () => {
    transitionStage(stage4, stageMemories, () => {
      currentStage = 'memories';
      spawnBurstAt(window.innerWidth * 0.5, window.innerHeight * 0.3, 25);
      initMemoriesReveal();
    });
  });

  function initMemoriesReveal() {
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('revealed');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );
      memoryCards.forEach((card) => observer.observe(card));
    }

    // Gentle stagger reveal for visible cards upon entering
    setTimeout(() => {
      memoryCards.forEach((card, idx) => {
        setTimeout(() => {
          card.classList.add('revealed');
        }, idx * 260);
      });
    }, 200);
  }

  // ---------------- 7. ADVANCE TO FULL-SCREEN LED LETTER WALL ----------------
  if (toFinalBtn) {
    toFinalBtn.addEventListener('click', () => {
      transitionStage(stageMemories, stageHacker, () => {
        currentStage = 'led-wall';
        spawnBurstAt(window.innerWidth * 0.5, window.innerHeight * 0.35, 25);
        initLedLetterWall();
      });
    });
  }

  // Navigation between LED Wall and Final Wish Card
  if (ledWishCardBtn) {
    ledWishCardBtn.addEventListener('click', () => {
      transitionStage(stageHacker, stage5, () => {
        currentStage = 5;
        document.body.classList.add('stage-5-active');
        spawnBurstAt(window.innerWidth * 0.5, window.innerHeight * 0.4, 30);
      });
    });
  }

  if (backToLedBtn) {
    backToLedBtn.addEventListener('click', () => {
      document.body.classList.remove('stage-5-active');
      transitionStage(stage5, stageHacker, () => {
        currentStage = 'led-wall';
        initLedLetterWall();
      });
    });
  }

  // =========================================================================
  // 8. FULL-SCREEN ANIMATED "LED LETTER WALL" ENGINE (VANILLA HTML5 CANVAS)
  // =========================================================================
  const LED_CONFIG = {
    // Background Grid
    bg: '#14020b',
    letters: ['H', 'A', 'P', 'Y', 'B', 'I', 'R', 'T', 'D'],
    colors: ['#7a0c35', '#b01650', '#e0326e', '#ff6fa3'],
    brightColor: '#ffd0e2',
    brightChance: 0.04,
    cellWidth: 18,
    cellHeight: 24,
    fontSize: 18,
    twinkleCountPerFrame: 5,

    // Center Text Dot Matrix
    words: ['I', 'LOVE', 'YOU', 'BABY'],
    dotColor: '#ffb8ec',
    highlightDotColor: '#ffe3f7',
    glowColor: '#ff2a75',
    maxWordHeightRatio: 0.35, // ~35% of screen height
    maxWordWidthRatio: 0.85,  // must fit within 85% of screen width

    // Timings in Seconds (assemble 0.6s, hold 1.5s, scatter 0.6s)
    assembleDuration: 0.6,
    holdDuration: 1.5,
    scatterDuration: 0.6,

    // Ambient floating particles
    particleCount: 32
  };

  let ledAnimId = null;
  let isLedWallActive = false;
  let ledGrid = [];
  let ledCols = 0;
  let ledRows = 0;
  let ledBgCanvas = null;
  let ledBgCtx = null;
  let ledAmbientParticles = [];
  let ledCurrentWordIdx = 0;
  let ledWordStartTime = 0;
  let ledCurrentDots = [];
  let ledDpr = 1;

  // Rasterize a word on an offscreen canvas and sample pixel dots
  function rasterizeWordToDots(word) {
    const offscreen = document.createElement('canvas');
    const offCtx = offscreen.getContext('2d');
    const screenW = window.innerWidth;
    const screenH = window.innerHeight;

    // Target dimensions based on CONFIG limits
    const maxH = screenH * LED_CONFIG.maxWordHeightRatio;
    const maxW = screenW * LED_CONFIG.maxWordWidthRatio;

    // Calculate optimal font size starting from target height
    let fontSize = Math.floor(maxH * 0.95);
    offCtx.font = `900 ${fontSize}px "Plus Jakarta Sans", -apple-system, sans-serif`;
    let measuredW = offCtx.measureText(word).width;

    if (measuredW > maxW) {
      fontSize = Math.floor(fontSize * (maxW / measuredW));
      offCtx.font = `900 ${fontSize}px "Plus Jakarta Sans", -apple-system, sans-serif`;
      measuredW = offCtx.measureText(word).width;
    }

    const padding = 24;
    offscreen.width = Math.ceil(measuredW) + padding * 2;
    offscreen.height = Math.ceil(fontSize * 1.25) + padding * 2;

    // Draw bold word centered
    offCtx.font = `900 ${fontSize}px "Plus Jakarta Sans", -apple-system, sans-serif`;
    offCtx.textAlign = 'center';
    offCtx.textBaseline = 'middle';
    offCtx.fillStyle = '#ffffff';
    offCtx.fillText(word, offscreen.width / 2, offscreen.height / 2);

    // Read pixel buffer
    const imgData = offCtx.getImageData(0, 0, offscreen.width, offscreen.height).data;
    const dots = [];

    // Dense matrix sampling: spacing 5px on mobile, 6px on desktop
    const isMobile = screenW < 600;
    const step = isMobile ? 5 : 6;
    const dotRadius = isMobile ? 2.2 : 2.7;

    const startX = (screenW - offscreen.width) / 2;
    const startY = (screenH - offscreen.height) / 2;

    for (let py = 0; py < offscreen.height; py += step) {
      for (let px = 0; px < offscreen.width; px += step) {
        const pixelIdx = (py * offscreen.width + px) * 4;
        const alpha = imgData[pixelIdx + 3];

        if (alpha > 120) {
          const targetX = startX + px;
          const targetY = startY + py;

          // Random angle and distance for smooth fly-in assembly
          const angleIn = Math.random() * Math.PI * 2;
          const distIn = 250 + Math.random() * Math.max(screenW, screenH) * 0.7;
          const originX = targetX + Math.cos(angleIn) * distIn;
          const originY = targetY + Math.sin(angleIn) * distIn;

          // Random angle and distance for outward scatter
          const angleOut = Math.random() * Math.PI * 2;
          const distOut = 300 + Math.random() * Math.max(screenW, screenH) * 0.8;
          const scatterX = targetX + Math.cos(angleOut) * distOut;
          const scatterY = targetY + Math.sin(angleOut) * distOut;

          dots.push({
            targetX,
            targetY,
            originX,
            originY,
            scatterX,
            scatterY,
            radius: dotRadius,
            isHighlight: Math.random() < 0.22, // 22% luminous highlight
            delay: Math.random() * 0.12,        // soft stagger during assemble
            scatterDelay: Math.random() * 0.12  // soft stagger during scatter
          });
        }
      }
    }

    return dots;
  }

  function initLedLetterWall() {
    if (!ledCanvas) return;
    isLedWallActive = true;
    const ctx = ledCanvas.getContext('2d');

    // Build/resize Canvas & DPR
    function handleResize() {
      ledDpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;

      ledCanvas.width = Math.floor(w * ledDpr);
      ledCanvas.height = Math.floor(h * ledDpr);
      ledCanvas.style.width = w + 'px';
      ledCanvas.style.height = h + 'px';

      // Setup background offscreen buffer for 60fps performance
      buildBackgroundGrid(w, h);

      // Re-rasterize current word so it fits the new screen size perfectly
      ledCurrentDots = rasterizeWordToDots(LED_CONFIG.words[ledCurrentWordIdx]);
    }

    function buildBackgroundGrid(w, h) {
      ledCols = Math.ceil(w / LED_CONFIG.cellWidth);
      ledRows = Math.ceil(h / LED_CONFIG.cellHeight);

      ledBgCanvas = document.createElement('canvas');
      ledBgCanvas.width = ledCanvas.width;
      ledBgCanvas.height = ledCanvas.height;
      ledBgCtx = ledBgCanvas.getContext('2d');
      ledBgCtx.setTransform(ledDpr, 0, 0, ledDpr, 0, 0);

      ledBgCtx.fillStyle = LED_CONFIG.bg;
      ledBgCtx.fillRect(0, 0, w, h);

      ledBgCtx.font = `bold ${LED_CONFIG.fontSize}px monospace`;
      ledBgCtx.textAlign = 'center';
      ledBgCtx.textBaseline = 'middle';

      ledGrid = [];
      for (let r = 0; r < ledRows; r++) {
        ledGrid[r] = [];
        for (let c = 0; c < ledCols; c++) {
          const char = LED_CONFIG.letters[Math.floor(Math.random() * LED_CONFIG.letters.length)];
          const isBright = Math.random() < LED_CONFIG.brightChance;
          const color = isBright
            ? LED_CONFIG.brightColor
            : LED_CONFIG.colors[Math.floor(Math.random() * LED_CONFIG.colors.length)];

          ledGrid[r][c] = { char, color, isBright };

          const cx = c * LED_CONFIG.cellWidth + LED_CONFIG.cellWidth / 2;
          const cy = r * LED_CONFIG.cellHeight + LED_CONFIG.cellHeight / 2;

          ledBgCtx.fillStyle = color;
          ledBgCtx.fillText(char, cx, cy);
        }
      }
    }

    // Build ambient floating particles for LED Wall
    ledAmbientParticles = [];
    for (let i = 0; i < LED_CONFIG.particleCount; i++) {
      ledAmbientParticles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: Math.random() * 1.6 + 0.8,
        speedY: -(Math.random() * 0.4 + 0.2),
        speedX: (Math.random() - 0.5) * 0.25,
        alpha: Math.random() * 0.35 + 0.15
      });
    }

    handleResize();

    window.addEventListener('resize', () => {
      if (isLedWallActive) {
        handleResize();
      }
    });

    // Start word sequence
    ledCurrentWordIdx = 0;
    ledWordStartTime = performance.now();
    ledCurrentDots = rasterizeWordToDots(LED_CONFIG.words[0]);

    const T_ASSEMBLE = LED_CONFIG.assembleDuration; // 0.6s
    const T_HOLD = LED_CONFIG.holdDuration;         // 1.5s
    const T_SCATTER = LED_CONFIG.scatterDuration;   // 0.6s
    const T_TOTAL = T_ASSEMBLE + T_HOLD + T_SCATTER; // 2.7s

    function renderLedFrame(timestamp) {
      if (!isLedWallActive) return;

      const w = window.innerWidth;
      const h = window.innerHeight;

      // Reset transform with DPR
      ctx.setTransform(ledDpr, 0, 0, ledDpr, 0, 0);

      // 1. Soft Twinkle on Background Buffer:
      // Mutate a few random cells without re-rendering the entire canvas
      if (ledBgCtx && ledGrid.length > 0) {
        ledBgCtx.font = `bold ${LED_CONFIG.fontSize}px monospace`;
        ledBgCtx.textAlign = 'center';
        ledBgCtx.textBaseline = 'middle';

        for (let k = 0; k < LED_CONFIG.twinkleCountPerFrame; k++) {
          const r = Math.floor(Math.random() * ledRows);
          const c = Math.floor(Math.random() * ledCols);
          if (ledGrid[r] && ledGrid[r][c]) {
            const cell = ledGrid[r][c];
            // Mutate character or brightness
            cell.char = LED_CONFIG.letters[Math.floor(Math.random() * LED_CONFIG.letters.length)];
            const isBright = Math.random() < LED_CONFIG.brightChance;
            cell.color = isBright
              ? LED_CONFIG.brightColor
              : LED_CONFIG.colors[Math.floor(Math.random() * LED_CONFIG.colors.length)];

            const cx = c * LED_CONFIG.cellWidth + LED_CONFIG.cellWidth / 2;
            const cy = r * LED_CONFIG.cellHeight + LED_CONFIG.cellHeight / 2;

            // Clear cell on buffer and redraw
            ledBgCtx.fillStyle = LED_CONFIG.bg;
            ledBgCtx.fillRect(
              c * LED_CONFIG.cellWidth,
              r * LED_CONFIG.cellHeight,
              LED_CONFIG.cellWidth,
              LED_CONFIG.cellHeight
            );

            ledBgCtx.fillStyle = cell.color;
            ledBgCtx.fillText(cell.char, cx, cy);
          }
        }
      }

      // Blit pre-rendered background buffer at full hardware speed
      if (ledBgCanvas) {
        ctx.drawImage(ledBgCanvas, 0, 0, w, h);
      } else {
        ctx.fillStyle = LED_CONFIG.bg;
        ctx.fillRect(0, 0, w, h);
      }

      // 2. Render Ambient Floating Particles
      for (let i = 0; i < ledAmbientParticles.length; i++) {
        const p = ledAmbientParticles[i];
        p.y += p.speedY;
        p.x += p.speedX;
        if (p.y < -10) p.y = h + 10;
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;

        ctx.fillStyle = `rgba(255, 184, 236, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Render Center Dot-Matrix Text
      const elapsedSec = (timestamp - ledWordStartTime) / 1000;

      // Handle word lifecycle
      if (elapsedSec >= T_TOTAL) {
        // Advance to next word
        ledCurrentWordIdx = (ledCurrentWordIdx + 1) % LED_CONFIG.words.length;
        ledWordStartTime = timestamp;
        ledCurrentDots = rasterizeWordToDots(LED_CONFIG.words[ledCurrentWordIdx]);
      } else {
        // Batch draw dots with pink glow
        ctx.shadowColor = LED_CONFIG.glowColor;

        for (let i = 0; i < ledCurrentDots.length; i++) {
          const dot = ledCurrentDots[i];
          let curX = dot.targetX;
          let curY = dot.targetY;
          let alpha = 1;

          if (elapsedSec < T_ASSEMBLE) {
            // Phase 1: Assemble in (0.6s)
            const p = Math.max(0, Math.min(1, (elapsedSec - dot.delay) / (T_ASSEMBLE - dot.delay)));
            // Ease out cubic
            const ease = 1 - Math.pow(1 - p, 3);
            curX = dot.originX + (dot.targetX - dot.originX) * ease;
            curY = dot.originY + (dot.targetY - dot.originY) * ease;
            alpha = p;
          } else if (elapsedSec < T_ASSEMBLE + T_HOLD) {
            // Phase 2: Hold (1.5s) with subtle romantic breathing pulse
            const holdElapsed = elapsedSec - T_ASSEMBLE;
            const pulse = Math.sin(holdElapsed * Math.PI * 3.5) * 0.02;
            curX = dot.targetX + (dot.targetX - w / 2) * pulse;
            curY = dot.targetY + (dot.targetY - h / 2) * pulse;
            alpha = 1;
          } else {
            // Phase 3: Scatter & Fade Out (0.6s)
            const scatterElapsed = elapsedSec - (T_ASSEMBLE + T_HOLD);
            const p = Math.max(0, Math.min(1, (scatterElapsed - dot.scatterDelay) / (T_SCATTER - dot.scatterDelay)));
            // Ease in quad
            const ease = p * p;
            curX = dot.targetX + (dot.scatterX - dot.targetX) * ease;
            curY = dot.targetY + (dot.scatterY - dot.targetY) * ease;
            alpha = Math.max(0, 1 - p);
          }

          if (alpha > 0.01) {
            ctx.globalAlpha = alpha;
            ctx.shadowBlur = dot.isHighlight ? 12 : 7;
            ctx.fillStyle = dot.isHighlight ? LED_CONFIG.highlightDotColor : LED_CONFIG.dotColor;

            ctx.beginPath();
            ctx.arc(curX, curY, dot.radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
      }

      ledAnimId = requestAnimationFrame(renderLedFrame);
    }

    if (ledAnimId) cancelAnimationFrame(ledAnimId);
    ledAnimId = requestAnimationFrame(renderLedFrame);
  }

  // Allow double-click or tap on LED screen to view final wish card if desired
  stageHacker.addEventListener('dblclick', () => {
    transitionStage(stageHacker, stage5, () => {
      currentStage = 5;
      document.body.classList.add('stage-5-active');
      spawnBurstAt(window.innerWidth * 0.5, window.innerHeight * 0.4, 30);
    });
  });

  // ---------------- Prevent Accidental Reloads during Surprise ----------------
  window.addEventListener('beforeunload', (e) => {
    if (currentStage >= 2) {
      e.preventDefault();
      e.returnValue = '';
    }
  });

})();
