/**
 * ============================================================================
 * PROJECT REDLINE — DARK CINEMATIC SURVIVAL HORROR & DEVELOPER IDENTITY SUITE
 * Core Controller: Web Audio Synthesis, Boot Sequence, 7-Supercar Showroom,
 * Sound Lab Mixer, Canvas Atmospheric Particles & Interactive Dossiers
 * ============================================================================
 */

(function () {
  'use strict';

  // 1. DOM READY INITIALIZATION
  document.addEventListener('DOMContentLoaded', () => {
    initOpeningSequence();
    initHeroBackdropAnimation();
    initCustomCursor();
    initHeroCanvas();
    initRotatingHeroText();
    initNavigation();
    initAudioManager();
    initWebAudioEngine();
    initSupercarShowroom();
    initSoundLab();
    initWorkflowSequence();
    initArtLightbox();
    initGameDossiers();
    initMrNKDossierModal();
    initGarageConfigurator();
    initF1Telemetry();
    initFilters();
    initGitHubRepoFilter();
    initContactForm();
    initHUDControls();
  });

  // ==========================================================================
  // 1.5 HERO BACKDROP CROSSFADE & KEN BURNS ANIMATION
  // ==========================================================================
  function initHeroBackdropAnimation() {
    const slides = document.querySelectorAll('.hero-bg-slide');
    if (slides.length < 2) return;
    let currentSlide = 0;

    setInterval(() => {
      slides[currentSlide].classList.remove('active');
      currentSlide = (currentSlide + 1) % slides.length;
      slides[currentSlide].classList.add('active');
    }, 8000);
  }

  // ==========================================================================
  // 2. OPENING SEQUENCE — SURVIVE THE SYSTEM
  // ==========================================================================
  function initOpeningSequence() {
    const openingSeq = document.getElementById('opening-sequence');
    const skipBtn = document.getElementById('skip-boot-btn');
    const enterBtn = document.getElementById('btn-enter-system');
    const bootLines = document.querySelectorAll('.boot-line');
    const titleContainer = document.getElementById('boot-title-container');

    if (!openingSeq) return;

    if (sessionStorage.getItem('redline_boot_skipped') === 'true') {
      openingSeq.classList.add('dismissed');
      setTimeout(() => openingSeq.remove(), 800);
      return;
    }

    let lineIdx = 0;
    const showNextLine = () => {
      if (lineIdx < bootLines.length) {
        bootLines[lineIdx].classList.add('visible');
        lineIdx++;
        setTimeout(showNextLine, 650);
      } else {
        setTimeout(() => {
          if (titleContainer) {
            titleContainer.classList.add('visible');
          }
        }, 300);
      }
    };

    setTimeout(showNextLine, 400);

    const dismissSequence = () => {
      openingSeq.classList.add('dismissed');
      sessionStorage.setItem('redline_boot_skipped', 'true');
      setTimeout(() => {
        openingSeq.style.display = 'none';
      }, 850);
    };

    if (skipBtn) skipBtn.addEventListener('click', dismissSequence);
    if (enterBtn) enterBtn.addEventListener('click', dismissSequence);
  }

  // ==========================================================================
  // 3. PROCEDURAL WEB AUDIO SYNTHESIS ENGINE (100% OPT-IN)
  // ==========================================================================
  let audioCtx = null;
  let horrorDroneGain = null;
  let horrorDroneOsc1 = null;
  let horrorDroneOsc2 = null;
  let geigerInterval = null;
  let isDronePlaying = false;
  let isGeigerPlaying = false;

  function getAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  // Subtle tactile tech click sound for UI transitions
  function playTactileClick() {
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.04);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.045);
    } catch (e) {}
  }

  function initWebAudioEngine() {
    const revButtons = [
      document.getElementById('btn-garage-rev-engine'),
      document.getElementById('btn-rev-engine')
    ];

    revButtons.forEach((btn) => {
      if (btn) {
        btn.addEventListener('click', () => {
          playEngineRevSound();
        });
      }
    });

    const droneToggleBtn = document.getElementById('btn-toggle-drone');
    const droneStatus = document.getElementById('drone-status');
    if (droneToggleBtn && droneStatus) {
      droneToggleBtn.addEventListener('click', () => {
        isDronePlaying = !isDronePlaying;
        if (isDronePlaying) {
          startHorrorDrone();
          droneStatus.textContent = 'ACTIVE';
          droneStatus.style.color = '#ff1744';
          droneToggleBtn.classList.add('active');
        } else {
          stopHorrorDrone();
          droneStatus.textContent = 'OFF';
          droneStatus.style.color = '#fff';
          droneToggleBtn.classList.remove('active');
        }
      });
    }

    const geigerToggleBtn = document.getElementById('btn-toggle-geiger');
    const geigerStatus = document.getElementById('geiger-status');
    if (geigerToggleBtn && geigerStatus) {
      geigerToggleBtn.addEventListener('click', () => {
        isGeigerPlaying = !isGeigerPlaying;
        if (isGeigerPlaying) {
          startGeigerTicks();
          geigerStatus.textContent = 'ACTIVE';
          geigerStatus.style.color = '#ff1744';
          geigerToggleBtn.classList.add('active');
        } else {
          stopGeigerTicks();
          geigerStatus.textContent = 'OFF';
          geigerStatus.style.color = '#fff';
          geigerToggleBtn.classList.remove('active');
        }
      });
    }
  }

  function playEngineRevSound() {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const subOsc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'sawtooth';
    subOsc.type = 'triangle';

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(180, now);
    filter.frequency.exponentialRampToValueAtTime(1400, now + 0.45);
    filter.frequency.exponentialRampToValueAtTime(260, now + 1.2);

    osc.frequency.setValueAtTime(65, now);
    osc.frequency.exponentialRampToValueAtTime(290, now + 0.45);
    osc.frequency.exponentialRampToValueAtTime(75, now + 1.2);

    subOsc.frequency.setValueAtTime(32.5, now);
    subOsc.frequency.exponentialRampToValueAtTime(145, now + 0.45);
    subOsc.frequency.exponentialRampToValueAtTime(37.5, now + 1.2);

    gainNode.gain.setValueAtTime(0.01, now);
    gainNode.gain.linearRampToValueAtTime(0.35, now + 0.1);
    gainNode.gain.linearRampToValueAtTime(0.45, now + 0.45);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 1.3);

    osc.connect(filter);
    subOsc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start(now);
    subOsc.start(now);
    osc.stop(now + 1.35);
    subOsc.stop(now + 1.35);

    setTimeout(() => {
      playTurboBlowOff(ctx);
    }, 450);
  }

  function playTurboBlowOff(ctx) {
    if (!ctx) return;
    const now = ctx.currentTime;
    const bufferSize = ctx.sampleRate * 0.4;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(3200, now);
    filter.Q.value = 3.0;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

    whiteNoise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    whiteNoise.start(now);
    whiteNoise.stop(now + 0.4);
  }

  function startHorrorDrone() {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    horrorDroneGain = ctx.createGain();
    horrorDroneGain.gain.setValueAtTime(0.01, now);
    horrorDroneGain.gain.linearRampToValueAtTime(0.2, now + 2);

    horrorDroneOsc1 = ctx.createOscillator();
    horrorDroneOsc2 = ctx.createOscillator();

    horrorDroneOsc1.type = 'sawtooth';
    horrorDroneOsc2.type = 'sine';

    horrorDroneOsc1.frequency.setValueAtTime(55, now);
    horrorDroneOsc2.frequency.setValueAtTime(58.5, now);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(140, now);

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.setValueAtTime(0.2, now);
    lfoGain.gain.setValueAtTime(40, now);
    lfo.connect(filter.frequency);
    lfo.start(now);

    horrorDroneOsc1.connect(filter);
    horrorDroneOsc2.connect(filter);
    filter.connect(horrorDroneGain);
    horrorDroneGain.connect(ctx.destination);

    horrorDroneOsc1.start(now);
    horrorDroneOsc2.start(now);
  }

  function stopHorrorDrone() {
    if (horrorDroneGain && audioCtx) {
      const now = audioCtx.currentTime;
      horrorDroneGain.gain.linearRampToValueAtTime(0.001, now + 0.5);
      setTimeout(() => {
        try {
          if (horrorDroneOsc1) horrorDroneOsc1.stop();
          if (horrorDroneOsc2) horrorDroneOsc2.stop();
        } catch (e) {}
      }, 550);
    }
  }

  function startGeigerTicks() {
    geigerInterval = setInterval(() => {
      const ctx = getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(1200 + Math.random() * 800, now);

      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.035);
    }, 280);
  }

  function stopGeigerTicks() {
    if (geigerInterval) {
      clearInterval(geigerInterval);
      geigerInterval = null;
    }
  }

  // ==========================================================================
  // 4. UNDERGROUND GARAGE — 7 SUPERCARS SHOWROOM & TRANSITIONS
  // ==========================================================================
  const supercarKeys = ['countach', 'kimera', 'clk', 'hoonicorn', 'pikespeak', 'gt40', 'f40'];

  const supercarCatalog = {
    countach: {
      name: 'LAMBORGHINI COUNTACH',
      variant: 'CYBERPUNK WIDEBODY // TOYO TIRES',
      flagship: 'FLAGSHIP 01 // SLAMMED AERO MONSTER',
      image: 'assets/images/car-countach-cyber.jpg',
      desc: 'Slammed ultra-wide stance, custom chassis-mounted GT wing, aggressive front canards, deep-dish custom alloys wrapped in Toyo Proxes, and dark obsidian carbon finish.',
      powertrain: '5.2L NATURALLY ASPIRATED V12',
      power: '580 HP // REAR-MID ENGINE',
      zeroToSixty: '3.6 SECONDS',
      topSpeed: '208 MPH',
      aero: 'CHASSIS GT WING & SPLITTER',
      drivetrain: 'REAR-WHEEL DRIVE // 5-SPEED GATED'
    },
    kimera: {
      name: 'KIMERA EVO37',
      variant: 'REDLINE RESTOMOD // TWIN-CHARGED',
      flagship: 'FLAGSHIP 02 // BLOOD-RED RALLY LEGEND',
      image: 'assets/images/car-kimera-evo37.jpg',
      desc: 'Blood-red composite bodywork, quad circular rally projection lights, twin-charged engineering fury, and rear-wheel-drive Group B racing soul reincarnated.',
      powertrain: '2.1L TURBO + SUPERCHARGED I4',
      power: '505 HP // CARBON KEVLAR',
      zeroToSixty: '3.0 SECONDS',
      topSpeed: '193 MPH',
      aero: 'INTEGRATED DUAL HOOD EXTRACTORS',
      drivetrain: 'REAR-WHEEL DRIVE // 6-SPEED MANUAL'
    },
    clk: {
      name: 'MERCEDES-BENZ CLK GTR',
      variant: '6.9L V12 FIA GT1 CHAMPION',
      flagship: 'FLAGSHIP 03 // GT1 HOMOLOGATION WEAPON',
      image: 'assets/images/car-clk-gtr.jpg',
      desc: 'Pure late-90s FIA GT1 motorsport dominance. Roof-mounted cold-air intake scoop, carbon fiber tub, center-lock multi-spoke race wheels, and cold titanium exhaust note.',
      powertrain: '6.9L M120 NATURALLY ASPIRATED V12',
      power: '612 HP // 775 NM TORQUE',
      zeroToSixty: '3.4 SECONDS',
      topSpeed: '214 MPH',
      aero: 'ROOF SCOOP & FULL-WIDTH GT1 WING',
      drivetrain: '6-SPEED SEQUENTIAL MANUAL // RWD'
    },
    hoonicorn: {
      name: 'HOONICORN V2 MUSTANG',
      variant: '1965 WIDEBODY // METHANOL BEAST',
      flagship: 'FLAGSHIP 04 // TWIN-TURBO ALL-WHEEL DRIVE',
      image: 'assets/images/car-hoonicorn-mustang.jpg',
      desc: 'Matte slate stealth bodywork, protruding twin turbo air horns, aggressive quad rally pod lights, and uncompromising all-wheel-drive tire slaughter.',
      powertrain: '6.7L ROUSH YATES TWIN-TURBO V8',
      power: '1,400 HP // AWD SMOKE MACHINE',
      zeroToSixty: '1.8 SECONDS',
      topSpeed: '210 MPH',
      aero: 'BOX FLARES & CARBON UNDER-TRAY',
      drivetrain: 'SADEV 6-SPEED ALL-WHEEL DRIVE'
    },
    pikespeak: {
      name: 'PIKES PEAK TIME ATTACK',
      variant: 'ROGER CLARK / MOTUL // TWIN-TURBO V6',
      flagship: 'FLAGSHIP 05 // UNLIMITED CLASS HILLCLIMB',
      image: 'assets/images/car-dacia-pikespeak.jpg',
      desc: 'Engineered specifically to conquer thin mountain air and high-altitude switchbacks. Monstrous multi-tier carbon fiber wing, full ground-effect venturi tunnels, and exposed rear suspension.',
      powertrain: '3.8L VR38DETT TWIN-TURBO V6',
      power: '850 HP // SPACEFRAME CHASSIS',
      zeroToSixty: '2.4 SECONDS',
      topSpeed: '185 MPH (HIGH DOWNFORCE)',
      aero: 'GIANT DUAL-ELEMENT REAR WING',
      drivetrain: 'PADDLE SHIFT 6-SPEED // 4WD'
    },
    gt40: {
      name: 'FORD GT40 MK II',
      variant: 'LE MANS #6 // 7.0L SIDE-OILER V8',
      flagship: 'FLAGSHIP 06 // HISTORIC ENDURANCE ICON',
      image: 'assets/images/car-ford-gt40.jpg',
      desc: 'The historic Le Mans victor. 40 inches of pure racing geometry, twin high-exit central exhausts, wide rear racing rubber, and raw mechanical fury that ended Ferrari reign.',
      powertrain: '7.0L FORD 427 SIDE-OILER V8',
      power: '485 HP // BUNDLE OF SNAKES',
      zeroToSixty: '3.8 SECONDS',
      topSpeed: '205 MPH',
      aero: 'INTEGRATED REAR DUCKTAIL SPOILER',
      drivetrain: 'KAR KRAFT 4-SPEED MANUAL // RWD'
    },
    f40: {
      name: 'FERRARI F40',
      variant: 'REDLINE PROTOTYPE // TWIN-TURBO V8',
      flagship: 'FLAGSHIP 07 // ANALOG RAW TRIBUTE',
      image: 'assets/images/car-f40-redline.svg',
      desc: 'Matte black carbon-kevlar bodywork, aggressive red LED headlights, custom futuristic widebody aero, slotted rear lexan deck, and titanium triple center exhaust.',
      powertrain: '2.9L TWIN-TURBO V8',
      power: '720 HP (BOOSTED)',
      zeroToSixty: '3.2 SECONDS',
      topSpeed: '228 MPH',
      aero: 'CARBON REAR WING & DIFFUSER',
      drivetrain: 'REAR-WHEEL DRIVE // 5-SPEED GATED'
    }
  };

  function initSupercarShowroom() {
    const tabs = document.querySelectorAll('.supercar-tab-btn');
    const carImg = document.getElementById('supercar-active-img');
    const flagTag = document.getElementById('car-flagship-tag');
    const carName = document.getElementById('car-display-name');
    const carVariant = document.getElementById('car-display-variant');
    const carDesc = document.getElementById('car-display-desc');
    const specPowertrain = document.getElementById('spec-powertrain');
    const specPower = document.getElementById('spec-power');
    const spec060 = document.getElementById('spec-060');
    const specTopSpeed = document.getElementById('spec-topspeed');
    const specAero = document.getElementById('spec-aero');
    const specDrivetrain = document.getElementById('spec-drivetrain');
    const glitchOverlay = document.getElementById('glitch-flash');
    const scanlineSweep = document.getElementById('scanline-sweep');
    const prevBtn = document.getElementById('showroom-prev-btn');
    const nextBtn = document.getElementById('showroom-next-btn');
    const toggleTourBtn = document.getElementById('btn-toggle-tour');
    const tourStatus = document.getElementById('tour-status');
    const tourProgressFill = document.getElementById('tour-progress-fill');
    const viewportStage = document.querySelector('.supercar-viewport-stage');

    let currentIdx = 0;
    let isAutoTour = true;
    let tourTimer = null;
    let progressTimer = null;
    let progressPercent = 0;
    const tourIntervalMs = 5000;

    function selectCar(key, animated = true) {
      const data = supercarCatalog[key];
      if (!data) return;

      currentIdx = supercarKeys.indexOf(key);

      // Update tabs
      tabs.forEach((tab) => {
        const isMatch = tab.getAttribute('data-car') === key;
        tab.classList.toggle('active', isMatch);
        tab.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      });

      if (animated) {
        playTactileClick();

        // Trigger glitch flash & scanline sweep animations
        if (glitchOverlay) {
          glitchOverlay.classList.remove('active');
          void glitchOverlay.offsetWidth;
          glitchOverlay.classList.add('active');
        }
        if (scanlineSweep) {
          scanlineSweep.classList.remove('sweeping');
          void scanlineSweep.offsetWidth;
          scanlineSweep.classList.add('sweeping');
        }

        // Image cross-transition
        if (carImg) {
          carImg.classList.add('transitioning');
          carImg.classList.remove('zooming');
          setTimeout(() => {
            carImg.src = data.image;
            carImg.alt = data.name + ' ' + data.variant;
            carImg.classList.remove('transitioning');
            carImg.classList.add('zooming');
          }, 150);
        }

        // Animate telemetry cells
        const specCells = [specPowertrain, specPower, spec060, specTopSpeed, specAero, specDrivetrain];
        specCells.forEach((cell) => {
          if (cell) {
            cell.classList.remove('updating');
            void cell.offsetWidth;
            cell.classList.add('updating');
          }
        });
      } else if (carImg) {
        carImg.src = data.image;
        carImg.alt = data.name + ' ' + data.variant;
      }

      // Update text
      if (flagTag) flagTag.textContent = data.flagship;
      if (carName) carName.textContent = data.name;
      if (carVariant) carVariant.textContent = data.variant;
      if (carDesc) carDesc.textContent = data.desc;
      if (specPowertrain) specPowertrain.textContent = data.powertrain;
      if (specPower) specPower.textContent = data.power;
      if (spec060) spec060.textContent = data.zeroToSixty;
      if (specTopSpeed) specTopSpeed.textContent = data.topSpeed;
      if (specAero) specAero.textContent = data.aero;
      if (specDrivetrain) specDrivetrain.textContent = data.drivetrain;
    }

    // Tab click handlers
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.getAttribute('data-car');
        selectCar(key, true);
        resetTourProgress();
      });
    });

    // Prev / Next button handlers
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        currentIdx = (currentIdx - 1 + supercarKeys.length) % supercarKeys.length;
        selectCar(supercarKeys[currentIdx], true);
        resetTourProgress();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        currentIdx = (currentIdx + 1) % supercarKeys.length;
        selectCar(supercarKeys[currentIdx], true);
        resetTourProgress();
      });
    }

    // Auto-Tour Progress & Engine
    function startAutoTour() {
      stopAutoTour();
      progressPercent = 0;
      const stepMs = 50;
      const increment = (stepMs / tourIntervalMs) * 100;

      progressTimer = setInterval(() => {
        if (!isAutoTour) return;
        progressPercent += increment;
        if (tourProgressFill) {
          tourProgressFill.style.width = Math.min(100, progressPercent) + '%';
        }
        if (progressPercent >= 100) {
          progressPercent = 0;
          currentIdx = (currentIdx + 1) % supercarKeys.length;
          selectCar(supercarKeys[currentIdx], true);
        }
      }, stepMs);
    }

    function stopAutoTour() {
      if (progressTimer) clearInterval(progressTimer);
      progressTimer = null;
    }

    function resetTourProgress() {
      progressPercent = 0;
      if (tourProgressFill) tourProgressFill.style.width = '0%';
    }

    if (toggleTourBtn && tourStatus) {
      toggleTourBtn.addEventListener('click', () => {
        isAutoTour = !isAutoTour;
        tourStatus.textContent = isAutoTour ? 'ACTIVE' : 'PAUSED';
        tourStatus.style.color = isAutoTour ? 'var(--crimson-bright)' : '#64748b';
        if (isAutoTour) {
          startAutoTour();
        } else {
          stopAutoTour();
          resetTourProgress();
        }
      });
    }

    // Pause tour on mouse hovering the car viewport
    if (viewportStage) {
      viewportStage.addEventListener('mouseenter', () => {
        if (isAutoTour) stopAutoTour();
      });
      viewportStage.addEventListener('mouseleave', () => {
        if (isAutoTour) startAutoTour();
      });
    }

    // Initialize auto tour
    startAutoTour();

    // Toggle Headlights & Underglow Visuals
    const btnHeadlights = document.getElementById('btn-toggle-headlights');
    const statusHeadlights = document.getElementById('status-headlights');
    let headlightsOn = true;
    if (btnHeadlights && statusHeadlights && carImg) {
      btnHeadlights.addEventListener('click', () => {
        headlightsOn = !headlightsOn;
        statusHeadlights.textContent = headlightsOn ? 'ON' : 'OFF';
        statusHeadlights.style.color = headlightsOn ? 'var(--crimson-bright)' : '#64748b';
        carImg.style.filter = headlightsOn ? 'contrast(1.18) brightness(0.92) saturate(1.1)' : 'contrast(1.1) brightness(0.65) saturate(0.85)';
      });
    }

    const btnUnderglow = document.getElementById('btn-toggle-underglow');
    const statusUnderglow = document.getElementById('status-underglow');
    let underglowOn = true;
    if (btnUnderglow && statusUnderglow && carImg) {
      btnUnderglow.addEventListener('click', () => {
        underglowOn = !underglowOn;
        statusUnderglow.textContent = underglowOn ? 'BLOOD RED' : 'STEALTH OFF';
        statusUnderglow.style.color = underglowOn ? 'var(--crimson-bright)' : '#64748b';
        const shadow = underglowOn ? '0 15px 40px rgba(229, 9, 20, 0.35)' : 'none';
        carImg.style.boxShadow = shadow;
      });
    }
  }

  // ==========================================================================
  // 5. THE SOUND LAB — WAVEFORM CANVAS & VU METERS
  // ==========================================================================
  function initSoundLab() {
    const canvas = document.getElementById('sound-lab-waveform');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let phase = 0;

    function renderWaveform() {
      ctx.fillStyle = '#040508';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.lineWidth = 2;
      ctx.strokeStyle = '#e50914';
      ctx.shadowColor = '#ff1744';
      ctx.shadowBlur = 10;

      ctx.beginPath();
      const mid = canvas.height / 2;
      const step = 4;

      for (let x = 0; x < canvas.width; x += step) {
        const wave1 = Math.sin((x * 0.03) + phase) * 16;
        const wave2 = Math.sin((x * 0.08) - (phase * 1.5)) * 8;
        const wave3 = Math.cos((x * 0.015) + (phase * 0.5)) * 12;
        const y = mid + wave1 + wave2 + wave3;

        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();

      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(255, 42, 75, 0.3)';
      ctx.shadowBlur = 0;
      ctx.beginPath();
      for (let x = 0; x < canvas.width; x += step) {
        const y2 = mid + Math.sin((x * 0.02) - phase) * 22;
        if (x === 0) ctx.moveTo(x, y2);
        else ctx.lineTo(x, y2);
      }
      ctx.stroke();

      phase += 0.04;
      requestAnimationFrame(renderWaveform);
    }
    renderWaveform();

    const vuSegmentsLeft = document.querySelectorAll('#vu-meter-left .vu-segment');
    const vuSegmentsRight = document.querySelectorAll('#vu-meter-right .vu-segment');

    setInterval(() => {
      const activeCount = Math.floor(Math.random() * 5) + 3;
      vuSegmentsLeft.forEach((seg, i) => {
        seg.style.opacity = i <= activeCount ? '1' : '0.2';
      });
      vuSegmentsRight.forEach((seg, i) => {
        seg.style.opacity = i <= (activeCount - (Math.random() > 0.5 ? 1 : 0)) ? '1' : '0.2';
      });
    }, 150);
  }

  // ==========================================================================
  // 6. WORKFLOW SEQUENCE: FROM CONCEPT TO CREATION
  // ==========================================================================
  function initWorkflowSequence() {
    const nodes = document.querySelectorAll('.workflow-node');
    nodes.forEach((node) => {
      node.addEventListener('click', () => {
        nodes.forEach((n) => n.classList.remove('active'));
        node.classList.add('active');
        playTactileClick();
      });
    });
  }

  // ==========================================================================
  // 7. Rotating Hero Identity & Taglines
  // ==========================================================================
  function initRotatingHeroText() {
    const words = document.querySelectorAll('.identity-statement .highlight-word');
    let currentWordIdx = 0;
    if (words.length > 0) {
      setInterval(() => {
        words.forEach((w) => {
          w.style.color = 'var(--text-white)';
          w.style.textShadow = 'none';
        });
        const activeWord = words[currentWordIdx];
        if (activeWord) {
          activeWord.style.color = 'var(--crimson-bright)';
          activeWord.style.textShadow = '0 0 15px var(--crimson-glow)';
        }
        currentWordIdx = (currentWordIdx + 1) % words.length;
      }, 1400);
    }
  }

  // ==========================================================================
  // 8. Custom Gritty Cursor
  // ==========================================================================
  function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    const cursorDot = document.querySelector('.custom-cursor-dot');
    if (!cursor || !cursorDot) return;

    if (window.matchMedia('(pointer: coarse)').matches) {
      cursor.style.display = 'none';
      cursorDot.style.display = 'none';
      return;
    }

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cursorX = mouseX;
    let cursorY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    });

    function renderCursor() {
      cursorX += (mouseX - cursorX) * 0.2;
      cursorY += (mouseY - cursorY) * 0.2;
      cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
      requestAnimationFrame(renderCursor);
    }
    renderCursor();

    const interactiveSelectors = 'a, button, input, select, textarea, .art-card, .game-dossier-card, .supercar-tab-btn, .workflow-node, .showroom-arrow-btn, .hero-classified-file-banner, .safehouse-case-file, .header-dossier-btn, .repo-filter-btn, .repo-card, .repo-name-link, .repo-action-link, .hub-profile-btn';
    document.querySelectorAll(interactiveSelectors).forEach((el) => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
  }

  // ==========================================================================
  // 9. Hero Canvas: Survival Horror Rain, Volumetric Fog & Red Embers
  // ==========================================================================
  function initHeroCanvas() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const rainCount = 120;
    const raindrops = [];
    for (let i = 0; i < rainCount; i++) {
      raindrops.push({
        x: Math.random() * width,
        y: Math.random() * height,
        length: Math.random() * 25 + 15,
        speed: Math.random() * 12 + 10,
        opacity: Math.random() * 0.35 + 0.1
      });
    }

    const emberCount = 45;
    const embers = [];
    for (let i = 0; i < emberCount; i++) {
      embers.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2 + 0.6,
        speedY: -(Math.random() * 0.8 + 0.2),
        speedX: Math.random() * 0.6 - 0.3,
        opacity: Math.random() * 0.6 + 0.2
      });
    }

    function renderAtmosphere() {
      ctx.clearRect(0, 0, width, height);

      ctx.strokeStyle = 'rgba(255, 42, 75, 0.35)';
      ctx.lineWidth = 1;
      for (let i = 0; i < rainCount; i++) {
        const r = raindrops[i];
        ctx.beginPath();
        ctx.moveTo(r.x, r.y);
        ctx.lineTo(r.x + 1, r.y + r.length);
        ctx.stroke();

        r.y += r.speed;
        r.x += 1;
        if (r.y > height) {
          r.y = -r.length;
          r.x = Math.random() * width;
        }
      }

      for (let i = 0; i < emberCount; i++) {
        const e = embers[i];
        ctx.fillStyle = `rgba(229, 9, 20, ${e.opacity})`;
        ctx.shadowColor = '#ff1744';
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.radius, 0, Math.PI * 2);
        ctx.fill();

        e.y += e.speedY;
        e.x += e.speedX;
        if (e.y < -10) {
          e.y = height + 10;
          e.x = Math.random() * width;
        }
      }
      ctx.shadowBlur = 0;

      requestAnimationFrame(renderAtmosphere);
    }
    renderAtmosphere();
  }

  // ==========================================================================
  // 10. Navigation & Scrollspy
  // ==========================================================================
  function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-menu .nav-link');
    const sections = document.querySelectorAll('section[id]');
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileToggle && navMenu) {
      mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
      });
      navLinks.forEach((link) => {
        link.addEventListener('click', () => {
          navMenu.classList.remove('open');
        });
      });
    }

    window.addEventListener('scroll', () => {
      let currentSection = '';
      const scrollPos = window.scrollY + 160;

      sections.forEach((sec) => {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        if (scrollPos >= top && scrollPos < top + height) {
          currentSection = sec.getAttribute('id');
        }
      });

      navLinks.forEach((link) => {
        link.classList.remove('active');
        const href = link.getAttribute('href')?.replace('#', '');
        if (href === currentSection) {
          link.classList.add('active');
        }
      });
    });
  }

  // ==========================================================================
  // 11. MULTI-TRACK SOUNDTRACK ENGINE & AUDIO-REACTIVE AMBIENT LIGHTING
  // ==========================================================================
  const redlineTracklist = [
    {
      id: 'last-of-us',
      title: 'The Last of Us [Theme]',
      artist: 'Gustavo Santaolalla',
      genre: 'SURVIVAL HORROR ACOUSTIC',
      src: 'assets/audio/track-last-of-us.mp3',
      defaultTheme: 'survival-horror',
      glowColor: 'rgba(229, 9, 20, 0.55)',
      darkColor: 'rgba(136, 8, 17, 0.35)'
    },
    {
      id: 'gta4-soviet-connection',
      title: 'Soviet Connection [GTA IV Theme]',
      artist: 'Michael Hunter',
      genre: 'GRITTY URBAN NOIR',
      src: 'assets/audio/track-gta4-soviet-connection.mp3',
      defaultTheme: 'urban-noir',
      glowColor: 'rgba(245, 158, 11, 0.55)',
      darkColor: 'rgba(180, 83, 9, 0.35)'
    },
    {
      id: 'gta5-los-santos',
      title: 'Welcome to Los Santos [GTA V]',
      artist: 'Oh No',
      genre: 'CYBERPUNK WEST COAST SYNTH',
      src: 'assets/audio/track-gta5-welcome-to-los-santos.mp3',
      defaultTheme: 'cyberpunk',
      glowColor: 'rgba(0, 240, 255, 0.55)',
      darkColor: 'rgba(14, 165, 233, 0.35)'
    },
    {
      id: 'nfs-nine-thou',
      title: 'Nine Thou [Superstars Remix]',
      artist: 'Styles of Beyond [NFS Most Wanted]',
      genre: 'UNDERGROUND TOUGE ANTHEM',
      src: 'assets/audio/track-nfs-nine-thou.mp3',
      defaultTheme: 'underground-touge',
      glowColor: 'rgba(239, 68, 68, 0.6)',
      darkColor: 'rgba(153, 27, 27, 0.4)'
    },
    {
      id: 'expedition33-alicia',
      title: 'Alicia [Main Menu Theme]',
      artist: 'Clair Obscur: Expedition 33',
      genre: 'GOTHIC DARK MELANCHOLY',
      src: 'assets/audio/track-expedition33-alicia.mp3',
      defaultTheme: 'gothic-requiem',
      glowColor: 'rgba(129, 140, 248, 0.55)',
      darkColor: 'rgba(49, 46, 129, 0.35)'
    },
    {
      id: 'midnight-city',
      title: 'Midnight City [Night Drive]',
      artist: 'M83 // Synthwave Mix',
      genre: 'LATE-NIGHT NEON CRUISE',
      src: 'assets/audio/midnight-city.m4a',
      defaultTheme: 'cyberpunk',
      glowColor: 'rgba(229, 9, 20, 0.5)',
      darkColor: 'rgba(136, 8, 17, 0.3)'
    }
  ];

  function initAudioManager() {
    const audio = document.getElementById('bg-audio');
    const headerBtn = document.getElementById('header-audio-toggle');
    const floatingBtn = document.getElementById('floating-play-btn');
    const prevBtn = document.getElementById('btn-player-prev');
    const nextBtn = document.getElementById('btn-player-next');
    const heroBtn = document.getElementById('hero-play-midnight');
    const hudTitle = document.getElementById('hud-audio-title');
    const hudArtist = document.getElementById('hud-audio-artist');
    const hudLabel = headerBtn?.querySelector('.hud-label');
    const hudIcon = headerBtn?.querySelector('.hud-icon');
    const disc = document.getElementById('player-disc') || document.querySelector('.soundtrack-disc');
    const timeline = document.getElementById('audio-timeline');
    const timeDisplay = document.getElementById('audio-time');
    const canvas = document.querySelector('.canvas-visualizer');
    const ambientHalo = document.getElementById('ambient-lighting-halo');
    const drawerToggleBtn = document.getElementById('btn-toggle-ambient-drawer');
    const drawerCloseBtn = document.getElementById('btn-close-ambient-drawer');
    const drawer = document.getElementById('ambient-theme-drawer');
    const playlistContainer = document.getElementById('soundtrack-playlist-container');

    let currentTrackIdx = 0;
    let isPlaying = false;
    let visualizerCtx = canvas ? canvas.getContext('2d') : null;

    // Web Audio Analyzer for Audio-Reactive Lighting
    let audioSrcNode = null;
    let analyserNode = null;
    let freqDataArray = null;
    let isAnalyserReady = false;

    // Ambient Lighting State
    let ambientMode = 'reactive'; // 'reactive', 'pulse', 'static', 'off'
    let ambientIntensity = 0.85;

    function setupWebAudioAnalyser() {
      if (isAnalyserReady || !audio) return;
      try {
        const ctx = getAudioContext();
        if (!ctx) return;
        audioSrcNode = ctx.createMediaElementSource(audio);
        analyserNode = ctx.createAnalyser();
        analyserNode.fftSize = 64;
        freqDataArray = new Uint8Array(analyserNode.frequencyBinCount);
        audioSrcNode.connect(analyserNode);
        analyserNode.connect(ctx.destination);
        isAnalyserReady = true;
      } catch (e) {
        // Fallback gracefully
      }
    }

    function renderPlaylist() {
      if (!playlistContainer) return;
      playlistContainer.innerHTML = '';

      redlineTracklist.forEach((track, idx) => {
        const item = document.createElement('div');
        item.className = 'playlist-item' + (idx === currentTrackIdx ? ' active' : '');
        item.innerHTML = `
          <div class="playlist-item-meta">
            <span class="playlist-item-title">${track.title}</span>
            <span class="playlist-item-artist">${track.artist}</span>
          </div>
          <span class="playlist-item-badge">${track.genre}</span>
        `;
        item.addEventListener('click', () => {
          loadAndPlayTrack(idx, true);
        });
        playlistContainer.appendChild(item);
      });
    }

    function loadAndPlayTrack(index, autoPlay = true) {
      if (!audio) return;
      currentTrackIdx = (index + redlineTracklist.length) % redlineTracklist.length;
      const track = redlineTracklist[currentTrackIdx];

      audio.src = track.src;
      audio.load();

      if (hudTitle) hudTitle.textContent = track.title;
      if (hudArtist) hudArtist.textContent = track.artist;

      // Update ambient halo color theme
      if (ambientHalo) {
        document.documentElement.style.setProperty('--ambient-color-glow', track.glowColor);
        document.documentElement.style.setProperty('--ambient-color-dark', track.darkColor);
      }

      // Update playlist items active state
      renderPlaylist();

      // Update in-page Sound Lab jukebox grid if present
      const jukeboxCards = document.querySelectorAll('#sound-lab-jukebox-grid [data-track-idx]');
      jukeboxCards.forEach((card) => {
        const cIdx = parseInt(card.getAttribute('data-track-idx'), 10);
        const isCur = (cIdx === currentTrackIdx);
        card.classList.toggle('active', isCur);
        const badge = card.querySelector('.playlist-item-badge');
        if (badge) {
          if (isCur) {
            badge.textContent = autoPlay ? 'PLAYING' : 'READY';
          } else {
            const trk = redlineTracklist[cIdx];
            if (trk) {
              badge.textContent = trk.genre.split(' ')[0];
            }
          }
        }
      });

      if (autoPlay) {
        setupWebAudioAnalyser();
        const p = audio.play();
        if (p !== undefined) {
          p.then(() => {
            isPlaying = true;
            updateUI(true);
          }).catch(() => {
            isPlaying = false;
            updateUI(false);
          });
        }
      }
    }

    function togglePlay() {
      if (!audio) return;
      setupWebAudioAnalyser();

      if (isPlaying) {
        audio.pause();
        isPlaying = false;
        updateUI(false);
      } else {
        const p = audio.play();
        if (p !== undefined) {
          p.then(() => {
            isPlaying = true;
            updateUI(true);
          }).catch(() => {
            isPlaying = false;
            updateUI(false);
          });
        }
      }
    }

    function updateUI(playing) {
      const track = redlineTracklist[currentTrackIdx];
      if (hudLabel) hudLabel.textContent = playing ? 'AUDIO: PLAYING' : 'AUDIO: MUTED';
      if (hudIcon) hudIcon.textContent = playing ? '⏸' : '▶';
      if (floatingBtn) floatingBtn.textContent = playing ? '⏸' : '▶';
      if (headerBtn) headerBtn.classList.toggle('playing', playing);
      if (disc) disc.classList.toggle('spinning', playing);

      if (hudTitle && track) hudTitle.textContent = track.title;
      if (hudArtist && track) hudArtist.textContent = track.artist;

      const activeJukeboxBadge = document.querySelector('#sound-lab-jukebox-grid .theme-card-btn.active .playlist-item-badge');
      if (activeJukeboxBadge) {
        activeJukeboxBadge.textContent = playing ? 'PLAYING' : 'PAUSED';
      }
    }

    // Step navigation
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        loadAndPlayTrack(currentTrackIdx - 1, true);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        loadAndPlayTrack(currentTrackIdx + 1, true);
      });
    }

    // Auto next on track ended
    if (audio) {
      audio.addEventListener('ended', () => {
        loadAndPlayTrack(currentTrackIdx + 1, true);
      });
    }

    if (headerBtn) headerBtn.addEventListener('click', togglePlay);
    if (floatingBtn) floatingBtn.addEventListener('click', togglePlay);
    if (heroBtn) {
      heroBtn.addEventListener('click', () => {
        loadAndPlayTrack(0, true);
      });
    }

    // Scrubber
    if (audio) {
      audio.addEventListener('timeupdate', () => {
        if (!timeline || isNaN(audio.duration) || audio.duration === 0) return;
        const progress = (audio.currentTime / audio.duration) * 100;
        timeline.value = progress;
        if (timeDisplay) {
          const curM = Math.floor(audio.currentTime / 60);
          const curS = Math.floor(audio.currentTime % 60).toString().padStart(2, '0');
          const durM = Math.floor(audio.duration / 60) || 0;
          const durS = Math.floor(audio.duration % 60).toString().padStart(2, '0');
          timeDisplay.textContent = `${curM}:${curS} / ${durM}:${durS}`;
        }
      });

      if (timeline) {
        timeline.addEventListener('input', () => {
          if (!isNaN(audio.duration)) {
            audio.currentTime = (timeline.value / 100) * audio.duration;
          }
        });
      }
    }

    // Real-Time Audio-Reactive Ambient Lighting & Mini Visualizer Loop
    function runAudioReactiveLoop() {
      if (isPlaying && isAnalyserReady && analyserNode && freqDataArray) {
        analyserNode.getByteFrequencyData(freqDataArray);

        // Sub-bass & Bass energy (bins 1 to 6: 20Hz - 250Hz)
        let bassSum = 0;
        const bassBins = Math.min(6, freqDataArray.length);
        for (let i = 1; i <= bassBins; i++) {
          bassSum += freqDataArray[i];
        }
        const bassFactor = (bassSum / bassBins) / 255.0;

        // Modulate Ambient Red Lighting Halo
        if (ambientHalo && ambientMode === 'reactive') {
          const glowRadius = Math.round(70 + (bassFactor * 140 * ambientIntensity));
          const glowSpread = Math.round(140 + (bassFactor * 160 * ambientIntensity));
          const opacity = Math.min(1.0, 0.4 + (bassFactor * 0.6 * ambientIntensity));

          ambientHalo.style.boxShadow = `inset 0 0 ${glowRadius}px var(--ambient-color-glow, rgba(229, 9, 20, 0.5)), inset 0 0 ${glowSpread}px var(--ambient-color-dark, rgba(136, 8, 17, 0.3))`;
          ambientHalo.style.opacity = opacity;
        }

        // Draw Mini Spectrum Bars on Canvas
        if (visualizerCtx && canvas) {
          visualizerCtx.clearRect(0, 0, canvas.width, canvas.height);
          const barCount = 8;
          const barW = (canvas.width / barCount) - 2;
          for (let i = 0; i < barCount; i++) {
            const val = freqDataArray[i * 2] / 255.0;
            const h = Math.max(2, val * (canvas.height - 2));
            visualizerCtx.fillStyle = '#ff1744';
            visualizerCtx.fillRect(i * (barW + 2), canvas.height - h, barW, h);
          }
        }
      } else if (!isPlaying && visualizerCtx && canvas) {
        visualizerCtx.clearRect(0, 0, canvas.width, canvas.height);
      }

      requestAnimationFrame(runAudioReactiveLoop);
    }
    requestAnimationFrame(runAudioReactiveLoop);

    // Drawer Controller
    if (drawerToggleBtn && drawer) {
      drawerToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        drawer.classList.toggle('open');
        drawerToggleBtn.classList.toggle('active', drawer.classList.contains('open'));
      });
    }

    if (drawerCloseBtn && drawer) {
      drawerCloseBtn.addEventListener('click', () => {
        drawer.classList.remove('open');
        if (drawerToggleBtn) drawerToggleBtn.classList.remove('active');
      });
    }

    // Drawer Tabs switching
    const drawerTabs = document.querySelectorAll('.drawer-tab-btn');
    const tabPanes = {
      playlist: document.getElementById('pane-playlist'),
      themes: document.getElementById('pane-themes'),
      ambient: document.getElementById('pane-ambient')
    };

    drawerTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-drawer-tab');
        drawerTabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');

        Object.keys(tabPanes).forEach((key) => {
          if (tabPanes[key]) {
            tabPanes[key].style.display = key === target ? 'block' : 'none';
          }
        });
      });
    });

    // Theme preset switcher buttons (inside drawer)
    const themeCards = document.querySelectorAll('#pane-themes .theme-card-btn');
    themeCards.forEach((btn) => {
      btn.addEventListener('click', () => {
        const theme = btn.getAttribute('data-theme');
        themeCards.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        document.body.classList.remove('theme-urban-noir', 'theme-cyberpunk', 'theme-underground-touge', 'theme-gothic-requiem');
        if (theme && theme !== 'survival-horror') {
          document.body.classList.add(`theme-${theme}`);
        }
        playTactileClick();
      });
    });

    // Sound Lab Jukebox Transmission Cards (in-page)
    const jukeboxCards = document.querySelectorAll('#sound-lab-jukebox-grid [data-track-idx]');
    jukeboxCards.forEach((card) => {
      card.addEventListener('click', () => {
        const idx = parseInt(card.getAttribute('data-track-idx'), 10);
        loadAndPlayTrack(idx, true);
        playTactileClick();
      });
    });

    // Ambient Lighting Mode Buttons
    const ambientModeBtns = document.querySelectorAll('.ambient-mode-btn');
    const ambientModeLabel = document.getElementById('ambient-mode-label');

    ambientModeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        ambientModeBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        ambientMode = btn.getAttribute('data-ambient-mode');

        if (ambientModeLabel) {
          ambientModeLabel.textContent = ambientMode.toUpperCase();
        }

        if (ambientHalo) {
          ambientHalo.classList.remove('breathing', 'static-glow', 'off');
          if (ambientMode === 'pulse') ambientHalo.classList.add('breathing');
          if (ambientMode === 'static') ambientHalo.classList.add('static-glow');
          if (ambientMode === 'off') ambientHalo.classList.add('off');
        }
        playTactileClick();
      });
    });

    // Ambient Glow Intensity Slider
    const intensitySlider = document.getElementById('ambient-intensity-slider');
    const intensityVal = document.getElementById('ambient-intensity-val');
    if (intensitySlider) {
      intensitySlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        ambientIntensity = val / 100.0;
        if (intensityVal) intensityVal.textContent = `${val}%`;
      });
    }

    // Ambient Color Swatches
    const colorSwatches = document.querySelectorAll('.ambient-swatch');
    colorSwatches.forEach((swatch) => {
      swatch.addEventListener('click', () => {
        colorSwatches.forEach((s) => s.classList.remove('active'));
        swatch.classList.add('active');
        const glow = swatch.getAttribute('data-glow-color');
        const dark = swatch.getAttribute('data-dark-color');
        document.documentElement.style.setProperty('--ambient-color-glow', glow);
        document.documentElement.style.setProperty('--ambient-color-dark', dark);
        playTactileClick();
      });
    });

    // Initial setup
    renderPlaylist();
    loadAndPlayTrack(0, false);
  }

  // ==========================================================================
  // 12. Art Gallery Lightbox
  // ==========================================================================
  function initArtLightbox() {
    const modal = document.getElementById('art-lightbox-modal');
    const cards = document.querySelectorAll('.art-card');
    if (!modal) return;

    const modalImg = modal.querySelector('.lightbox-img');
    const modalTitle = modal.querySelector('.lightbox-title');
    const modalDesc = modal.querySelector('.lightbox-desc');
    const modalCat = modal.querySelector('.lightbox-category');
    const closeBtn = modal.querySelector('.modal-close-btn');

    cards.forEach((card) => {
      card.addEventListener('click', () => {
        const img = card.getAttribute('data-img');
        const title = card.getAttribute('data-title');
        const desc = card.getAttribute('data-desc');
        const cat = card.getAttribute('data-category');

        if (modalImg) modalImg.src = img;
        if (modalTitle) modalTitle.textContent = title;
        if (modalDesc) modalDesc.textContent = desc;
        if (modalCat) modalCat.textContent = (cat || 'DARK ART').toUpperCase();

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    const closeModal = () => {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    };

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
    });
  }

  // ==========================================================================
  // 13. Gaming Classified Dossiers Modal
  // ==========================================================================
  function initGameDossiers() {
    const modal = document.getElementById('game-dossier-modal');
    const cards = document.querySelectorAll('.game-dossier-card');
    if (!modal) return;

    const titleEl = modal.querySelector('.dossier-modal-title');
    const genreEl = modal.querySelector('.dossier-modal-genre');
    const bodyEl = modal.querySelector('.dossier-modal-body');
    const imgEl = modal.querySelector('.dossier-modal-img');
    const mediaContainer = modal.querySelector('.dossier-modal-media');
    const closeBtn = modal.querySelector('.modal-close-btn');

    cards.forEach((card) => {
      const openBtn = card.querySelector('.btn-link-action') || card;
      openBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const title = card.getAttribute('data-title');
        const genre = card.getAttribute('data-genre');
        const body = card.getAttribute('data-body');
        const img = card.getAttribute('data-img') || (card.querySelector('.game-card-img') ? card.querySelector('.game-card-img').src : '');

        if (titleEl) titleEl.textContent = title;
        if (genreEl) genreEl.textContent = genre;
        if (bodyEl) bodyEl.textContent = body;

        if (imgEl && img) {
          imgEl.src = img;
          imgEl.alt = (title || 'Game') + ' Classified Dossier';
          if (mediaContainer) mediaContainer.style.display = 'block';
        } else if (mediaContainer) {
          mediaContainer.style.display = 'none';
        }

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        playTactileClick();
      });
    });

    const closeModal = () => {
      modal.classList.remove('active');
      document.body.style.overflow = '';
      playTactileClick();
    };

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
    });
  }

  // ==========================================================================
  // 13.5 CLASSIFIED CRIMINAL DOSSIER: MR. NK (NAKSHATRA ATISH MESHRAM)
  // ==========================================================================
  function initMrNKDossierModal() {
    const modal = document.getElementById('mr-nk-classified-modal');
    if (!modal) return;

    const triggers = [
      document.getElementById('header-btn-dossier'),
      document.getElementById('hero-classified-trigger'),
      document.getElementById('safehouse-case-file-trigger'),
      document.getElementById('btn-open-mr-nk-dossier')
    ].filter(Boolean);

    const closeButtons = [
      document.getElementById('mr-nk-modal-close-btn'),
      document.getElementById('btn-close-mr-nk-modal')
    ].filter(Boolean);

    const openModal = () => {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
      playTactileClick();
    };

    const closeModal = () => {
      modal.classList.remove('active');
      document.body.style.overflow = '';
      playTactileClick();
    };

    triggers.forEach((trigger) => {
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        openModal();
      });
      trigger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openModal();
        }
      });
    });

    closeButtons.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeModal();
      });
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
      }
    });
  }

  // ==========================================================================
  // 14. Interactive Garage Configurator
  // ==========================================================================
  function initGarageConfigurator() {
    const chassisSelect = document.getElementById('cfg-chassis');
    const swatches = document.querySelectorAll('.color-swatch');
    const aeroSelect = document.getElementById('cfg-aero');
    const bodyPath = document.getElementById('car-body-path');
    const aeroPath = document.getElementById('car-aero-path');
    const powerEl = document.getElementById('cfg-bhp');
    const zeroSixtyEl = document.getElementById('cfg-060');
    const weightEl = document.getElementById('cfg-weight');

    const chassisSpecs = {
      diablo: { bhp: '720 HP', z60: '3.2s', weight: '1,100 KG' },
      skyline: { bhp: '650 HP', z60: '3.1s', weight: '1,420 KG' },
      porsche: { bhp: '525 HP', z60: '3.0s', weight: '1,380 KG' },
      m3gtr: { bhp: '444 HP', z60: '3.4s', weight: '1,350 KG' }
    };

    if (chassisSelect) {
      chassisSelect.addEventListener('change', (e) => {
        const spec = chassisSpecs[e.target.value] || chassisSpecs.diablo;
        if (powerEl) powerEl.textContent = spec.bhp;
        if (zeroSixtyEl) zeroSixtyEl.textContent = spec.z60;
        if (weightEl) weightEl.textContent = spec.weight;
      });
    }

    swatches.forEach((swatch) => {
      swatch.addEventListener('click', () => {
        swatches.forEach((s) => s.classList.remove('active'));
        swatch.classList.add('active');
        const color = swatch.getAttribute('data-color');
        if (bodyPath) bodyPath.setAttribute('fill', color);
      });
    });

    if (aeroSelect && aeroPath) {
      aeroSelect.addEventListener('change', (e) => {
        if (e.target.value === 'clean') {
          aeroPath.style.display = 'none';
        } else if (e.target.value === 'ducktail') {
          aeroPath.style.display = 'block';
          aeroPath.setAttribute('d', 'M70 145 H140 L130 155 H80 Z');
        } else {
          aeroPath.style.display = 'block';
          aeroPath.setAttribute('d', 'M70 120 H200 L180 140 H90 Z');
        }
      });
    }
  }

  // ==========================================================================
  // 15. Formula 1 Telemetry Circuit Switcher
  // ==========================================================================
  function initF1Telemetry() {}

  // ==========================================================================
  // 16. Filter Bars: Art
  // ==========================================================================
  function initFilters() {
    const artFilterBtns = document.querySelectorAll('.art-filter-bar .filter-btn');
    const artCards = document.querySelectorAll('.art-card');

    artFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        artFilterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');

        artCards.forEach((card) => {
          const category = card.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            card.style.display = 'block';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // ==========================================================================
  // 16.5 GitHub Operations Hub — Live Repository Filter
  // ==========================================================================
  function initGitHubRepoFilter() {
    const filterBtns = document.querySelectorAll('.repo-filter-btn');
    const repoCards = document.querySelectorAll('#github-repos-container .repo-card');
    if (!filterBtns.length || !repoCards.length) return;

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        repoCards.forEach((card) => {
          const category = card.getAttribute('data-category') || '';
          const categories = category.split(/\s+/);
          if (filter === 'all' || categories.includes(filter)) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });

        playTactileClick();
      });
    });
  }

  // ==========================================================================
  // 17. Contact Form Terminal Validation & State
  // ==========================================================================
  function initContactForm() {
    const form = document.getElementById('terminal-contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.innerHTML : '';

      if (submitBtn) {
        submitBtn.innerHTML = '<span>TRANSMITTING ENCRYPTED PACKET...</span>';
        submitBtn.disabled = true;
      }

      setTimeout(() => {
        alert('TRANSMISSION SUCCESSFUL.\n\nPacket encrypted and dispatched to Nakshatra Atish Meshram (PR-084). Thank you for reaching out!');
        form.reset();
        if (submitBtn) {
          submitBtn.innerHTML = originalText;
          submitBtn.disabled = false;
        }
      }, 1000);
    });
  }

  // ==========================================================================
  // 18. HUD Settings Controls (Scanlines toggle)
  // ==========================================================================
  function initHUDControls() {
    const toggleScanlinesBtn = document.getElementById('btn-toggle-scanlines');
    const scanlines = document.querySelector('.crt-scanlines');

    if (toggleScanlinesBtn && scanlines) {
      toggleScanlinesBtn.addEventListener('click', () => {
        const isOff = scanlines.classList.toggle('disabled');
        toggleScanlinesBtn.textContent = isOff ? 'CRT: OFF' : 'CRT: ON';
      });
    }
  }
})();
