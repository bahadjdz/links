/* ============================================================
   موقع الروابط الشخصية — Three.js 3D + GSAP animations
   ============================================================ */

// ---------- أيقونات المنصات ----------
const ICONS = {
  facebook:
    '<svg viewBox="0 0 24 24"><path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.89v2.26h3.32l-.53 3.49h-2.79V24C19.61 23.09 24 18.1 24 12.07z"/></svg>',
  instagram:
    '<svg viewBox="0 0 24 24"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 01-1.38-.9 3.7 3.7 0 01-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a6.07 6.07 0 00-2.2 1.43A6.07 6.07 0 00.51 4.26C.21 5.02.01 5.9-.05 7.17-.11 8.45-.1 8.86-.1 12.1s-.01 3.63.05 4.91c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.43 2.17.71.71 1.38 1.12 2.17 1.43.76.3 1.64.5 2.91.56 1.28.06 1.69.07 4.94.07s3.66-.01 4.94-.07c1.27-.06 2.15-.26 2.91-.56a6.07 6.07 0 002.17-1.43 6.07 6.07 0 001.43-2.17c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.94s-.01-3.66-.07-4.94c-.06-1.27-.26-2.15-.56-2.91a6.07 6.07 0 00-1.43-2.17A6.07 6.07 0 0019.74.51c-.76-.3-1.64-.5-2.91-.56C15.55-.11 15.14-.1 12-.1V0zm0 5.84A6.16 6.16 0 105.84 12 6.16 6.16 0 0012 5.84zm0 10.16A4 4 0 1116 12a4 4 0 01-4 4zm6.41-11.85a1.44 1.44 0 11-1.44-1.44 1.44 1.44 0 011.44 1.44z"/></svg>',
  tiktok:
    '<svg viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/></svg>',
  youtube:
    '<svg viewBox="0 0 24 24"><path d="M23.5 6.19a3.02 3.02 0 00-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 00.5 6.19 31.6 31.6 0 000 12a31.6 31.6 0 00.5 5.81 3.02 3.02 0 002.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 002.12-2.14A31.6 31.6 0 0024 12a31.6 31.6 0 00-.5-5.81zM9.55 15.57V8.43L15.82 12z"/></svg>',
  linkedin:
    '<svg viewBox="0 0 24 24"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.72C24 .77 23.2 0 22.22 0z"/></svg>',
  whatsapp:
    '<svg viewBox="0 0 24 24"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.1 3.2 5.1 4.49.71.3 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35zM12.04 21.79h-.01a9.86 9.86 0 01-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.84 9.84 0 01-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88a9.83 9.83 0 019.89 9.89c0 5.45-4.44 9.88-9.9 9.88zm8.42-18.3A11.8 11.8 0 0012.04 0C5.5 0 .16 5.33.16 11.89c0 2.1.55 4.14 1.59 5.94L.06 24l6.33-1.66a11.88 11.88 0 005.65 1.44c6.54 0 11.89-5.33 11.89-11.89 0-3.18-1.24-6.16-3.47-8.4z"/></svg>',
  telegram:
    '<svg viewBox="0 0 24 24"><path d="M11.94 0A12 12 0 100 12 12 12 0 0011.94 0zm5.86 8.18l-2 9.44c-.15.67-.55.83-1.11.52l-3.07-2.26-1.48 1.43c-.16.16-.3.3-.62.3l.22-3.14 5.72-5.17c.25-.22-.05-.34-.38-.12l-7.07 4.45-3.04-.95c-.66-.2-.67-.66.14-.98l11.9-4.58c.55-.2 1.04.13.85.97z"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41z"/></svg>',
  github:
    '<svg viewBox="0 0 24 24"><path d="M12 .3a12 12 0 00-3.79 23.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 016 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.63-5.49 5.92.43.37.81 1.1.81 2.23v3.3c0 .32.22.7.83.58A12 12 0 0012 .3z"/></svg>',
  phone:
    '<svg viewBox="0 0 24 24"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24 11.4 11.4 0 003.57.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.4 11.4 0 00.57 3.57 1 1 0 01-.25 1.02z"/></svg>',
  email:
    '<svg viewBox="0 0 24 24"><path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4.24l-8 5.5-8-5.5V6l8 5.5 8-5.5z"/></svg>',
  website:
    '<svg viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95a15.65 15.65 0 00-1.38-3.56A8.03 8.03 0 0118.92 8zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56A7.98 7.98 0 015.08 16zm2.95-8H5.08a7.98 7.98 0 014.33-3.56A15.65 15.65 0 008.03 8zM12 19.96a13.4 13.4 0 01-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 01-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2z"/></svg>',
};

// ---------- ألوان المنصات ----------
const BRAND_COLORS = {
  facebook: "#1877F2",
  instagram: "#E4405F",
  tiktok: "#25F4EE",
  youtube: "#FF0000",
  linkedin: "#0A66C2",
  whatsapp: "#25D366",
  telegram: "#229ED9",
  x: "#ffffff",
  github: "#8b949e",
  phone: "#d4b26a",
  email: "#d4b26a",
  website: "#d4b26a",
};

