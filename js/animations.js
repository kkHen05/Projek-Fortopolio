/**
 * =========================================================================
 * ANIMATIONS.JS — KONFIGURASI LENIS & GSAP SCROLLTRIGGER
 * Intensitas: Moderate (Halus, terkontrol, dan menjaga keterbacaan)
 * =========================================================================
 */

document.addEventListener("DOMContentLoaded", function () {
  // Cek preferensi aksesibilitas pengguna (prefers-reduced-motion)
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* =======================================================================
     BAGIAN A: LENIS SMOOTH SCROLLING
     =======================================================================
     NOTE PEMBELAJARAN — LENIS:
     1. Apa fungsi Lenis?
        Lenis adalah library ringan untuk membuat pergerakan scroll mouse
        dan trackpad terasa lebih halus (smooth scrolling) tanpa merusak
        perilaku scroll bawaan browser.
     2. Cara inisialisasi Lenis:
        Cukup membuat instance `new Lenis({ duration, smoothWheel, ... })`.
     3. Hubungan Lenis dengan requestAnimationFrame (RAF):
        Lenis menghitung posisi scroll di setiap frame layar (biasanya 60fps+).
        Di sini kita menghubungkannya ke `gsap.ticker.add(...)` yang di balik
        layar menggunakan `requestAnimationFrame` agar sinkron dengan GSAP.
     4. Cara menghubungkan Lenis dengan GSAP ScrollTrigger:
        Setiap kali Lenis melakukan scroll (`lenis.on("scroll", ...)`), kita
        memanggil `ScrollTrigger.update` supaya animasi berbasis posisi scroll
        selalu akurat.
     ======================================================================= */
  let lenis = null;

  if (!prefersReducedMotion && typeof Lenis !== "undefined") {
    lenis = new Lenis({
      duration: 1.05, // Kecepatan smooth scroll (lebih kecil = lebih cepat)
      easing: function (t) {
        return Math.min(1, 1.001 - Math.pow(2, -10 * t));
      },
      smoothWheel: true,
      touchMultiplier: 1.2,
      // Izinkan scroll native di dalam Bootstrap Modal atau elemen [data-lenis-prevent]
      prevent: function (node) {
        return Boolean(
          node && node.closest("#projectDetailModal, [data-lenis-prevent]")
        );
      }
    });

    // Hubungkan event scroll Lenis ke GSAP ScrollTrigger
    if (typeof ScrollTrigger !== "undefined") {
      lenis.on("scroll", ScrollTrigger.update);
    }

    // Jalankan loop Lenis melalui ticker GSAP (berbasis requestAnimationFrame)
    if (typeof gsap !== "undefined") {
      gsap.ticker.add(function (time) {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    } else {
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }
  }

  // Pastikan seluruh anchor navigation (#home, #about, dll.) bekerja mulus
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      const targetId = this.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (!targetElement) return;

      event.preventDefault();

      if (lenis) {
        lenis.scrollTo(targetElement, { offset: -20 });
      } else {
        targetElement.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
      }
    });
  });

  // Tombol Back to Top di Footer
  const backToTopBtn = document.getElementById("backToTopBtn");
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", function () {
      if (lenis) {
        lenis.scrollTo(0);
      } else {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? "auto" : "smooth"
        });
      }
    });
  }

  // Hentikan sementara Lenis saat Bootstrap Modal terbuka agar scroll di dalam
  // modal tidak bentrok dengan scroll halaman utama
  const projectModalEl = document.getElementById("projectDetailModal");
  if (projectModalEl && lenis) {
    projectModalEl.addEventListener("show.bs.modal", function () {
      lenis.stop();
    });
    projectModalEl.addEventListener("hidden.bs.modal", function () {
      lenis.start();
    });
  }

  /* =======================================================================
     BAGIAN B: GSAP & SCROLLTRIGGER ANIMATIONS
     =======================================================================
     NOTE PEMBELAJARAN — GSAP:
     1. Apa itu GSAP?
        GSAP (GreenSock Animation Platform) adalah library JavaScript untuk
        membuat animasi web yang halus dan stabil di berbagai browser.
     2. Apa fungsi gsap.from() dan gsap.fromTo()?
        - `gsap.from(target, {...})`: Memulai animasi DARI nilai yang kita
          tentukan (misal opacity: 0, y: 24) menuju tampilan normal CSS-nya.
        - `gsap.fromTo(target, fromVars, toVars)`: Menentukan titik awal DAN
          titik akhir animasi secara eksplisit.
     3. Apa fungsi ScrollTrigger?
        Plugin GSAP yang memicu animasi hanya ketika elemen masuk ke area
        layar (viewport) saat pengguna melakukan scroll.
     4. Apa arti trigger, start, dan stagger?
        - `trigger`: Elemen HTML yang menjadi patokan kapan animasi dimulai.
        - `start: "top 86%"`: Animasi mulai saat bagian atas (`top`) elemen
          menyentuh 86% tinggi layar dari atas.
        - `stagger: 0.08`: Memberi jeda 0.08 detik antar elemen (atau antar kata)
          agar muncul secara berurutan, tidak bersamaan.
     5. Bagaimana cara mengubah kecepatan animasi?
        Ubah nilai `duration` (dalam detik). Angka lebih kecil = lebih cepat,
        angka lebih besar = lebih lambat.
     ======================================================================= */
  if (prefersReducedMotion || typeof gsap === "undefined") {
    return;
  }

  if (typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  // 1. Hero Section Introduction (Stagger saat halaman pertama kali dibuka)
  gsap.from(".gsap-hero", {
    y: 22,
    opacity: 0,
    duration: 0.7,
    stagger: 0.1,
    ease: "power3.out",
    clearProps: "transform,opacity"
  });

  gsap.from(".gsap-hero-photo", {
    y: 24,
    opacity: 0,
    duration: 0.85,
    delay: 0.18,
    ease: "power3.out",
    clearProps: "transform,opacity"
  });

  // Jika ScrollTrigger belum termuat, hentikan di sini agar konten tetap terlihat
  if (typeof ScrollTrigger === "undefined") {
    return;
  }

  // 2. Word-by-Word Heading Reveal pada Judul Section
  const revealHeadings = document.querySelectorAll(".reveal-heading");
  revealHeadings.forEach(function (heading) {
    const rawText = heading.textContent.trim();
    if (!rawText) return;

    // Simpan teks asli di aria-label agar tetap ramah screen reader & SEO
    heading.setAttribute("aria-label", rawText);

    // Pecah teks menjadi span per kata
    const words = rawText.split(/\s+/);
    heading.innerHTML = words
      .map(function (word) {
        return `<span class="reveal-word" aria-hidden="true">${word}</span>`;
      })
      .join(" ");

    const wordElements = heading.querySelectorAll(".reveal-word");

    gsap.from(wordElements, {
      y: 20,
      opacity: 0,
      duration: 0.55, // Ubah angka ini untuk mengatur kecepatan animasi kata
      stagger: 0.09,  // Jeda antar kata dalam detik
      ease: "power3.out",
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: heading,
        start: "top 88%",
        once: true // Animasi hanya berjalan sekali agar nyaman saat scroll balik
      }
    });
  });

  // 3. Fade Up Umum untuk Paragraf About, Education Card, Contact Cards, dll.
  const fadeUpElements = document.querySelectorAll(".gsap-fade-up");
  fadeUpElements.forEach(function (el) {
    gsap.from(el, {
      y: 24,
      opacity: 0,
      duration: 0.65,
      ease: "power2.out",
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        once: true
      }
    });
  });

  // 4. Stagger Reveal untuk Kartu Skill
  gsap.from(".gsap-skill-card", {
    y: 24,
    opacity: 0,
    duration: 0.6,
    stagger: 0.08,
    ease: "power2.out",
    clearProps: "transform,opacity",
    scrollTrigger: {
      trigger: "#skills",
      start: "top 75%",
      once: true
    }
  });

  // 5. Stagger Reveal untuk Kartu Proyek
  gsap.from(".gsap-project-card", {
    y: 26,
    opacity: 0,
    duration: 0.6,
    stagger: 0.08,
    ease: "power2.out",
    clearProps: "transform,opacity",
    scrollTrigger: {
      trigger: "#projectsGrid",
      start: "top 84%",
      once: true
    }
  });
});
