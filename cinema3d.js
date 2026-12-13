/**
 * ============================================================================
 * MINETECH PRO — 30-SECOND AUTONOMOUS HOLLYWOOD 3D ACTION DRONE REEL
 * Pure directed aerial cinematography (ZERO mouse interaction required):
 *   00–04s : IMAX Letterbox Reveal & Aerial Push-In over Sunset Panorama
 *   04–10s : High-Speed Dive into Deep Open-Pit Crater -> Hydraulic Shovel & Drill
 *   10–15s : Low-Altitude Haul Road Chase tracking Heavy Mining Dump Trucks
 *   15–21s : Action Fly-Along from Primary Crusher down the Illuminated Conveyor Belt
 *   21–26s : Processing Plant SAG Mills, Thickeners & Illuminated Mine Control HQ
 *   26–30s : Epic Hollywood Crane Pull-Back to Full Pit-to-Plant Sunset Panorama
 * Loops seamlessly every 30 seconds at 60fps; auto-pauses when reading site.
 * ============================================================================
 */
(function () {
  "use strict";

  const cover = document.getElementById("panorama-cover");
  const glCanvas = document.getElementById("cinema-gl-canvas");
  const dustCanvas = document.getElementById("cinema-dust-canvas");
  const progressBar = document.getElementById("cinema-progress-fill");
  if (!cover || !glCanvas) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const CYCLE_SECONDS = 30.0;

  /**
   * 30-SECOND DIRECTED HOLLYWOOD CAMERA KEYFRAMES
   * Mapped to exact measured pixel coordinates inside hero-mine-plant.jpg:
   *   t    : timestamp in seconds (0 .. 30)
   *   fx,fy: camera focus point in normalized image UV (0..1)
   *   zoom : telephoto focal zoom (1.06 wide -> 2.25 action close-up)
   *   roll : helicopter/drone banking angle in radians
   *   px,py: 2.5D depth parallax stereo sweep vector
   */
  const KEYFRAMES = [
    // 0.0s — Establishing Wide Sunset Panorama (curtains parting)
    { t: 0.0,  fx: 0.50, fy: 0.49, zoom: 1.06, roll:  0.000, px: -0.008, py:  0.004 },
    // 3.2s — Aerial push-in toward open-pit rim
    { t: 3.2,  fx: 0.62, fy: 0.54, zoom: 1.32, roll:  0.022, px:  0.018, py: -0.010 },
    // 6.4s — Swoop deep into Open-Pit Crater locking onto Hydraulic Shovel (0.79, 0.69)
    { t: 6.4,  fx: 0.77, fy: 0.67, zoom: 1.66, roll:  0.038, px:  0.036, py: -0.018 },
    // 9.4s — Dramatic slow-mo orbit over Pit Shovel, Loading Truck & Drill Rig
    { t: 9.4,  fx: 0.73, fy: 0.71, zoom: 1.68, roll:  0.016, px: -0.024, py: -0.012 },
    // 12.6s — Banking chase up the Haul Road past Heavy Mining Dump Trucks
    { t: 12.6, fx: 0.58, fy: 0.70, zoom: 1.58, roll: -0.032, px: -0.034, py:  0.014 },
    // 15.5s — Rocket upward to Primary Crusher Tower under the glowing sunset (0.57, 0.42)
    { t: 15.5, fx: 0.56, fy: 0.44, zoom: 1.66, roll: -0.024, px:  0.022, py:  0.020 },
    // 18.6s — High-Action Fly-Along straight down the Illuminated Conveyor Belt (0.44, 0.48)
    { t: 18.6, fx: 0.42, fy: 0.49, zoom: 1.68, roll:  0.034, px:  0.034, py: -0.014 },
    // 21.8s — Sweep straight into Processing Plant SAG/Ball Mills & Silos (0.23, 0.58)
    { t: 21.8, fx: 0.24, fy: 0.58, zoom: 1.65, roll:  0.024, px: -0.028, py: -0.016 },
    // 24.8s — Low Hero Flyover past Circular Thickeners & Mine Control HQ (0.35, 0.72)
    { t: 24.8, fx: 0.35, fy: 0.70, zoom: 1.56, roll: -0.024, px: -0.032, py:  0.014 },
    // 28.2s — Epic Hollywood High-Speed Crane Pull-Back revealing full Pit-to-Plant Empire
    { t: 28.2, fx: 0.50, fy: 0.49, zoom: 1.06, roll:  0.000, px: -0.008, py:  0.004 },
    // 30.0s — Hold Majestic Wide Sunset Frame before seamless loop
    { t: 30.0, fx: 0.50, fy: 0.49, zoom: 1.06, roll:  0.000, px: -0.008, py:  0.004 }
  ];

  const state = {
    introProgress: prefersReduced ? 1 : 0,
    diveTarget: 0,
    dive: 0,
    startTime: performance.now(),
    lastTime: performance.now(),
    running: false,
    glReady: false,
    rafId: null,
    // Smoothed live velocity for synced 3D dust motes
    prevFx: 0.5,
    prevFy: 0.49,
    velX: 0,
    velY: 0,
    liveZoom: 1.07
  };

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
     SMOOTH CINEMATIC KEYFRAME INTERPOLATOR (Smootherstep + Velocity Feel)
     -------------------------------------------------------------------------- */
  function smootherstep(t) {
    t = Math.max(0, Math.min(1, t));
    return t * t * t * (t * (t * 6 - 15) + 10);
  }

  function sampleReel(cycleTime) {
    let i = 0;
    while (i < KEYFRAMES.length - 2 && cycleTime >= KEYFRAMES[i + 1].t) {
      i++;
    }
    const a = KEYFRAMES[i];
    const b = KEYFRAMES[i + 1];
    const span = Math.max(0.001, b.t - a.t);
    const k = smootherstep((cycleTime - a.t) / span);

    return {
      fx: a.fx + (b.fx - a.fx) * k,
      fy: a.fy + (b.fy - a.fy) * k,
      zoom: a.zoom + (b.zoom - a.zoom) * k,
      roll: a.roll + (b.roll - a.roll) * k,
      px: a.px + (b.px - a.px) * k,
      py: a.py + (b.py - a.py) * k
    };
  }

  /* --------------------------------------------------------------------------
     WEBGL HOLLYWOOD 3D ACTION CAMERA + DEPTH RELIEF + GPU SHARPENING SHADER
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

  const FRAG_SRC = `
    precision highp float;
    varying vec2 vUv;

    uniform sampler2D uColorTex;
    uniform sampler2D uDepthTex;
    uniform vec2 uResolution;
    uniform vec2 uImageSize;
    uniform vec2 uFocus;
    uniform float uZoom;
    uniform float uRoll;
    uniform vec2 uParallax;
    uniform float uTime;
    uniform float uIntro;
    uniform float uDive;

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    // Fast 5-tap Catmull-Rom bicubic texture reconstruction (eliminates bilinear zoom blur!)
    vec3 sampleBicubic(vec2 uv) {
      vec2 texSize = uImageSize;
      vec2 samplePos = uv * texSize;
      vec2 texPos1 = floor(samplePos - 0.5) + 0.5;
      vec2 f = samplePos - texPos1;
      vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f));
      vec2 w1 = 1.0 + f * f * (-2.5 + 1.5 * f);
      vec2 w2 = f * (0.5 + f * (2.0 - 1.5 * f));
      vec2 w3 = f * f * (-0.5 + 0.5 * f);
      vec2 w12 = w1 + w2;
      vec2 offset12 = w2 / max(w12, vec2(0.0001));

      vec2 texPos0 = (texPos1 - 1.0) / texSize;
      vec2 texPos3 = (texPos1 + 2.0) / texSize;
      vec2 texPos12 = (texPos1 + offset12) / texSize;

      vec3 res = vec3(0.0);
      res += texture2D(uColorTex, clamp(vec2(texPos12.x, texPos0.y),  0.001, 0.999)).rgb * (w12.x * w0.y);
      res += texture2D(uColorTex, clamp(vec2(texPos0.x,  texPos12.y), 0.001, 0.999)).rgb * (w0.x  * w12.y);
      res += texture2D(uColorTex, clamp(vec2(texPos12.x, texPos12.y), 0.001, 0.999)).rgb * (w12.x * w12.y);
      res += texture2D(uColorTex, clamp(vec2(texPos3.x,  texPos12.y), 0.001, 0.999)).rgb * (w3.x  * w12.y);
      res += texture2D(uColorTex, clamp(vec2(texPos12.x, texPos3.y),  0.001, 0.999)).rgb * (w12.x * w3.y);
      float wSum = w12.x * (w0.y + w12.y + w3.y) + (w0.x + w3.x) * w12.y;
      return clamp(res / max(wSum, 0.001), 0.0, 1.0);
    }

    // FidelityFX CAS (Contrast-Adaptive Sharpening): razor-sharp steel/machinery without halos
    vec3 sampleCAS(vec2 uv, float sharpness) {
      vec2 t = 1.0 / uImageSize;
      vec3 e = sampleBicubic(uv);
      if (sharpness <= 0.001) return e;

      vec3 b = texture2D(uColorTex, clamp(uv + vec2( 0.0, -t.y), 0.001, 0.999)).rgb;
      vec3 d = texture2D(uColorTex, clamp(uv + vec2(-t.x,  0.0), 0.001, 0.999)).rgb;
      vec3 f = texture2D(uColorTex, clamp(uv + vec2( t.x,  0.0), 0.001, 0.999)).rgb;
      vec3 h = texture2D(uColorTex, clamp(uv + vec2( 0.0,  t.y), 0.001, 0.999)).rgb;

      vec3 mn = min(min(min(d, e), min(f, b)), h);
      vec3 mx = max(max(max(d, e), max(f, b)), h);
      vec3 amp = clamp(min(mn, 1.0 - mx) / max(mx, vec3(0.0001)), 0.0, 1.0);
      amp = sqrt(amp);

      float peak = -1.0 / mix(8.0, 5.0, sharpness);
      vec3 w = amp * peak;
      vec3 outCol = (e + (b + d + f + h) * w) / (1.0 + 4.0 * w);
      return clamp(outCol, 0.0, 1.0);
    }

    void main() {
      float canvasRatio = uResolution.x / max(uResolution.y, 1.0);
      float imageRatio = uImageSize.x / max(uImageSize.y, 1.0);

      // Compute exact aspect-cover scale factors
      vec2 coverScale = vec2(1.0);
      if (canvasRatio > imageRatio) {
        coverScale.y = imageRatio / canvasRatio;
      } else {
        coverScale.x = canvasRatio / imageRatio;
      }

      // Effective zoom (includes opening crane push-in + dive on menu open)
      float z = uZoom + (1.0 - uIntro) * 0.16 + uDive * 0.18;

      // Subtle helicopter banking roll around viewport center (in aspect-corrected space)
      vec2 centered = vUv - 0.5;
      float c = cos(uRoll);
      float s = sin(uRoll);
      vec2 aspectPos = vec2(centered.x * canvasRatio, centered.y);
      vec2 rotated = vec2(
        aspectPos.x * c - aspectPos.y * s,
        aspectPos.x * s + aspectPos.y * c
      );
      vec2 rotUv = vec2(rotated.x / canvasRatio, rotated.y);

      // Extra safety zoom margin when banking so rotated corners NEVER expose edges
      float rollMargin = 1.0 + abs(sin(uRoll)) * (canvasRatio + 1.0 / max(canvasRatio, 0.5)) * 0.42;
      float effZoom = z * rollMargin;

      // Exact visible half-extents inside image UV space
      vec2 halfVis = (0.5 * coverScale) / effZoom;
      vec2 safePad = abs(uParallax) * 0.78 + vec2(0.008);
      vec2 minFocus = min(vec2(0.5), halfVis + safePad);
      vec2 maxFocus = max(vec2(0.5), 1.0 - halfVis - safePad);
      vec2 safeFocus = clamp(uFocus, minFocus, maxFocus);

      // Base directed camera UV
      vec2 camUv = safeFocus + (rotUv * coverScale) / effZoom;

      // Two-pass 2.5D depth-map parallax projection (true 3D spatial relief!)
      float d0 = texture2D(uDepthTex, clamp(camUv, 0.002, 0.998)).r;
      vec2 shift0 = uParallax * (d0 - 0.36);
      float d1 = texture2D(uDepthTex, clamp(camUv - shift0 * 0.55, 0.002, 0.998)).r;
      float depth = mix(d0, d1, 0.55);

      vec2 finalUv = clamp(camUv - uParallax * (depth - 0.35), 0.001, 0.999);

      // Adaptive Contrast-Adaptive Sharpening (scales cleanly with zoom)
      float casAmt = clamp(0.28 + (z - 1.06) * 0.85, 0.25, 0.92);

      // Authentic subtle Panavision edge glass character (minimal so center stays 100% crisp)
      vec2 radial = vUv - 0.5;
      float edgeDist = dot(radial, radial) * 4.0;
      float ca = (0.00035 + abs(uRoll) * 0.005 + uDive * 0.0012) * edgeDist;

      vec3 crisp = sampleCAS(finalUv, casAmt);
      float rCh = texture2D(uColorTex, clamp(finalUv + radial * ca, 0.001, 0.999)).r;
      float bCh = texture2D(uColorTex, clamp(finalUv - radial * ca, 0.001, 0.999)).b;
      vec3 col = vec3(mix(crisp.r, rCh, 0.28), crisp.g, mix(crisp.b, bCh, 0.28));

      // Real Sun position in super-res UV (0.6228, 0.2870) -> dynamic Panavision sunset flare
      vec2 sunImgUv = vec2(0.6228, 0.2870);
      vec2 sunDelta = finalUv - sunImgUv;
      vec2 sunVec = vec2(sunDelta.x * imageRatio, sunDelta.y);
      float sunDist = length(sunVec);

      float pulse = 0.90 + 0.10 * sin(uTime * 0.9) + 0.05 * cos(uTime * 1.6);
      float sunHalo = exp(-sunDist * 3.8) * 0.24 * pulse;
      float sunCore = exp(-sunDist * 13.0) * 0.20 * pulse;
      float anamorphicStreak = exp(-abs(sunVec.y) * 32.0) * exp(-abs(sunVec.x) * 1.9) * 0.26 * pulse;

      // Sweeping golden sunset atmospheric rays across pit & crusher dust
      float angle = atan(sunVec.y, sunVec.x);
      float rays = pow(max(0.0, 0.5 + 0.5 * sin(angle * 7.0 + uTime * 0.22)), 3.0);
      float volumetric = rays * exp(-sunDist * 2.4) * smoothstep(-0.08, 0.30, sunVec.y) * 0.10 * pulse;

      // Subtle warm industrial tungsten glow life on plant lights & truck headlights
      float warmLamp = smoothstep(0.66, 0.96, col.r * 0.65 + col.g * 0.35);
      float lampPulse = warmLamp * (0.055 * (0.5 + 0.5 * sin(uTime * 2.2 + finalUv.x * 16.0)));

      vec3 sunGold = vec3(1.0, 0.72, 0.32);
      vec3 streakGold = vec3(1.0, 0.81, 0.49);
      col += sunGold * (sunHalo + sunCore + volumetric);
      col += streakGold * anamorphicStreak;
      col += vec3(1.0, 0.78, 0.38) * lampPulse;

      // Hollywood filmic contrast & subtle teal-shadow / warm-highlight cinema grade
      vec3 shadowLift = vec3(0.008, 0.014, 0.022) * (1.0 - smoothstep(0.0, 0.45, dot(col, vec3(0.333))));
      col = mix(col, smoothstep(vec3(0.0), vec3(1.0), col), 0.14) + shadowLift;

      // Dynamic cinema optical vignette (tightens subtly during action close-ups!)
      float actionVig = mix(0.24, 0.40, clamp((z - 1.1) / 1.2, 0.0, 1.0));
      float vigStrength = mix(0.72, actionVig, uIntro) + uDive * 0.28;
      float vig = 1.0 - smoothstep(0.34, 0.96, length((vUv - 0.5) * vec2(1.16, 1.04))) * vigStrength;
      col *= vig;

      // Opening exposure bloom from cinema black
      float exposure = smoothstep(0.0, 0.70, uIntro);
      col *= mix(0.06, 1.0, exposure);
      col *= (1.0 - uDive * 0.36);

      // Subtle 35mm IMAX film grain
      float grain = (hash21(vUv * uResolution + fract(uTime) * 100.0) - 0.5) * 0.016;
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
      uFocus: gl.getUniformLocation(program, "uFocus"),
      uZoom: gl.getUniformLocation(program, "uZoom"),
      uRoll: gl.getUniformLocation(program, "uRoll"),
      uParallax: gl.getUniformLocation(program, "uParallax"),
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
     3D ATMOSPHERIC MINERAL DUST & SUNSET MOTES (SYNCED TO DRONE VELOCITY!)
     -------------------------------------------------------------------------- */
  const dustCtx = dustCanvas && !prefersReduced ? dustCanvas.getContext("2d") : null;
  const MOTES_COUNT = 46;
  const motes = [];

  function seedMotes() {
    motes.length = 0;
    for (let i = 0; i < MOTES_COUNT; i++) {
      const z = 0.25 + Math.random() * 0.85;
      motes.push({
        x: Math.random(),
        y: 0.10 + Math.random() * 0.85,
        z,
        vx: (0.004 + Math.random() * 0.008) * z,
        vy: -(0.002 + Math.random() * 0.005) * z,
        r: 0.8 + z * 2.0,
        alpha: 0.14 + Math.random() * 0.34,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function renderDust(dt, t) {
    if (!dustCtx) return;
    const w = dustCanvas.width;
    const h = dustCanvas.height;
    dustCtx.clearRect(0, 0, w, h);

    const introFade = Math.min(1, Math.max(0, (state.introProgress - 0.25) / 0.75));
    if (introFade <= 0.01) return;

    const zoomScale = 0.85 + (state.liveZoom - 1.0) * 0.45;

    for (let i = 0; i < motes.length; i++) {
      const m = motes[i];
      // Dust flies past camera in opposite direction of live 3D drone velocity!
      m.x += (m.vx - state.velX * 1.45 * m.z) * dt;
      m.y += (m.vy - state.velY * 1.45 * m.z) * dt;

      if (m.x > 1.08) m.x -= 1.16;
      if (m.x < -0.08) m.x += 1.16;
      if (m.y > 1.06) m.y -= 1.12;
      if (m.y < -0.06) m.y += 1.12;

      const px = m.x * w;
      const py = m.y * h;
      const radius = m.r * 2.5 * zoomScale;

      const twinkle = 0.65 + 0.35 * Math.sin(t * 1.8 + m.phase);
      const a = m.alpha * twinkle * introFade * (1 - state.dive * 0.7);

      const grad = dustCtx.createRadialGradient(px, py, 0, px, py, radius);
      grad.addColorStop(0, `rgba(255, 224, 160, ${a.toFixed(3)})`);
      grad.addColorStop(0.5, `rgba(242, 183, 65, ${(a * 0.42).toFixed(3)})`);
      grad.addColorStop(1, "rgba(242, 183, 65, 0)");

      dustCtx.fillStyle = grad;
      dustCtx.beginPath();
      dustCtx.arc(px, py, radius, 0, Math.PI * 2);
      dustCtx.fill();
    }
  }

  /* --------------------------------------------------------------------------
     MAIN 60FPS AUTONOMOUS 30-SECOND HOLLYWOOD REEL LOOP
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
    const cycleTime = elapsed % CYCLE_SECONDS;

    // 2.3-second Hollywood opening reveal
    state.introProgress = easeOutQuart(Math.min(1, elapsed / 2.3));

    // Smooth dive on menu open
    state.dive += (state.diveTarget - state.dive) * Math.min(1, dt * 6.5);

    // Sample the directed 30-second Hollywood drone flight path
    const shot = sampleReel(cycleTime);

    // Organic high-altitude helicopter gimbal micro-breath (feels genuinely airborne!)
    const rotorX = Math.sin(elapsed * 1.15) * 0.0022 + Math.cos(elapsed * 2.1) * 0.0009;
    const rotorY = Math.cos(elapsed * 0.95) * 0.0018 + Math.sin(elapsed * 1.85) * 0.0008;
    const rotorRoll = Math.sin(elapsed * 0.82) * 0.0035;

    const liveFx = shot.fx + rotorX;
    const liveFy = shot.fy + rotorY;
    const liveRoll = shot.roll + rotorRoll;
    state.liveZoom = shot.zoom;

    // Track instantaneous flight velocity for 3D dust flow
    const rawVx = (liveFx - state.prevFx) / dt;
    const rawVy = (liveFy - state.prevFy) / dt;
    state.velX += (Math.max(-0.35, Math.min(0.35, rawVx)) - state.velX) * Math.min(1, dt * 4.5);
    state.velY += (Math.max(-0.35, Math.min(0.35, rawVy)) - state.velY) * Math.min(1, dt * 4.5);
    state.prevFx = liveFx;
    state.prevFy = liveFy;

    if (state.glReady && program) {
      gl.useProgram(program);
      gl.uniform2f(uniforms.uResolution, glCanvas.width, glCanvas.height);
      gl.uniform2f(uniforms.uImageSize, imgNaturalW, imgNaturalH);
      gl.uniform2f(uniforms.uFocus, liveFx, liveFy);
      gl.uniform1f(uniforms.uZoom, shot.zoom);
      gl.uniform1f(uniforms.uRoll, liveRoll);
      gl.uniform2f(uniforms.uParallax, shot.px, shot.py);
      gl.uniform1f(uniforms.uTime, elapsed);
      gl.uniform1f(uniforms.uIntro, state.introProgress);
      gl.uniform1f(uniforms.uDive, state.dive);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    // Update whisper-thin 2px golden cinema timeline hairline along very bottom edge
    if (progressBar) {
      progressBar.style.transform = `scaleX(${(cycleTime / CYCLE_SECONDS).toFixed(4)})`;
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

  window.addEventListener("resize", resizeCanvases, { passive: true });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopLoop();
    } else if (document.body.classList.contains("cover-locked")) {
      startLoop();
    }
  });

  seedMotes();
  resizeCanvases();
  initWebGL();

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      cover.classList.add("is-revealed");
    });
  });
})();
