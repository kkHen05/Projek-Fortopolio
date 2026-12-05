/**
 * =========================================================================
 * SCRIPT.JS — LOGIKA INTERAKSI & DATA PROYEK
 * Berisi:
 * 1. Data 7 Proyek (mudah diedit & ditambah)
 * 2. Render Kartu Proyek, Filter Kategori, & Modal Detail
 * 3. Dark / Light Mode Toggle + localStorage
 * 4. Active Navigation Detection & Mobile Menu Toggle
 * 5. Dynamic Copyright Year
 * =========================================================================
 */

/* =========================================================================
   1. DATA PROYEK (MUDAH DIEDIT & DITAMBAH)
   Untuk menambahkan proyek baru, cukup salin salah satu objek di dalam array
   PROJECTS_DATA di bawah ini dan ubah nilainya sesuai kebutuhan.
   Properti `image` bersifat OPSIONAL:
   - Isi dengan path gambar jika tersedia (contoh: "assets/images/kantin.png").
   - Biarkan "" jika belum memiliki screenshot (otomatis memakai placeholder).
   ========================================================================= */
const PROJECTS_DATA = [
  {
    id: 1,
    code: "PROJECT 01",
    title: "GABIN CREAM",
    category: "Web Development",
    filterGroup: "Web Development",
    image: "assets/images/gabin.png", // Opsional: isi path gambar proyek jika sudah tersedia
    icon: "bi-shop-window",
    caption: "Product Showcase Landing Page",
    techLabel: "Teknologi",
    technologies: ["Framer AI"],
    shortStatus: "Tahap Awal (Framer AI)",
    statusDetail:
      "Website awal dikembangkan menggunakan Framer AI. Fitur pengembangan lanjutan masih dalam perencanaan.",
    description:
      "Website penjualan produk es krim gabin yang dirancang untuk memperkenalkan produk dan memberikan informasi kepada calon pelanggan.",
    sections: [
      {
        heading: "Fitur dan Bagian Saat Ini",
        items: ["Home", "Produk", "Tentang Kami"],
      },
      {
        heading: "Pengembangan Lanjutan (Direncanakan)",
        items: ["Shopping Cart", "Checkout", "Pemesanan melalui WhatsApp"],
      },
    ],
  },
  {
    id: 2,
    code: "PROJECT 02",
    title: "PERSONAL BOOKMARK DASHBOARD",
    category: "Web Development",
    filterGroup: "Web Development",
    image: "assets/images/marklist.png", // Opsional: isi path gambar proyek jika sudah tersedia
    icon: "bi-bookmarks",
    caption: "Organized Link & Bookmark Workspace",
    techLabel: "Teknologi yang Direncanakan",
    technologies: ["HTML", "CSS", "JavaScript", "IndexedDB"],
    shortStatus: "Mandiri (Planned / In Dev)",
    statusDetail:
      "Proyek pengembangan mandiri. Fitur penyimpanan dan kustomisasi lanjutan saat ini berstatus direncanakan (planned).",
    description:
      "Dashboard personal untuk mengelola dan mengorganisasi kumpulan website serta bookmark agar lebih mudah diakses.",
    sections: [
      {
        heading: "Konsep Fitur",
        items: [
          "Kategori Kuliah",
          "Kategori Coding",
          "Kategori Karier",
          "Kategori Bisnis",
          "Pengelompokan link menggunakan card",
        ],
      },
      {
        heading: "Rencana Pengembangan (Planned)",
        items: [
          "Drag and Drop",
          "Upload Background",
          "Local Storage atau IndexedDB",
        ],
      },
    ],
  },
  {
    id: 3,
    code: "PROJECT 03",
    title: "KANTIN IDAMAN",
    category: "Web Application",
    filterGroup: "Web Application",
    image: "assets/images/kantin jsp.png",
    icon: "bi-cup-hot",
    caption: "Campus Canteen Ordering System",
    techLabel: "Teknologi",
    technologies: ["Java JSP", "MySQL", "XAMPP"],
    shortStatus: "Proyek Akademik",
    statusDetail: "Proyek akademik.",
    description:
      "Aplikasi pemesanan makanan untuk lingkungan kantin kampus yang membantu pengelolaan menu dan pesanan.",
    sections: [
      {
        heading: "Fitur Utama",
        items: [
          "Pengelolaan menu makanan",
          "Sistem pemesanan makanan",
          "Hak akses admin dan pengguna",
          "Pengelolaan status pesanan",
        ],
      },
      {
        heading: "Alur Status Pesanan",
        items: ["Menunggu", "Diproses", "Dikirim", "Selesai"],
      },
    ],
  },
  {
    id: 4,
    code: "PROJECT 04",
    title: "BANK SAMPAH WARGA",
    category: "Mobile Application",
    filterGroup: "Mobile Application",
    image: "assets/images/saharta.png",
    icon: "bi-recycle",
    caption: "Mobile Waste Transaction & Points App",
    techLabel: "Teknologi",
    technologies: ["Flutter", "Firebase", "Firebase Authentication"],
    shortStatus: "Proyek Akademik",
    statusDetail: "Proyek akademik.",
    description:
      "Aplikasi mobile untuk membantu pencatatan transaksi sampah warga dan pengelolaan poin berdasarkan jenis serta berat sampah.",
    sections: [
      {
        heading: "Fitur Aplikasi",
        items: [
          "Autentikasi menggunakan Firebase Email/Password",
          "Pencatatan transaksi sampah",
          "Perhitungan poin berdasarkan jenis sampah",
          "Perhitungan poin berdasarkan berat sampah",
          "Input berat sampah dilakukan secara manual",
        ],
      },
    ],
  },
  {
    id: 5,
    code: "PROJECT 05",
    title: "ANALISIS DATA HARGA TIKET PESAWAT CGK-DPS",
    category: "Data Analysis",
    filterGroup: "Data",
    image: "assets/images/bi.png",
    icon: "bi-airplane",
    caption: "CGK → DPS Price Comparison Dataset",
    techLabel: "Teknologi",
    technologies: ["Microsoft Excel", "Pivot Table", "Python", "SPSS"],
    shortStatus: "Proyek Akademik",
    statusDetail: "Proyek akademik.",
    description:
      "Proyek analisis dan perbandingan harga tiket pesawat rute Jakarta (CGK) menuju Denpasar (DPS).",
    sections: [
      {
        heading: "Ruang Lingkup",
        items: [
          "Pengumpulan data harga tiket periode 13–26 April 2026",
          "Sumber data Trip.com",
          "Sumber data Tiket.com",
          "Sumber data Agoda",
          "Pengolahan data menggunakan Excel dan Python",
          "Analisis serta perbandingan harga tiket",
        ],
      },
    ],
  },
  {
    id: 6,
    code: "PROJECT 06",
    title: "PYTHON DATA PROCESSING",
    category: "Data Processing",
    filterGroup: "Data",
    image: "assets/images/python.png",
    icon: "bi-filetype-py",
    caption: "Dataset Grouping & Aggregation Lab",
    techLabel: "Teknologi",
    technologies: ["Python", "Google Colab", "Pandas"],
    shortStatus: "Latihan Akademik",
    statusDetail: "Latihan akademik.",
    description:
      "Latihan akademik mengenai pengolahan dataset menggunakan Python untuk memahami proses pengelompokan dan penyajian data.",
    sections: [
      {
        heading: "Materi yang Dipelajari",
        items: [
          "Penggunaan Pandas",
          "GroupBy",
          "Pivot",
          "Pengelompokan dataset",
          "Penyajian data",
        ],
      },
    ],
  },
  {
    id: 7,
    code: "PROJECT 07",
    title: "BRI LIFE INFORMATION SECURITY AUDIT",
    category: "Information Security Audit",
    filterGroup: "Information Security Audit",
    image: "assets/images/audit.png",
    icon: "bi-shield-check",
    caption: "COBIT & ISO/IEC 27001 Case Audit",
    techLabel: "Teknologi dan Framework",
    technologies: ["COBIT", "ISO/IEC 27001", "Risk Analysis"],
    shortStatus: "Proyek Akademik",
    statusDetail: "Proyek akademik.",
    description:
      "Analisis audit keamanan sistem informasi terhadap kasus dugaan kebocoran data BRI Life tahun 2021.",
    sections: [
      {
        heading: "Ruang Lingkup Audit",
        items: [
          "Identifikasi temuan audit",
          "Analisis kondisi keamanan informasi",
          "Identifikasi risiko",
          "Analisis kontrol keamanan",
          "Penyusunan rekomendasi perbaikan",
        ],
      },
    ],
  },
];