// ---------- بناء الواجهة من الإعدادات ----------
function buildProfile() {
  const cfg = window.SITE_CONFIG || {};
  const p = cfg.profile || {};

  document.getElementById("profileName").textContent = p.name || "اسمك هنا";
  document.getElementById("profileTitle").textContent = p.title || "";
  document.getElementById("profileDesc").textContent = p.description || "";

  // الصورة الرمزية
  const avatar = document.getElementById("avatar");
  if (p.avatar) {
    avatar.textContent = "";
    const img = document.createElement("img");
    img.src = p.avatar;
    img.alt = p.name;
    avatar.appendChild(img);
  } else {
    avatar.textContent = (p.name || "؟").trim().charAt(0);
  }

  // سطر الموقع
  if (p.location) {
    const meta = document.getElementById("profileMeta");
    meta.textContent = p.location;
  }

  document.title = (p.name || "صفحتي الشخصية") + " — صفحتي الشخصية";
}

function buildLinks() {
  const cfg = window.SITE_CONFIG || {};
  const links = (cfg.links || []).filter((l) => l.enabled !== false);
  const container = document.getElementById("links");
  container.innerHTML = "";

  links.forEach((link, i) => {
    const el = document.createElement("a");
    el.className = "link-item";
    el.href = link.url;
    el.target = "_blank";
    el.rel = "noopener noreferrer";
    el.setAttribute("data-index", i);

    const color = BRAND_COLORS[link.type] || "#d4b26a";

    el.innerHTML = `
      <span class="link-icon" style="color:${color}">
        ${ICONS[link.type] || ICONS.website}
      </span>
      <span class="link-label">${link.label || link.type}</span>
      <span class="link-arrow">←</span>
    `;

    // تلوين الأيقونة بلون المنصة مع خلفية خفيفة
    const icon = el.querySelector(".link-icon");
    icon.style.background = `rgba(${hexToRgb(color)}, 0.1)`;
    icon.style.borderColor = `rgba(${hexToRgb(color)}, 0.25)`;
    const svg = el.querySelector("svg");
    if (svg) svg.style.fill = color;

    // لمعان ضوئي حسب لون المنصة عند التحويم
    el.style.setProperty("--brand", color);
    el.addEventListener("mouseenter", () => {
      el.style.boxShadow = `0 18px 50px rgba(0,0,0,.4), 0 0 40px ${color}22`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.boxShadow = "";
    });

    container.appendChild(el);
  });
}

function hexToRgb(hex) {
  const h = hex.replace("#", "");
  return parseInt(h.substring(0, 2), 16) + "," + parseInt(h.substring(2, 4), 16) + "," + parseInt(h.substring(4, 6), 16);
}

// ---------- كرة الضوء تتبع الماوس ----------
function initCursorGlow() {
  const glow = document.querySelector(".cursor-glow");
  if (window.matchMedia("(pointer: coarse)").matches) {
    glow.style.display = "none";
    return;
  }
  let x = innerWidth / 2, y = innerHeight / 2;
  let tx = x, ty = y;
  window.addEventListener("mousemove", (e) => {
    tx = e.clientX;
    ty = e.clientY;
  });
  (function loop() {
    x += (tx - x) * 0.06;
    y += (ty - y) * 0.06;
    glow.style.left = x + "px";
    glow.style.top = y + "px";
    requestAnimationFrame(loop);
  })();
}

