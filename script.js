const categoryList = ["candles", "wax", "hangers", "gypsum", "accessories"];

const translations = {
  pl: {
    documentTitle: "Kraina Wosku",
    nav: { home: "Start", products: "Produkty", about: "O mnie", contact: "Kontakt" },
    labels: {
      cart: "Koszyk",
      productsTitle: "Produkty",
      aboutTitle: "O mnie",
      cartTitle: "Twój koszyk",
      total: "Razem",
      checkout: "Przejdź do zamówienia",
      addToCart: "Dodaj",
      emptyCart: "Koszyk jest pusty.",
      noProducts: "Brak produktów w tej kategorii."
    },
    hero: {
      kicker: "Ręcznie tworzone świece",
      title: "Sklep one-page z klimatem premium",
      description: "Naturalne świece sojowe, autorskie zapachy i eleganckie opakowania. Strona jest responsywna i gotowa pod Twoje zdjęcia oraz produkty.",
      ctaLabel: "Zobacz produkty"
    },
    about: {
      text: "Cześć, jestem Ania i od 5 lat tworzę świece zapachowe. Każda seria powstaje ręcznie w małej pracowni. Stawiam na jakość surowców, prosty design i zapachy, które budują nastrój.",
      points: [
        "Produkcja ręczna w małych partiach",
        "Naturalny wosk sojowy i bawełniane knoty",
        "Personalizowane zestawy prezentowe"
      ]
    },
    footerText: "© 2026 Kraina Wosku. Wszystkie prawa zastrzeżone.",
    categoryNames: {
      candles: "Świece",
      wax: "Woski",
      hangers: "Zawieszki",
      gypsum: "Gipsy",
      accessories: "Akcesoria"
    },
    productMeta: {
      candles: { titlePrefix: "Świeca zapachowa", description: "Naturalna świeca sojowa o długim czasie palenia.", basePrice: 49 },
      wax: { titlePrefix: "Wosk zapachowy", description: "Intensywny aromat do kominka i ciepłego wnętrza.", basePrice: 19 },
      hangers: { titlePrefix: "Zawieszka zapachowa", description: "Subtelny zapach do szafy, łazienki lub auta.", basePrice: 24 },
      gypsum: { titlePrefix: "Dekor gipsowy", description: "Ręcznie odlewany element dekoracyjny do domu.", basePrice: 29 },
      accessories: { titlePrefix: "Akcesorium", description: "Praktyczny dodatek do pielęgnacji świec i wosków.", basePrice: 34 }
    },
    checkoutAlert: "Tutaj możesz podpiąć finalizację zamówienia."
  },
  en: {
    documentTitle: "Kraina Wosku",
    nav: { home: "Home", products: "Products", about: "About", contact: "Contact" },
    labels: {
      cart: "Cart",
      productsTitle: "Products",
      aboutTitle: "About",
      cartTitle: "Your cart",
      total: "Total",
      checkout: "Proceed to checkout",
      addToCart: "Add",
      emptyCart: "Your cart is empty.",
      noProducts: "No products in this category."
    },
    hero: {
      kicker: "Handcrafted candles",
      title: "One-page store with premium feel",
      description: "Natural soy candles, signature scents, and elegant packaging. The page is responsive and ready for your own photos and products.",
      ctaLabel: "Browse products"
    },
    about: {
      text: "Hi, I'm Anna and I've been creating scented candles for 5 years. Every collection is handcrafted in a small studio. I focus on quality ingredients, clean design, and scents that set the mood.",
      points: [
        "Handmade in small batches",
        "Natural soy wax and cotton wicks",
        "Custom gift sets"
      ]
    },
    footerText: "© 2026 Kraina Wosku. All rights reserved.",
    categoryNames: {
      candles: "Candles",
      wax: "Wax melts",
      hangers: "Hangers",
      gypsum: "Gypsum",
      accessories: "Accessories"
    },
    productMeta: {
      candles: { titlePrefix: "Scented Candle", description: "Natural soy candle with long burn time.", basePrice: 49 },
      wax: { titlePrefix: "Wax Melt", description: "Rich fragrance for your warmer and cozy interiors.", basePrice: 19 },
      hangers: { titlePrefix: "Scented Hanger", description: "Subtle scent for wardrobe, bathroom, or car.", basePrice: 24 },
      gypsum: { titlePrefix: "Gypsum Decor", description: "Hand-cast decorative element for your home.", basePrice: 29 },
      accessories: { titlePrefix: "Accessory", description: "Practical add-on for candle and wax care.", basePrice: 34 }
    },
    checkoutAlert: "You can connect your checkout flow here."
  }
};