/* =========================================================================
   2. HELPER KEAMANAN HTML
   Menghindari masalah parsing HTML saat merender string dinamis.
   ========================================================================= */
function escapeHtml(text) {
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return String(text).replace(/[&<>"']/g, function (char) {
    return map[char];
  });
}

/* =========================================================================
   3. RENDER KARTU PROYEK & MODAL DETAIL
   ========================================================================= */
function renderProjects(filterValue = "all") {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  const filteredProjects =
    filterValue === "all"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.filterGroup === filterValue);

  grid.innerHTML = filteredProjects
    .map((project) => {
      const techBadges = project.technologies
        .map((tech) => `<span class="tech-badge">${escapeHtml(tech)}</span>`)
        .join("");

      const hasImage = Boolean(project.image && project.image.trim() !== "");
      const thumbImageHtml = hasImage
        ? `<img
             src="${escapeHtml(project.image.trim())}"
             alt="Preview ${escapeHtml(project.title)}"
             class="project-thumb-img"
             loading="lazy"
           />`
        : "";

      return `
        <div class="col-md-6 col-lg-4 gsap-project-card">
          <article class="editorial-card project-card">
            <div class="project-thumb ${hasImage ? "has-image" : ""}">
              ${thumbImageHtml}
              <div class="project-thumb-top">
                <span class="project-code">${escapeHtml(project.code)}</span>
                <span class="project-category-tag">${escapeHtml(project.category)}</span>
              </div>
              <div class="project-thumb-visual">
                <span class="project-thumb-icon">
                  <i class="bi ${escapeHtml(project.icon)}" aria-hidden="true"></i>
                </span>
                <span class="project-thumb-caption">${escapeHtml(project.caption)}</span>
              </div>
            </div>

            <div class="project-body">
              <h3 class="project-title">${escapeHtml(project.title)}</h3>
              <p class="project-desc">${escapeHtml(project.description)}</p>

              <div class="project-tech-list">
                ${techBadges}
              </div>

              <div class="project-footer">
                <span class="project-status">
                  <span class="status-dot" aria-hidden="true"></span>
                  ${escapeHtml(project.shortStatus)}
                </span>
                <button
                  type="button"
                  class="btn-view-details"
                  data-project-id="${project.id}"
                >
                  View Details
                </button>
              </div>
            </div>
          </article>
        </div>
      `;
    })
    .join("");

  // Fallback otomatis ke placeholder jika path gambar tidak ditemukan
  const thumbImages = grid.querySelectorAll(".project-thumb-img");
  thumbImages.forEach((img) => {
    img.addEventListener("error", function () {
      const thumbBox = this.closest(".project-thumb");
      if (thumbBox) {
        thumbBox.classList.remove("has-image");
      }
      this.remove();
    });
  });

  // Pasang event listener untuk setiap tombol "View Details"
  const detailButtons = grid.querySelectorAll(".btn-view-details");
  detailButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const projectId = Number(this.getAttribute("data-project-id"));
      openProjectModal(projectId);
    });
  });

  // Refresh posisi ScrollTrigger setelah tinggi grid berubah akibat filter
  if (typeof ScrollTrigger !== "undefined") {
    ScrollTrigger.refresh();
  }
}