// ---------- الخلفية ثلاثية الأبعاد ----------
async function init3DBackground() {
  const THREE = await import("three");

  const canvas = document.getElementById("bg");
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
  });
  renderer.setSize(innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
  camera.position.z = 16;

  // --- جزيئات ناعمة منجرفة ---
  const particleCount = 900;
  const positions = new Float32Array(particleCount * 3);
  const speeds = new Float32Array(particleCount);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 40;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 26;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 30;
    speeds[i] = 0.004 + Math.random() * 0.012;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  // توهج الجزيئات عبر Texture مبرمجة (نقطة ناعمة)
  const spriteTex = makeGlowTexture();
  const particles = new THREE.Points(
    particleGeo,
    new THREE.PointsMaterial({
      size: 0.22,
      map: spriteTex,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color: new THREE.Color("#d4b26a"),
    })
  );
  scene.add(particles);

  // --- مجسمات هندسية ذهبية عائمة ---
  const shapes = [
    { geo: new THREE.OctahedronGeometry(1.6, 0), pos: [-9, 4, -4], rot: [0.2, 0, 0.4], color: "#d4b26a" },
    { geo: new THREE.TorusGeometry(1.4, 0.28, 16, 60), pos: [9, -3, -5], rot: [0.8, 0.3, 0], color: "#f0d9a8" },
    { geo: new THREE.IcosahedronGeometry(1.2, 0), pos: [7, 5, -8], rot: [0, 0.5, 0.1], color: "#a8843f" },
    { geo: new THREE.TorusKnotGeometry(0.9, 0.25, 80, 12), pos: [-8, -4, -7], rot: [0.4, 0, 0.6], color: "#e8c98a" },
    { geo: new THREE.BoxGeometry(1.4, 1.4, 1.4), pos: [0, 6.5, -9], rot: [0.5, 0.5, 0.5], color: "#d4b26a" },
  ];

  const meshes = shapes.map((s) => {
    const mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(s.color),
      metalness: 0.95,
      roughness: 0.28,
      transparent: true,
      opacity: 0.32,
      emissive: new THREE.Color(s.color),
      emissiveIntensity: 0.12,
    });
    const mesh = new THREE.Mesh(s.geo, mat);
    mesh.position.set(...s.pos);
    mesh.rotation.set(...s.rot);
    scene.add(mesh);
    return mesh;
  });

  // --- إضاءة فاخرة ---
  const ambient = new THREE.AmbientLight(0xffffff, 0.4);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xf0d9a8, 2.2);
  keyLight.position.set(5, 8, 8);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(0xd4b26a, 1.6, 40);
  rimLight.position.set(-6, -4, 6);
  scene.add(rimLight);

  // --- استجابة الماوس (parallax) ---
  let mouseX = 0, mouseY = 0, targetX = 0, targetY = 0;
  if (!window.matchMedia("(pointer: coarse)").matches) {
    window.addEventListener("mousemove", (e) => {
      targetX = (e.clientX / innerWidth - 0.5) * 2;
      targetY = (e.clientY / innerHeight - 0.5) * 2;
    });
  }

  const clock = new THREE.Clock();

  function animate() {
    const t = clock.getElapsedTime();
    mouseX += (targetX - mouseX) * 0.03;
    mouseY += (targetY - mouseY) * 0.03;

    // حركة الجزيئات (انجراف تصاعدي حلزوني خفيف)
    const pos = particleGeo.attributes.position.array;
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3 + 1] += speeds[i];
      if (pos[i * 3 + 1] > 13) pos[i * 3 + 1] = -13;
      pos[i * 3] += Math.sin(t * 0.4 + i) * 0.0006;
    }
    particleGeo.attributes.position.needsUpdate = true;

    // دوران المجسمات
    meshes.forEach((m, i) => {
      m.rotation.x += 0.0018 * (i % 2 === 0 ? 1 : -1);
      m.rotation.y += 0.0024;
      m.position.y += Math.sin(t * 0.5 + i * 2) * 0.0018;
    });

    // parallax الكاميرا
    camera.position.x += (mouseX * 1.6 - camera.position.x) * 0.03;
    camera.position.y += (-mouseY * 1.2 - camera.position.y) * 0.03;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();

  window.addEventListener("resize", () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
  });
}

// توهج نقطي برمجي (قناع دائري ناعم)
function makeGlowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.4, "rgba(255,255,255,.5)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}

// ---------- حركات الدخول (GSAP) ----------
function initAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  // تسلسل الدخول
  const profile = gsap.timeline({ defaults: { ease: "power3.out" } });
  profile
    .from(".avatar-ring", { scale: 0, opacity: 0, duration: 1, ease: "elastic.out(1, 0.6)" })
    .from(".name", { y: 30, opacity: 0, duration: 0.7 }, "-=0.5")
    .from(".title", { y: 20, opacity: 0, duration: 0.6 }, "-=0.45")
    .from(".divider", { scaleX: 0, opacity: 0, duration: 0.6, transformOrigin: "center" }, "-=0.4")
    .from(".desc", { y: 20, opacity: 0, duration: 0.6 }, "-=0.4")
    .from(".meta-line", { y: 16, opacity: 0, duration: 0.5 }, "-=0.35");

  // بطاقات الروابط تدخل تباعاً
  const links = gsap.utils.toArray(".link-item");
  gsap.from(links, {
    y: 40,
    opacity: 0,
    stagger: 0.08,
    duration: 0.65,
    ease: "power3.out",
    delay: 0.6,
  });

  // تأثير الإمالة ثلاثي الأبعاد عند التحويم
  links.forEach((link) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    link.addEventListener("mousemove", (e) => {
      const r = link.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * 10;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 10;
      gsap.to(link, {
        rotateX: -rx,
        rotateY: ry,
        transformPerspective: 600,
        duration: 0.4,
        ease: "power2.out",
      });
    });
    link.addEventListener("mouseleave", () => {
      gsap.to(link, { rotateX: 0, rotateY: 0, duration: 0.5, ease: "power2.out" });
    });
  });

  // التذييل
  gsap.from(".foot", { opacity: 0, duration: 1, delay: 1.4 });
}

// ---------- إقلاع ----------
document.addEventListener("DOMContentLoaded", () => {
  buildProfile();
  buildLinks();
  initCursorGlow();
  init3DBackground();
  initAnimations();
  document.getElementById("year").textContent = new Date().getFullYear();
});
