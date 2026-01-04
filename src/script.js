document.addEventListener("DOMContentLoaded", function () {
  // --- 1. SARI YANMA (SCROLL SPY - DÜZELTİLMİŞ HALİ) ---
  var sections = document.querySelectorAll("section");
  var navLinks = document.querySelectorAll(".nav-link");
  var navDots = document.querySelectorAll(".nav-dot");

  function highlightMenu() {
    var scrollY = window.scrollY;

    sections.forEach(function (current) {
      var sectionHeight = current.offsetHeight;
      var sectionTop = current.offsetTop - 150; // Header payı
      var sectionId = current.getAttribute("id");

      // Eğer şu an bu bölümün içindeysek
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        // Hepsini temizle
        navLinks.forEach(function (link) {
          link.classList.remove("active");
        });
        navDots.forEach(function (dot) {
          dot.classList.remove("active");
        });

        // Navbar Linkini bul ve yak (HTML'de data-id var, scriptte de data-id olmalı)
        var activeLink = document.querySelector(
          '.nav-link[data-id="' + sectionId + '"]'
        );
        if (activeLink) {
          activeLink.classList.add("active");
        }

        // Sağ Bar Noktasını bul ve yak
        var activeDot = document.querySelector(
          '.nav-dot[data-id="' + sectionId + '"]'
        );
        if (activeDot) {
          activeDot.classList.add("active");
        }
      }
    });
  }

  window.addEventListener("scroll", highlightMenu);
  highlightMenu(); // Başlangıçta çalıştır

  // --- 2. SMOOTH SCROLL (TIKLAMA) ---
  var allLinks = document.querySelectorAll("a[href^='#']");

  allLinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      var targetId = this.getAttribute("href");
      var targetSection = document.querySelector(targetId);

      if (targetSection) {
        var targetPosition = targetSection.offsetTop - 80;
        window.scrollTo({ top: targetPosition, behavior: "smooth" });

        var mobileMenu = document.querySelector(".mobile-menu");
        if (mobileMenu) {
          mobileMenu.classList.remove("active");
        }
      }
    });
  });

  // --- 3. S.S.S ACCORDION ---
  var faqBtns = document.querySelectorAll(".faq-btn");
  faqBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = this.parentElement;
      item.classList.toggle("active");

      // Ok yönünü değiştirme ve içerik açma CSS ile hallediliyor
      // ama burada tetikleme yapıyoruz.
      var content = this.nextElementSibling;
      if (item.classList.contains("active")) {
        content.style.maxHeight = content.scrollHeight + "px";
      } else {
        content.style.maxHeight = null;
      }
    });
  });

  // --- 4. GALERİ SLIDER ---
  var slides = document.querySelectorAll(".slide");
  var nextBtn = document.getElementById("nextBtn");
  var prevBtn = document.getElementById("prevBtn");
  var currentSlide = 0;

  function showSlide(index) {
    if (slides.length === 0) return;

    if (index >= slides.length) currentSlide = 0;
    else if (index < 0) currentSlide = slides.length - 1;
    else currentSlide = index;

    for (var i = 0; i < slides.length; i++) {
      slides[i].classList.remove("active");
    }
    slides[currentSlide].classList.add("active");
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      showSlide(currentSlide + 1);
    });
  }
  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      showSlide(currentSlide - 1);
    });
  }

  // Otomatik geçiş (5 saniye)
  setInterval(function () {
    showSlide(currentSlide + 1);
  }, 5000);

  // --- 5. MOBİL MENÜ ---
  var hamburger = document.querySelector(".hamburger");
  var mobileMenu = document.querySelector(".mobile-menu");
  if (hamburger) {
    hamburger.addEventListener("click", function () {
      mobileMenu.classList.toggle("active");
    });
  }
});