function openProjectModal(projectId) {
  const project = PROJECTS_DATA.find((item) => item.id === projectId);
  if (!project) return;

  const modalEl = document.getElementById("projectDetailModal");
  const modalCode = document.getElementById("projectModalCode");
  const modalTitle = document.getElementById("projectModalTitle");
  const modalBody = document.getElementById("projectModalBody");

  modalCode.textContent = project.code;
  modalTitle.textContent = project.title;

  const techHtml = project.technologies
    .map((tech) => `<span class="tech-badge">${escapeHtml(tech)}</span>`)
    .join("");

  const sectionsHtml = project.sections
    .map((sec) => {
      const listItems = sec.items
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join("");
      return `
        <h4 class="modal-section-heading">${escapeHtml(sec.heading)}</h4>
        <ul class="modal-list">${listItems}</ul>
      `;
    })
    .join("");

  const hasImage = Boolean(project.image && project.image.trim() !== "");
  const modalPreviewHtml = hasImage
    ? `<div class="modal-project-preview mb-3">
         <img
           src="${escapeHtml(project.image.trim())}"
           alt="Preview ${escapeHtml(project.title)}"
           class="modal-project-img"
         />
       </div>`
    : "";

  modalBody.innerHTML = `
    ${modalPreviewHtml}
    <div class="modal-meta-row">
      <span class="modal-meta-chip">
        <i class="bi bi-folder2-open me-1 text-accent" aria-hidden="true"></i>
        Kategori: ${escapeHtml(project.category)}
      </span>
      <span class="modal-meta-chip">
        <i class="bi bi-flag me-1 text-accent" aria-hidden="true"></i>
        Status: ${escapeHtml(project.shortStatus)}
      </span>
    </div>

    <p class="mb-3">${escapeHtml(project.description)}</p>

    <h4 class="modal-section-heading">${escapeHtml(project.techLabel)}</h4>
    <div class="project-tech-list mb-3">${techHtml}</div>

    ${sectionsHtml}

    <div class="modal-note-box">
      <strong>Status Proyek:</strong> ${escapeHtml(project.statusDetail)}
    </div>
  `;

  // Sembunyikan container preview modal jika file gambar gagal dimuat
  const modalImg = modalBody.querySelector(".modal-project-img");
  if (modalImg) {
    modalImg.addEventListener("error", function () {
      const previewBox = this.closest(".modal-project-preview");
      if (previewBox) {
        previewBox.remove();
      }
    });
  }

  // Reset posisi scroll ke paling atas setiap kali modal proyek dibuka
  modalBody.scrollTop = 0;

  if (typeof bootstrap !== "undefined" && modalEl) {
    const modalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);
    modalInstance.show();
  }
}

