document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mainNav = document.getElementById("mainNav");
  const navLinks = document.querySelectorAll(".nav-link");

  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", isOpen);
    });

    // ปิดเมนูมือถือเมื่อคลิกเลือกลิงก์
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Highlight Active Menu Item on Scroll
  const sections = document.querySelectorAll("section[id], footer[id]");

  const updateActiveNav = () => {
    const scrollPosition = window.scrollY + 130;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  };

  window.addEventListener("scroll", updateActiveNav);

  // 3. Order Modal Functionality (สำหรับปุ่มสั่งซื้อสินค้าและปุ่มรับสิทธิ์โปรโมชั่น)
  const orderModal = document.getElementById("orderModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const doneModalBtn = document.getElementById("doneModalBtn");
  const orderBtns = document.querySelectorAll(".order-btn");
  const selectedProductName = document.getElementById("selectedProductName");
  const selectedProductPrice = document.getElementById("selectedProductPrice");
  const orderForm = document.getElementById("orderForm");
  const orderSuccessMsg = document.getElementById("orderSuccessMsg");

  const openModal = (productName, productPrice) => {
    selectedProductName.textContent = productName;
    selectedProductPrice.textContent = productPrice;
    orderForm.hidden = false;
    orderSuccessMsg.hidden = true;
    orderForm.reset();
    orderModal.classList.add("open");
    orderModal.setAttribute("aria-hidden", "false");
  };

  const closeModal = () => {
    orderModal.classList.remove("open");
    orderModal.setAttribute("aria-hidden", "true");
  };

  orderBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const product = btn.getAttribute("data-product");
      const price = btn.getAttribute("data-price");
      openModal(product, price);
    });
  });

  if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
  if (doneModalBtn) doneModalBtn.addEventListener("click", closeModal);

  if (orderModal) {
    orderModal.addEventListener("click", (e) => {
      if (e.target === orderModal) closeModal();
    });
  }

  if (orderForm) {
    orderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      orderForm.hidden = true;
      orderSuccessMsg.hidden = false;
    });
  }
});