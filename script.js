document.addEventListener("DOMContentLoaded", () => {
  const stickyHeader = document.querySelector(".sticky-header");

  function setHeaderHeight() {
    if (stickyHeader) {
      const headerHeight = stickyHeader.offsetHeight + 20;
      document.documentElement.style.setProperty(
        "--header-height",
        `${headerHeight}px`
      );
    }
  }
  setHeaderHeight();
  window.addEventListener("resize", setHeaderHeight);

  const productGridForSort = document.querySelector(".shop-page-grid");
  const originalProductOrder = productGridForSort
    ? Array.from(productGridForSort.querySelectorAll(".shop-item"))
    : [];

  const carouselContainer = document.querySelector(".carousel-container");
  const slidesContainer = document.querySelector(".carousel-slides");
  let originalSlides = document.querySelectorAll(".carousel-slide");
  const nextBtn = document.querySelector(".carousel-control.next");
  const prevBtn = document.querySelector(".carousel-control.prev");
  const dotsContainer = document.querySelector(".carousel-dots");

  if (carouselContainer && slidesContainer && originalSlides.length > 0) {
    let slideCount = originalSlides.length;
    let currentSlide = 1;
    let slideInterval;
    let isAnimating = false;

    const firstClone = originalSlides[0].cloneNode(true);
    const lastClone = originalSlides[slideCount - 1].cloneNode(true);
    firstClone.classList.add("clone");
    lastClone.classList.add("clone");

    slidesContainer.appendChild(firstClone);
    slidesContainer.prepend(lastClone);

    slidesContainer.style.transition = "none";
    slidesContainer.style.transform = `translateX(-${currentSlide * 100}%)`;

    if (dotsContainer) {
      originalSlides.forEach((_, index) => {
        const dot = document.createElement("button");
        dot.classList.add("carousel-dot");
        if (index === 0) dot.classList.add("active");
        dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
        dot.addEventListener("click", () => {
          if (isAnimating) return;
          currentSlide = index + 1;
          goToSlide();
          resetInterval();
        });
        dotsContainer.appendChild(dot);
      });
    }

    const dots = document.querySelectorAll(".carousel-dot");

    function goToSlide() {
      if (!slidesContainer) return;
      slidesContainer.style.transition = "transform 0.5s ease-in-out";
      slidesContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
      isAnimating = true;
      updateDots();
    }

    function startSlideShow() {
      clearInterval(slideInterval);
      slideInterval = setInterval(() => {
        if (!slidesContainer) {
          clearInterval(slideInterval);
          return;
        }
        if (isAnimating) return;
        currentSlide++;
        goToSlide();
      }, 3000);
    }

    function resetInterval() {
      clearInterval(slideInterval);
      startSlideShow();
    }

    function updateDots() {
      if (dots.length > 0) {
        dots.forEach((dot, index) => {
          let dotIndex = (currentSlide - 1 + slideCount) % slideCount;
          if (index === dotIndex) dot.classList.add("active");
          else dot.classList.remove("active");
        });
      }
    }

    slidesContainer.addEventListener("transitionend", () => {
      if (!slidesContainer) return;
      if (currentSlide >= slideCount + 1) {
        slidesContainer.style.transition = "none";
        currentSlide = 1;
        slidesContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
      }
      if (currentSlide <= 0) {
        slidesContainer.style.transition = "none";
        currentSlide = slideCount;
        slidesContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
      }
      isAnimating = false;
      requestAnimationFrame(() => requestAnimationFrame(updateDots));
    });

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (isAnimating) return;
        currentSlide++;
        goToSlide();
        resetInterval();
      });
    }
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (isAnimating) return;
        currentSlide--;
        goToSlide();
        resetInterval();
      });
    }
    carouselContainer.addEventListener("mouseenter", () =>
      clearInterval(slideInterval)
    );
    carouselContainer.addEventListener("mouseleave", () => startSlideShow());
    setTimeout(startSlideShow, 100);
  }

  const hamburgerBtn = document.querySelector(".hamburger-menu");
  const mobileNav = document.getElementById("mobile-nav");

  if (hamburgerBtn && mobileNav) {
    hamburgerBtn.addEventListener("click", () => {
      const isHidden = mobileNav.classList.contains("mobile-menu-hidden");
      if (isHidden) {
        mobileNav.classList.remove("mobile-menu-hidden");
        hamburgerBtn.setAttribute("aria-expanded", "true");
        hamburgerBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
      } else {
        mobileNav.classList.add("mobile-menu-hidden");
        hamburgerBtn.setAttribute("aria-expanded", "false");
        hamburgerBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
      }
    });
  } else {
    if (!hamburgerBtn)
      console.error("Hamburger button (.hamburger-menu) not found!");
    if (!mobileNav)
      console.error("Mobile navigation menu (id='mobile-nav') not found!");
  }

  const loginTrigger = document.getElementById("login-trigger");
  const loginTriggerMobile = document.getElementById("login-trigger-mobile");
  const loginModal = document.getElementById("login-modal");
  const closeBtn = loginModal ? loginModal.querySelector(".close-btn") : null;

  function openModal() {
    if (loginModal) loginModal.classList.remove("hidden");
  }
  function closeModal() {
    if (loginModal) loginModal.classList.add("hidden");
  }

  if (loginModal && closeBtn && (loginTrigger || loginTriggerMobile)) {
    if (loginTrigger) {
      loginTrigger.addEventListener("click", (event) => {
        event.preventDefault();
        openModal();
      });
    }
    if (loginTriggerMobile) {
      loginTriggerMobile.addEventListener("click", (event) => {
        event.preventDefault();
        openModal();
        if (
          hamburgerBtn &&
          mobileNav &&
          !mobileNav.classList.contains("mobile-menu-hidden")
        ) {
          mobileNav.classList.add("mobile-menu-hidden");
          hamburgerBtn.setAttribute("aria-expanded", "false");
          hamburgerBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
        }
      });
    }
    closeBtn.addEventListener("click", closeModal);
    loginModal.addEventListener("click", (event) => {
      if (event.target === loginModal) closeModal();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !loginModal.classList.contains("hidden"))
        closeModal();
    });
  } else {
    if (!loginTrigger && !loginTriggerMobile)
      console.error(
        "Login trigger button (id='login-trigger' or id='login-trigger-mobile') not found!"
      );
    if (!loginModal)
      console.error("Login modal element (id='login-modal') not found!");
    if (loginModal && !closeBtn)
      console.error("Close button (.close-btn) inside login modal not found!");
  }

  const swatches = document.querySelectorAll(".color-swatch");

  swatches.forEach((swatch) => {
    swatch.addEventListener("click", () => {
      const parentContainer = swatch.closest(".color-swatch-container");
      if (!parentContainer) return;
      parentContainer
        .querySelectorAll(".color-swatch")
        .forEach((s) => s.classList.remove("active"));
      swatch.classList.add("active");
    });
  });

  const allProductItems = originalProductOrder;

  const filterAllLink = document.getElementById("filter-all");
  const filterFeaturedCheck = document.getElementById("filter-featured");
  const typeFilters = document.querySelectorAll(".type-filter");

  let requestMode = false;

  function clearInlineDisplay() {
    allProductItems.forEach((item) => (item.style.display = ""));
  }

  function updateProductVisibility() {
    if (requestMode) return;
    clearInlineDisplay();

    const showFeatured = filterFeaturedCheck && filterFeaturedCheck.checked;
    const checkedCategories = [];
    typeFilters.forEach((checkbox) => {
      if (checkbox.checked) checkedCategories.push(checkbox.dataset.filter);
    });

    allProductItems.forEach((item) => {
      const isFeatured = item.dataset.featured === "true";
      const category = item.dataset.category;

      if (showFeatured) {
        if (isFeatured) {
          item.classList.remove("hidden");
        } else {
          item.classList.add("hidden");
        }
      } else if (checkedCategories.length > 0) {
        if (checkedCategories.includes(category)) {
          item.classList.remove("hidden");
        } else {
          item.classList.add("hidden");
        }
      } else {
        item.classList.remove("hidden");
      }
    });
  }

  if (filterAllLink) {
    filterAllLink.addEventListener("click", (e) => {
      e.preventDefault();
      requestMode = false;
      if (filterFeaturedCheck) filterFeaturedCheck.checked = false;
      typeFilters.forEach((checkbox) => (checkbox.checked = false));

      allProductItems.forEach((item) => {
        item.style.display = "";
        item.classList.remove("hidden");
      });

      updateProductVisibility();

      const headerH2 = document.querySelector(".shop-header h2");
      if (headerH2) headerH2.textContent = "All Products";
    });
  }

  if (filterFeaturedCheck) {
    filterFeaturedCheck.addEventListener("click", () => {
      requestMode = false;
      clearInlineDisplay();
      if (filterFeaturedCheck.checked)
        typeFilters.forEach((checkbox) => (checkbox.checked = false));
      updateProductVisibility();
    });
  }

  typeFilters.forEach((checkbox) => {
    checkbox.addEventListener("click", () => {
      requestMode = false;
      clearInlineDisplay();
      if (checkbox.checked && filterFeaturedCheck)
        filterFeaturedCheck.checked = false;
      updateProductVisibility();
    });
  });

  let requestItemsLink = document.getElementById("request-items");
  if (!requestItemsLink) {
    requestItemsLink = Array.from(
      document.querySelectorAll(".browse-nav a")
    ).find((a) => a.textContent.trim().toLowerCase() === "request items");
  }

  if (requestItemsLink) {
    requestItemsLink.addEventListener("click", (e) => {
      e.preventDefault();
      requestMode = true;

      if (filterFeaturedCheck) filterFeaturedCheck.checked = false;
      typeFilters.forEach((cb) => (cb.checked = false));

      const currentlyVisible = allProductItems.filter((item) => {
        const cs = window.getComputedStyle(item);
        const isInlineHidden =
          cs.display === "none" || item.style.display === "none";
        const hasHiddenClass = item.classList.contains("hidden");
        return !isInlineHidden && !hasHiddenClass;
      });

      const sourceList =
        currentlyVisible.length > 0 ? currentlyVisible : allProductItems;

      allProductItems.forEach((item) => {
        item.style.display = "none";
        item.classList.remove("hidden");
      });

      sourceList.slice(0, 3).forEach((item) => {
        item.style.display = "";
      });

      const headerH2 = document.querySelector(".shop-header h2");
      if (headerH2) headerH2.textContent = "Requested items";

      const grid = document.querySelector(".product-grid");
      if (grid) grid.scrollIntoView({ behavior: "smooth" });
    });
  }

  const sortContainer = document.getElementById("custom-sort");
  const sortTrigger = document.querySelector(".sort-trigger");
  const sortOptions = document.getElementById("sort-options");
  const sortByText = document.getElementById("sort-by-text");
  const productGrid = document.querySelector(".shop-page-grid");

  if (
    sortContainer &&
    sortTrigger &&
    sortOptions &&
    sortByText &&
    productGrid
  ) {
    function getPrice(productCard) {
      const priceEl = productCard.querySelector(".price");
      if (!priceEl) return 0;

      const delTag = priceEl.querySelector("del");
      let priceText;

      if (delTag) {
        priceText = priceEl.textContent.split("$").pop().trim();
      } else {
        priceText = priceEl.textContent.replace("$", "").trim();
      }

      return parseFloat(priceText) || 0;
    }

    function sortProducts(sortByValue) {
      let productsToSort = Array.from(
        productGrid.querySelectorAll(".shop-item")
      );
      let sortedProducts = [];

      switch (sortByValue) {
        case "price-low-high":
          sortedProducts = productsToSort.sort(
            (a, b) => getPrice(a) - getPrice(b)
          );
          break;
        case "price-high-low":
          sortedProducts = productsToSort.sort(
            (a, b) => getPrice(b) - getPrice(a)
          );
          break;
        case "name-a-z":
          sortedProducts = productsToSort.sort((a, b) =>
            a
              .querySelector("h3")
              .textContent.localeCompare(b.querySelector("h3").textContent)
          );
          break;
        case "name-z-a":
          sortedProducts = productsToSort.sort((a, b) =>
            b
              .querySelector("h3")
              .textContent.localeCompare(a.querySelector("h3").textContent)
          );
          break;
        case "recommended":
        case "newest":
        default:
          sortedProducts = originalProductOrder;
          break;
      }

      sortedProducts.forEach((product) => {
        productGrid.appendChild(product);
      });
    }

    sortTrigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const isHidden = sortOptions.classList.contains("hidden");
      if (isHidden) {
        sortOptions.classList.remove("hidden");
        sortTrigger.setAttribute("aria-expanded", "true");
      } else {
        sortOptions.classList.add("hidden");
        sortTrigger.setAttribute("aria-expanded", "false");
      }
    });

    sortOptions.addEventListener("click", (e) => {
      if (e.target.tagName === "LI") {
        const li = e.target;
        const selectedValue = li.dataset.value;
        const selectedText = li.textContent;

        sortByText.textContent = `Sort by: ${selectedText}`;

        sortOptions.querySelector("li.active").classList.remove("active");
        li.classList.add("active");

        sortOptions.classList.add("hidden");
        sortTrigger.setAttribute("aria-expanded", "false");

        sortProducts(selectedValue);
      }
    });

    document.addEventListener("click", (e) => {
      if (
        !sortContainer.contains(e.target) &&
        !sortOptions.classList.contains("hidden")
      ) {
        sortOptions.classList.add("hidden");
        sortTrigger.setAttribute("aria-expanded", "false");
      }
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const quickViewModal = document.getElementById("quick-view-modal");
  if (!quickViewModal) {
    return;
  }

  const quickViewTriggers = document.querySelectorAll(".quick-view-overlay");
  const closeQuickViewBtn = quickViewModal.querySelector(".close-btn");

  const modalImage = document.getElementById("modal-product-image");
  const modalTitle = document.getElementById("modal-product-title");
  const modalPrice = document.getElementById("modal-product-price");
  const modalSku = document.getElementById("modal-product-sku");
  const modalDetailsLink = document.getElementById("modal-view-details");
  const quantityInput = document.getElementById("modal-quantity");
  const minusBtn = document.getElementById("modal-quantity-minus");
  const plusBtn = document.getElementById("modal-quantity-plus");

  const modalDotsContainer = quickViewModal.querySelector(".modal-image-dots");
  const modalDots = modalDotsContainer.querySelectorAll(".dot");
  let productImages = [];

  function openQuickView(event) {
    const card = event.target.closest(".product-card");
    if (!card) return;

    const title = card.querySelector("h3").textContent;
    const price = card.querySelector(".price").textContent;

    const imagesInCard = card.querySelectorAll(
      ".product-image-container .product-image"
    );

    productImages = [];
    imagesInCard.forEach((img) => {
      productImages.push(img.src);
    });

    const sku = card.dataset.sku || "0002";
    const productUrl = card.querySelector("a.add-to-cart-btn").href || "#";
    modalTitle.textContent = title;
    modalPrice.textContent = price;
    modalSku.textContent = sku;
    modalDetailsLink.href = productUrl;

    if (productImages.length > 0) {
      modalImage.src = productImages[0];
      modalImage.alt = title;
    }

    modalDots.forEach((dot, index) => {
      if (index === 0) {
        dot.classList.add("active");
      } else {
        dot.classList.remove("active");
      }

      if (index >= productImages.length) {
        dot.style.display = "none";
      } else {
        dot.style.display = "inline-block";
      }
    });

    if (productImages.length <= 1) {
      modalDotsContainer.style.display = "none";
    } else {
      modalDotsContainer.style.display = "block";
    }

    quantityInput.value = "1";
    quickViewModal.classList.remove("hidden");
  }

  function closeQuickView() {
    quickViewModal.classList.add("hidden");
  }

  function changeModalImage(event) {
    const clickedDot = event.target;

    if (!clickedDot.classList.contains("dot") || !clickedDot.dataset.slideIndex)
      return;

    const slideIndex = parseInt(clickedDot.dataset.slideIndex);

    if (productImages[slideIndex]) {
      modalImage.src = productImages[slideIndex];

      modalDots.forEach((dot) => dot.classList.remove("active"));
      clickedDot.classList.add("active");
    }
  }

  quickViewTriggers.forEach((trigger) => {
    trigger.addEventListener("click", openQuickView);
  });

  closeQuickViewBtn.addEventListener("click", closeQuickView);

  quickViewModal.addEventListener("click", (event) => {
    if (event.target === quickViewModal) {
      closeQuickView();
    }
  });

  modalDotsContainer.addEventListener("click", changeModalImage);

  minusBtn.addEventListener("click", () => {
    let currentValue = parseInt(quantityInput.value);
    if (currentValue > 1) {
      quantityInput.value = currentValue - 1;
    }
  });

  plusBtn.addEventListener("click", () => {
    let currentValue = parseInt(quantityInput.value);
    quantityInput.value = currentValue + 1;
  });

  const swatches = quickViewModal.querySelectorAll(".color-swatch");
  swatches.forEach((swatch) => {
    swatch.addEventListener("click", () => {
      swatches.forEach((s) => s.classList.remove("active"));
      swatch.classList.add("active");
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const filterToggles = document.querySelectorAll(
    ".shop-sidebar .filter-toggle"
  );

  function toggleFilterPanel(toggleBtn) {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    const contentPanel = toggleBtn.nextElementSibling;
    const icon = toggleBtn.querySelector("i");

    if (isExpanded) {
      toggleBtn.setAttribute("aria-expanded", "false");
      icon.classList.remove("fa-minus");
      icon.classList.add("fa-plus");

      contentPanel.style.maxHeight = "0px";
      contentPanel.style.paddingTop = "0px";
      contentPanel.style.paddingBottom = "0px";
    } else {
      toggleBtn.setAttribute("aria-expanded", "true");
      icon.classList.remove("fa-plus");
      icon.classList.add("fa-minus");

      contentPanel.style.paddingTop = "10px";
      contentPanel.style.paddingBottom = "15px";

      contentPanel.style.maxHeight = contentPanel.scrollHeight + "px";
    }
  }

  filterToggles.forEach((toggle) => {
    const contentPanel = toggle.nextElementSibling;
    const icon = toggle.querySelector("i");

    toggle.setAttribute("aria-expanded", "false");
    icon.classList.remove("fa-minus");
    icon.classList.add("fa-plus");
    contentPanel.style.maxHeight = "0px";
    contentPanel.style.paddingTop = "0px";
    contentPanel.style.paddingBottom = "0px";

    contentPanel.style.transition = "none";

    setTimeout(() => {
      contentPanel.style.transition =
        "max-height 0.3s ease-out, padding 0.3s ease-out";
    }, 50);

    toggle.addEventListener("click", () => {
      toggleFilterPanel(toggle);
    });
  });
});