function initProjectFilters() {
  const filterContainer = document.getElementById("projectFilters");
  if (!filterContainer) return;

  const buttons = filterContainer.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", function () {
      buttons.forEach((b) => b.classList.remove("active"));
      this.classList.add("active");

      const filterValue = this.getAttribute("data-filter");
      renderProjects(filterValue);
    });
  });
}

/* =========================================================================
   4. DARK / LIGHT MODE TOGGLE + LOCALSTORAGE
   ========================================================================= */
function initThemeToggle() {
  const toggleBtn = document.getElementById("themeToggle");
  const htmlEl = document.documentElement;
  if (!toggleBtn) return;

  function updateAriaLabel(theme) {
    toggleBtn.setAttribute(
      "aria-label",
      theme === "dark" ? "Ubah ke Light Mode" : "Ubah ke Dark Mode",
    );
  }

  const currentTheme = htmlEl.getAttribute("data-theme") || "dark";
  updateAriaLabel(currentTheme);

  toggleBtn.addEventListener("click", function () {
    const activeTheme = htmlEl.getAttribute("data-theme") || "dark";
    const nextTheme = activeTheme === "dark" ? "light" : "dark";

    htmlEl.setAttribute("data-theme", nextTheme);
    updateAriaLabel(nextTheme);

    try {
      localStorage.setItem("portfolio-theme", nextTheme);
    } catch (e) {
      // Abaikan jika penyimpanan browser dibatasi
    }
  });
}

/* =========================================================================
   5. ACTIVE NAVIGATION & MOBILE DROPDOWN MENU
   =========================================================================
   NOTE PEMBELAJARAN — CARA KERJA ACTIVE NAVIGATION:
   1. Kita mengambil semua elemen <section id="..."> dan semua link di navbar
      yang memiliki atribut `data-section`.
   2. Saat pengguna melakukan scroll, kita menghitung posisi scroll saat ini
      ditambah sedikit offset (sekitar 1/3 tinggi layar).
   3. Section yang rentang atas-bawahnya mencakup titik tersebut dianggap
      sedang aktif, lalu class `.active` diberikan ke link navbar yang sesuai.
   ========================================================================= */
function initNavigation() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link-item[data-section]");
  const mobileToggle = document.getElementById("mobileMenuToggle");
  const mobileMenu = document.getElementById("mobileNavMenu");

  function setActiveLink(sectionId) {
    navLinks.forEach((link) => {
      const targetSection = link.getAttribute("data-section");
      if (targetSection === sectionId) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  }

  function updateActiveNavOnScroll() {
    const scrollMarker = window.scrollY + window.innerHeight * 0.32;
    let currentSectionId = "home";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (
        scrollMarker >= sectionTop &&
        scrollMarker < sectionTop + sectionHeight
      ) {
        currentSectionId = section.getAttribute("id");
      }
    });

    // Jika sudah berada di bagian paling bawah halaman, pastikan Contact aktif
    if (
      window.innerHeight + window.scrollY >=
      document.body.offsetHeight - 20
    ) {
      currentSectionId = "contact";
    }

    setActiveLink(currentSectionId);
  }

  window.addEventListener("scroll", updateActiveNavOnScroll, { passive: true });
  updateActiveNavOnScroll();

  // Logika buka-tutup menu mobile
  if (mobileToggle && mobileMenu) {
    function closeMobileMenu() {
      mobileMenu.classList.remove("is-open");
      mobileToggle.setAttribute("aria-expanded", "false");
      mobileMenu.setAttribute("aria-hidden", "true");
    }

    mobileToggle.addEventListener("click", function () {
      const isOpen = mobileMenu.classList.toggle("is-open");
      mobileToggle.setAttribute("aria-expanded", String(isOpen));
      mobileMenu.setAttribute("aria-hidden", String(!isOpen));
    });

    // Tutup dropdown otomatis setelah link menu diklik
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    // Tutup dropdown jika klik di luar area navbar
    document.addEventListener("click", function (event) {
      const navWrapper = document.querySelector(".floating-nav-wrapper");
      if (navWrapper && !navWrapper.contains(event.target)) {
        closeMobileMenu();
      }
    });
  }
}

/* =========================================================================
   6. COPYRIGHT DINAMIS
   ========================================================================= */
function initDynamicYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/* =========================================================================
   INISIALISASI SAAT DOM SIAP
   ========================================================================= */
document.addEventListener("DOMContentLoaded", function () {
  initThemeToggle();
  initNavigation();
  renderProjects("all");
  initProjectFilters();
  initDynamicYear();
});
