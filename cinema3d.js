/**
 * ============================================================================
 * MINETECH PRO — HOLLYWOOD 3D CINEMATIC COVER ENGINE (WebGL 2.5D Depth Relief)
 * True GPU depth-displaced 3D camera parallax, anamorphic sunset lens streak,
 * sunlit atmospheric mineral dust motes, and smooth widescreen curtain reveal.
 * Automatically suspends when leaving Panorama Cover (0% idle GPU usage).
 * ============================================================================
 */
(function () {
  "use strict";

  const cover = document.getElementById("panorama-cover");
  const glCanvas = document.getElementById("cinema-gl-canvas");
  const dustCanvas = document.getElementById("cinema-dust-canvas");
  if (!cover || !glCanvas) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Camera gimbal state (Steadicam damped targets)
  const state = {
    mouseX: 0,
    mouseY: 0,
    camX: 0,
    camY: 0,
    introProgress: prefersReduced ? 1 : 0,
    diveTarget: 0,
    dive: 0,
    startTime: performance.now(),
    lastTime: performance.now(),
    running: false,
    glReady: false,
    rafId: null
  };

  // Expose cinematic hooks for app.js (e.g., dive-in transition & replay on return)
  window.MINETECH_CINEMA = {
    setDive(active) {
      state.diveTarget = active ? 1 : 0;
    },
    replayIntro() {
      if (prefersReduced) return;
      state.introProgress = 0;
      state.diveTarget = 0;
      state.dive = 0;
      state.startTime = performance.now();
      cover.classList.remove("is-revealed");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          cover.classList.add("is-revealed");
        });
      });
      startLoop();
    },
    pause() {
      stopLoop();
    },
    resume() {
      startLoop();
    }
  };

  /* --------------------------------------------------------------------------
     WEBGL 2.5D DEPTH-DISPLACED SHADER SETUP
     -------------------------------------------------------------------------- */
  const gl =
    !prefersReduced &&
    (glCanvas.getContext("webgl", { alpha: false, antialias: true, powerPreference: "high-performance" }) ||
      glCanvas.getContext("experimental-webgl"));

  let program = null;
  let uniforms = {};
  let imgNaturalW = 1024;
  let imgNaturalH = 576;

  const VERT_SRC = `
    attribute vec2 aPos;
    varying vec2 vUv;
    void main() {
      vUv = aPos * 0.5 + 0.5;
      vUv.y = 1.0 - vUv.y;
      gl_Position = vec4(aPos, 0.0, 1.0);
    }
  `;

  // Hollywood Anamorphic 2.5D Depth-Parallax + Panavision Sunset Streak + Subtle 35mm Filmic Grade
  const FRAG_SRC = `
    precision highp float;
    varying vec2 vUv;

    uniform sampler2D uColorTex;
    uniform sampler2D uDepthTex;
    uniform vec2 uResolution;
    uniform vec2 uImageSize;
    uniform vec2 uCamOffset;
    uniform float uZoom;
    uniform float uTime;
    uniform float uIntro;
    uniform float uDive;

    // Cover-fit UV mapping so image preserves exact aspect ratio on any viewport
    vec2 coverUv(vec2 uv) {
      float canvasRatio = uResolution.x / max(uResolution.y, 1.0);
      float imageRatio = uImageSize.x / max(uImageSize.y, 1.0);
      vec2 scale = vec2(1.0);
      if (canvasRatio > imageRatio) {
        scale.y = imageRatio / canvasRatio;
      } else {
        scale.x = canvasRatio / imageRatio;
      }
      // Subtle focus bias toward pit & plant center (y ~ 0.49)
      vec2 centered = (uv - vec2(0.5, 0.49)) * scale + vec2(0.5, 0.49);
      return centered;
    }

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    void main() {
      // Base cover UV + gentle cinematic breathing & Hollywood opening push-in
      vec2 baseUv = coverUv(vUv);

      // Push zoom slightly inward to guarantee zero edge-bleed during 3D parallax
      float totalZoom = 1.085 + uZoom + (1.0 - uIntro) * 0.13 + uDive * 0.11;
      vec2 zUv = (baseUv - vec2(0.5, 0.50)) / totalZoom + vec2(0.5, 0.50);

      // Gentle 3D camera crane pitch tilt during opening reveal
      zUv.y -= (1.0 - uIntro) * 0.028;

      // Two-pass iterative parallax refinement for buttery-smooth 3D relief
      float d0 = texture2D(uDepthTex, clamp(zUv, 0.002, 0.998)).r;
      vec2 shift0 = uCamOffset * (d0 - 0.34);
      float d1 = texture2D(uDepthTex, clamp(zUv - shift0 * 0.55, 0.002, 0.998)).r;
      float depth = mix(d0, d1, 0.55);

      vec2 displacedUv = clamp(zUv - uCamOffset * (depth - 0.32), 0.001, 0.999);

      // Ultra-subtle anamorphic edge chromatic separation (authentic cinema glass, barely perceptible)
      vec2 radial = vUv - 0.5;
      float caAmt = (0.00055 + uDive * 0.0012) * dot(radial, radial) * 4.0;
      float r = texture2D(uColorTex, clamp(displacedUv + radial * caAmt, 0.001, 0.999)).r;
      float g = texture2D(uColorTex, displacedUv).g;
      float b = texture2D(uColorTex, clamp(displacedUv - radial * caAmt, 0.001, 0.999)).b;
      vec3 col = vec3(r, g, b);

      // Real Sun position in image UV (measured: 0.6230, 0.2882) anchored to far sky plane
      vec2 sunImgUv = vec2(0.6230, 0.2882);
      vec2 sunOffset = displacedUv - sunImgUv;
      // Compensate aspect for circular halo
      float imgAspect = uImageSize.x / max(uImageSize.y, 1.0);
      vec2 sunVec = vec2(sunOffset.x * imgAspect, sunOffset.y);
      float sunDist = length(sunVec);

      // Breathing warm golden sunset glow & Panavision horizontal anamorphic lens streak
      float pulse = 0.92 + 0.08 * sin(uTime * 0.75) + 0.04 * cos(uTime * 1.35);
      float sunHalo = exp(-sunDist * 4.2) * 0.22 * pulse;
      float sunCore = exp(-sunDist * 14.0) * 0.18 * pulse;
      float anamorphicStreak = exp(-abs(sunVec.y) * 34.0) * exp(-abs(sunVec.x) * 2.1) * 0.24 * pulse;

      // Subtle atmospheric sunset light shafts drifting over pit haze
      float angle = atan(sunVec.y, sunVec.x);
      float rays = pow(max(0.0, 0.5 + 0.5 * sin(angle * 7.0 + uTime * 0.14)), 3.0);
      float volumetric = rays * exp(-sunDist * 2.6) * smoothstep(-0.08, 0.26, sunVec.y) * 0.095 * pulse;

      // Subtle golden industrial highlight shimmer on lit plant structures
      float warmLuma = smoothstep(0.62, 0.95, col.r * 0.65 + col.g * 0.35);
      float lightLife = warmLuma * (0.045 * sin(uTime * 1.6 + displacedUv.x * 12.0));

      vec3 sunGold = vec3(1.0, 0.73, 0.34);
      vec3 streakTint = vec3(1.0, 0.80, 0.48);
      col += sunGold * (sunHalo + sunCore + volumetric);
      col += streakTint * anamorphicStreak;
      col += vec3(1.0, 0.78, 0.38) * max(0.0, lightLife);

      // Filmic subtle contrast S-curve + opening exposure fade from cinema black
      col = mix(col, smoothstep(vec3(0.0), vec3(1.0), col), 0.12);

      // Gentle optical cinema vignette (opens wider after intro reveal)
      float vigStrength = mix(0.68, 0.24, uIntro) + uDive * 0.28;
      float vig = 1.0 - smoothstep(0.36, 0.96, length((vUv - 0.5) * vec2(1.18, 1.05))) * vigStrength;
      col *= vig;

      // Opening exposure bloom from pure cinema obsidian
      float exposure = smoothstep(0.0, 0.72, uIntro);
      col *= mix(0.08, 1.0, exposure);
      col *= (1.0 - uDive * 0.35);

      // Whisper-fine 35mm film grain (prevents color banding, feels like real ARRI cinema)
      float grain = (hash21(vUv * uResolution + fract(uTime) * 100.0) - 0.5) * 0.015;
      col += grain;

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `;

  function compileShader(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  function createTexture(img) {
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    return tex;
  }

  function initWebGL() {
    if (!gl) return;
    const vs = compileShader(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      program = null;
      return;
    }
    gl.useProgram(program);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    uniforms = {
      uColorTex: gl.getUniformLocation(program, "uColorTex"),
      uDepthTex: gl.getUniformLocation(program, "uDepthTex"),
      uResolution: gl.getUniformLocation(program, "uResolution"),
      uImageSize: gl.getUniformLocation(program, "uImageSize"),
      uCamOffset: gl.getUniformLocation(program, "uCamOffset"),
      uZoom: gl.getUniformLocation(program, "uZoom"),
      uTime: gl.getUniformLocation(program, "uTime"),
      uIntro: gl.getUniformLocation(program, "uIntro"),
      uDive: gl.getUniformLocation(program, "uDive")
    };

    const colorImg = new Image();
    const depthImg = new Image();
    let loaded = 0;

    const onAssetReady = () => {
      loaded += 1;
      if (loaded < 2) return;
      imgNaturalW = colorImg.naturalWidth || 1024;
      imgNaturalH = colorImg.naturalHeight || 576;

      gl.activeTexture(gl.TEXTURE0);
      createTexture(colorImg);
      gl.uniform1i(uniforms.uColorTex, 0);

      gl.activeTexture(gl.TEXTURE1);
      createTexture(depthImg);
      gl.uniform1i(uniforms.uDepthTex, 1);

      state.glReady = true;
      cover.classList.add("has-webgl");
      resizeCanvases();
      startLoop();
    };

    colorImg.onload = onAssetReady;
    depthImg.onload = onAssetReady;
    colorImg.src = "assets/images/hero-mine-plant.jpg";
    depthImg.src = "assets/images/hero-depth.jpg";
  }

  /* --------------------------------------------------------------------------
     SUBTLE 3D SUNLIT MINERAL DUST MOTES (ATMOSPHERIC FILM LAYER)
     -------------------------------------------------------------------------- */
  const dustCtx = dustCanvas && !prefersReduced ? dustCanvas.getContext("2d") : null;
  const MOTES_COUNT = 38;
  const motes = [];

  function seedMotes() {
    motes.length = 0;
    for (let i = 0; i < MOTES_COUNT; i++) {
      const z = 0.25 + Math.random() * 0.75; // 3D depth plane
      motes.push({
        x: Math.random(),
        y: 0.14 + Math.random() * 0.82,
        z,
        vx: (0.003 + Math.random() * 0.007) * (Math.random() > 0.25 ? 1 : -0.6) * z,
        vy: -(0.0015 + Math.random() * 0.0045) * z,
        r: 0.7 + z * 1.9,
        alpha: 0.12 + Math.random() * 0.34,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function renderDust(dt, t) {
    if (!dustCtx) return;
    const w = dustCanvas.width;
    const h = dustCanvas.height;
    dustCtx.clearRect(0, 0, w, h);

    const introFade = Math.min(1, Math.max(0, (state.introProgress - 0.3) / 0.7));
    if (introFade <= 0.01) return;

    for (let i = 0; i < motes.length; i++) {
      const m = motes[i];
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      if (m.x > 1.05) m.x = -0.05;
      if (m.x < -0.05) m.x = 1.05;
      if (m.y < 0.05) {
        m.y = 0.98;
        m.x = Math.random();
      }

      // Parallax shift matching WebGL 3D camera
      const px = (m.x - state.camX * m.z * 0.95) * w;
      const py = (m.y - state.camY * m.z * 0.75) * h;

      // Brighter near sunset light corridor
      const sunDx = m.x - 0.62;
      const sunDy = m.y - 0.32;
      const sunBoost = Math.exp(-(sunDx * sunDx + sunDy * sunDy) * 4.5);
      const twinkle = 0.68 + 0.32 * Math.sin(t * 1.4 + m.phase);
      const a = m.alpha * (0.5 + 0.9 * sunBoost) * twinkle * introFade * (1 - state.dive * 0.7);

      const grad = dustCtx.createRadialGradient(px, py, 0, px, py, m.r * 2.4);
      grad.addColorStop(0, `rgba(255, 224, 165, ${a.toFixed(3)})`);
      grad.addColorStop(0.5, `rgba(242, 183, 75, ${(a * 0.45).toFixed(3)})`);
      grad.addColorStop(1, "rgba(242, 183, 75, 0)");

      dustCtx.fillStyle = grad;
      dustCtx.beginPath();
      dustCtx.arc(px, py, m.r * 2.4, 0, Math.PI * 2);
      dustCtx.fill();
    }
  }

  /* --------------------------------------------------------------------------
     MAIN 60FPS CINEMA RENDER LOOP
     -------------------------------------------------------------------------- */
  function resizeCanvases() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = cover.getBoundingClientRect();
    const w = Math.max(1, Math.floor(rect.width * dpr));
    const h = Math.max(1, Math.floor(rect.height * dpr));

    if (glCanvas.width !== w || glCanvas.height !== h) {
      glCanvas.width = w;
      glCanvas.height = h;
      if (gl) gl.viewport(0, 0, w, h);
    }
    if (dustCanvas && (dustCanvas.width !== w || dustCanvas.height !== h)) {
      dustCanvas.width = w;
      dustCanvas.height = h;
    }
  }

  function easeOutQuart(x) {
    return 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 4);
  }

  function renderFrame(now) {
    if (!state.running) return;
    if (document.hidden || !document.body.classList.contains("cover-locked")) {
      stopLoop();
      return;
    }

    const dt = Math.min(0.05, Math.max(0.001, (now - state.lastTime) / 1000));
    state.lastTime = now;
    const elapsed = (now - state.startTime) / 1000;

    // 2.6-second Hollywood opening reveal progression
    const rawIntro = Math.min(1, elapsed / 2.6);
    state.introProgress = easeOutQuart(rawIntro);

    // Smooth cinema dive interpolation when clicking into menu
    state.dive += (state.diveTarget - state.dive) * Math.min(1, dt * 6.5);

    // Autonomous slow Hollywood aerial helicopter crane drift (continuous figure-8)
    const driftX = Math.sin(elapsed * 0.24) * 0.022 + Math.cos(elapsed * 0.13) * 0.008;
    const driftY = Math.cos(elapsed * 0.20) * 0.012 + Math.sin(elapsed * 0.11) * 0.005;

    // Combine autonomous aerial flight with Steadicam-damped mouse 3D gimbal
    const targetX = driftX + state.mouseX * 0.032;
    const targetY = driftY + state.mouseY * 0.020;

    const damping = Math.min(1, dt * 3.2);
    state.camX += (targetX - state.camX) * damping;
    state.camY += (targetY - state.camY) * damping;

    // Subtle zoom breathing (gentle aerial push-pull)
    const breathZoom = (Math.sin(elapsed * 0.19) * 0.5 + 0.5) * 0.042;

    if (state.glReady && program) {
      gl.useProgram(program);
      gl.uniform2f(uniforms.uResolution, glCanvas.width, glCanvas.height);
      gl.uniform2f(uniforms.uImageSize, imgNaturalW, imgNaturalH);
      gl.uniform2f(uniforms.uCamOffset, state.camX, state.camY);
      gl.uniform1f(uniforms.uZoom, breathZoom);
      gl.uniform1f(uniforms.uTime, elapsed);
      gl.uniform1f(uniforms.uIntro, state.introProgress);
      gl.uniform1f(uniforms.uDive, state.dive);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    renderDust(dt, elapsed);
    state.rafId = requestAnimationFrame(renderFrame);
  }

  function startLoop() {
    if (state.running || prefersReduced) return;
    if (!document.body.classList.contains("cover-locked")) return;
    state.running = true;
    state.lastTime = performance.now();
    state.rafId = requestAnimationFrame(renderFrame);
  }

  function stopLoop() {
    state.running = false;
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
  }

  /* --------------------------------------------------------------------------
     INTERACTIVE STEADICAM GIMBAL & LIFECYCLE EVENTS
     -------------------------------------------------------------------------- */
  window.addEventListener(
    "pointermove",
    (e) => {
      if (!document.body.classList.contains("cover-locked")) return;
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      state.mouseX = Math.max(-1, Math.min(1, nx));
      state.mouseY = Math.max(-1, Math.min(1, ny));
    },
    { passive: true }
  );

  window.addEventListener("pointerleave", () => {
    state.mouseX = 0;
    state.mouseY = 0;
  });

  window.addEventListener("resize", resizeCanvases, { passive: true });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopLoop();
    } else if (document.body.classList.contains("cover-locked")) {
      startLoop();
    }
  });

  // Trigger smooth Hollywood letterbox curtain opening on page load
  seedMotes();
  resizeCanvases();
  initWebGL();

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      cover.classList.add("is-revealed");
    });
  });
})();