const pageData = {
  brandName: "Kraina Wosku",
  categories: categoryList,
  heroImages: ["1732142481.jpeg", "IMG_2100.JPG", "IMG_2133.JPG", "IMG_2138.JPG", "IMG_2140.JPG"],
  aboutImage: "about-image.svg",
  social: {
    instagram: "https://instagram.com/yourprofile",
    facebook: "https://facebook.com/yourpage"
  },
  products: buildProducts(categoryList)
};

const cart = new Map();
let currentLanguage = "pl";
let activeHeroImageIndex = 0;
let heroRotationTimerId;
let activeCategory = "candles";
let currentPage = 1;
const PRODUCTS_PER_PAGE = 6;

function buildProducts(categories) {
  const images = ["product-1.svg", "product-2.svg", "product-3.svg"];
  const products = [];
  let idCounter = 1;

  categories.forEach((categoryId) => {
    for (let index = 1; index <= 9; index += 1) {
      products.push({
        id: `p${idCounter}`,
        category: categoryId,
        variant: index,
        price: 0,
        image: images[(index - 1) % images.length]
      });
      idCounter += 1;
    }
  });

  return products;
}

function getText() {
  return translations[currentLanguage];
}

function getProductText(product) {
  const meta = getText().productMeta[product.category];
  return {
    title: `${meta.titlePrefix} ${product.variant}`,
    description: meta.description,
    price: meta.basePrice + product.variant * 3
  };
}

function formatPrice(value) {
  return `${value} zł`;
}

function renderStaticText() {
  const text = getText();
  document.documentElement.lang = currentLanguage;
  document.title = text.documentTitle;

  document.getElementById("brand-name").textContent = pageData.brandName;
  document.getElementById("nav-home").textContent = text.nav.home;
  document.getElementById("nav-products").textContent = text.nav.products;
  document.getElementById("nav-about").textContent = text.nav.about;
  document.getElementById("nav-contact").textContent = text.nav.contact;

  document.getElementById("cart-label").textContent = text.labels.cart;
  document.getElementById("products-title").textContent = text.labels.productsTitle;
  document.getElementById("about-title").textContent = text.labels.aboutTitle;
  document.getElementById("cart-title").textContent = text.labels.cartTitle;
  document.getElementById("cart-total-label").textContent = text.labels.total;
  document.getElementById("checkout-btn").textContent = text.labels.checkout;

  document.getElementById("hero-kicker").textContent = text.hero.kicker;
  document.getElementById("hero-title").textContent = text.hero.title;
  document.getElementById("hero-description").textContent = text.hero.description;
  document.getElementById("hero-cta").textContent = text.hero.ctaLabel;

  document.getElementById("about-text").textContent = text.about.text;
  document.getElementById("about-image").src = pageData.aboutImage;

  const aboutPointsEl = document.getElementById("about-points");
  aboutPointsEl.innerHTML = "";
  text.about.points.forEach((point) => {
    const item = document.createElement("li");
    item.textContent = point;
    aboutPointsEl.appendChild(item);
  });

  document.getElementById("instagram-link").href = pageData.social.instagram;
  document.getElementById("facebook-link").href = pageData.social.facebook;
  document.getElementById("footer-text").textContent = text.footerText;

  document.getElementById("lang-pl").classList.toggle("active", currentLanguage === "pl");
  document.getElementById("lang-en").classList.toggle("active", currentLanguage === "en");
}

function renderCategories(categories) {
  const categoryNames = getText().categoryNames;
  const container = document.getElementById("category-filters");
  container.innerHTML = "";

  categories.forEach((categoryId) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `category-btn${categoryId === activeCategory ? " active" : ""}`;
    button.setAttribute("data-category", categoryId);
    button.textContent = categoryNames[categoryId];
    container.appendChild(button);
  });
}

function startHeroAutoRotation(images) {
  const mainImage = document.getElementById("hero-image");

  activeHeroImageIndex = 0;
  mainImage.src = images[0];

  if (heroRotationTimerId) {
    clearInterval(heroRotationTimerId);
  }

  heroRotationTimerId = setInterval(() => {
    activeHeroImageIndex = (activeHeroImageIndex + 1) % images.length;
    mainImage.src = images[activeHeroImageIndex];
  }, 3500);
}

function renderProducts(products) {
  const text = getText();
  const grid = document.getElementById("product-grid");
  grid.innerHTML = "";

  const filteredProducts = products.filter((product) => product.category === activeCategory);
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE));
  if (currentPage > totalPages) {
    currentPage = totalPages;
  }

  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const pagedProducts = filteredProducts.slice(startIndex, startIndex + PRODUCTS_PER_PAGE);

  pagedProducts.forEach((product) => {
    const productText = getProductText(product);
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-image">
        <img src="${product.image}" alt="${productText.title}" />
      </div>
      <div class="product-body">
        <h3 class="product-title">${productText.title}</h3>
        <p class="product-desc">${productText.description}</p>
        <div class="product-footer">
          <span class="price">${formatPrice(productText.price)}</span>
          <button type="button" class="add-btn" data-product-id="${product.id}">${text.labels.addToCart}</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  if (filteredProducts.length === 0) {
    grid.innerHTML = `<p>${text.labels.noProducts}</p>`;
  }

  renderPagination(totalPages);
}

function renderPagination(totalPages) {
  const pagination = document.getElementById("product-pagination");
  pagination.innerHTML = "";

  const prevButton = document.createElement("button");
  prevButton.type = "button";
  prevButton.className = "page-btn";
  prevButton.textContent = "‹";
  prevButton.setAttribute("data-page-action", "prev");
  prevButton.disabled = currentPage === 1;
  pagination.appendChild(prevButton);

  for (let page = 1; page <= totalPages; page += 1) {
    const pageButton = document.createElement("button");
    pageButton.type = "button";
    pageButton.className = `page-btn${page === currentPage ? " active" : ""}`;
    pageButton.textContent = String(page);
    pageButton.setAttribute("data-page", String(page));
    pagination.appendChild(pageButton);
  }

  const nextButton = document.createElement("button");
  nextButton.type = "button";
  nextButton.className = "page-btn";
  nextButton.textContent = "›";
  nextButton.setAttribute("data-page-action", "next");
  nextButton.disabled = currentPage === totalPages;
  pagination.appendChild(nextButton);
}

function addToCart(productId) {
  const currentQty = cart.get(productId) ?? 0;
  cart.set(productId, currentQty + 1);
  renderCart();
}

function updateCartQty(productId, nextQty) {
  if (nextQty <= 0) {
    cart.delete(productId);
  } else {
    cart.set(productId, nextQty);
  }
  renderCart();
}

function renderCart() {
  const text = getText();
  const itemsEl = document.getElementById("cart-items");
  const countEl = document.getElementById("cart-count");
  const totalEl = document.getElementById("cart-total");

  itemsEl.innerHTML = "";

  let itemCount = 0;
  let total = 0;

  cart.forEach((qty, productId) => {
    const product = pageData.products.find((item) => item.id === productId);
    if (!product) {
      return;
    }

    const productText = getProductText(product);
    itemCount += qty;
    total += productText.price * qty;

    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div class="cart-item-top">
        <p><strong>${productText.title}</strong></p>
        <p>${formatPrice(productText.price * qty)}</p>
      </div>
      <div class="qty-controls">
        <button type="button" data-action="minus" data-product-id="${product.id}">-</button>
        <span>${qty}</span>
        <button type="button" data-action="plus" data-product-id="${product.id}">+</button>
      </div>
    `;
    itemsEl.appendChild(row);
  });

  if (itemCount === 0) {
    itemsEl.innerHTML = `<p>${text.labels.emptyCart}</p>`;
  }

  countEl.textContent = String(itemCount);
  totalEl.textContent = formatPrice(total);
}

function setLanguage(language) {
  if (!translations[language] || language === currentLanguage) {
    return;
  }

  currentLanguage = language;
  renderStaticText();
  renderCategories(pageData.categories);
  renderProducts(pageData.products);
  renderCart();
}

function toggleCart(open) {
  const drawer = document.getElementById("cart-drawer");
  const backdrop = document.getElementById("cart-backdrop");
  drawer.classList.toggle("open", open);
  backdrop.classList.toggle("show", open);
}

function bindEvents() {
  document.getElementById("lang-pl").addEventListener("click", () => setLanguage("pl"));
  document.getElementById("lang-en").addEventListener("click", () => setLanguage("en"));

  document.getElementById("cart-toggle").addEventListener("click", () => toggleCart(true));
  document.getElementById("cart-close").addEventListener("click", () => toggleCart(false));
  document.getElementById("cart-backdrop").addEventListener("click", () => toggleCart(false));

  document.getElementById("product-grid").addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }

    const button = target.closest(".add-btn");
    if (!button) {
      return;
    }

    const productId = button.getAttribute("data-product-id");
    if (productId) {
      addToCart(productId);
      toggleCart(true);
    }
  });

  document.getElementById("category-filters").addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }

    const button = target.closest("button[data-category]");
    if (!button) {
      return;
    }

    const categoryId = button.getAttribute("data-category");
    if (!categoryId) {
      return;
    }

    activeCategory = categoryId;
    currentPage = 1;
    renderCategories(pageData.categories);
    renderProducts(pageData.products);
  });

  document.getElementById("product-pagination").addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }

    const pageButton = target.closest("button[data-page]");
    if (pageButton) {
      const nextPage = Number(pageButton.getAttribute("data-page"));
      if (Number.isInteger(nextPage) && nextPage > 0) {
        currentPage = nextPage;
        renderProducts(pageData.products);
      }
      return;
    }

    const actionButton = target.closest("button[data-page-action]");
    if (!actionButton) {
      return;
    }

    const action = actionButton.getAttribute("data-page-action");
    const filteredCount = pageData.products.filter((product) => product.category === activeCategory).length;
    const totalPages = Math.max(1, Math.ceil(filteredCount / PRODUCTS_PER_PAGE));

    if (action === "prev" && currentPage > 1) {
      currentPage -= 1;
    }

    if (action === "next" && currentPage < totalPages) {
      currentPage += 1;
    }

    renderProducts(pageData.products);
  });

  document.getElementById("cart-items").addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }

    const button = target.closest("button[data-action]");
    if (!button) {
      return;
    }

    const action = button.getAttribute("data-action");
    const productId = button.getAttribute("data-product-id");
    if (!action || !productId) {
      return;
    }

    const currentQty = cart.get(productId) ?? 0;
    const nextQty = action === "plus" ? currentQty + 1 : currentQty - 1;
    updateCartQty(productId, nextQty);
  });

  document.getElementById("checkout-btn").addEventListener("click", () => {
    window.alert(getText().checkoutAlert);
  });
}

function init() {
  renderStaticText();
  renderCategories(pageData.categories);
  renderProducts(pageData.products);
  renderCart();
  startHeroAutoRotation(pageData.heroImages);
  bindEvents();
}

init();
