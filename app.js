import simbaData from "./simba_products (2).json";

const INITIAL_RENDER_COUNT = 16;
const LOAD_MORE_COUNT = 12;
const FAVORITES_KEY = "simba-favorites";
const CART_KEY = "simba-cart";

const state = {
  allProducts: [],
  filteredProducts: [],
  visibleCount: INITIAL_RENDER_COUNT,
  favorites: new Set(loadStoredIds(FAVORITES_KEY)),
  cart: new Set(loadStoredIds(CART_KEY)),
  selectedCategory: "all",
  selectedStock: "all",
  sortBy: "featured",
  searchTerm: "",
  language: "en",
};

const categoryDetails = {
  "Alcoholic Drinks": {
    icon: "AD",
    label: { en: "Alcoholic Drinks", fr: "Boissons alcoolisees", rw: "Ibinyobwa bisembuye" },
    description: {
      en: "Wines, whiskies, spirits, and premium beverage picks.",
      fr: "Vins, whiskys, spiritueux et boissons premium.",
      rw: "Divayi, whisky n'ibindi binyobwa bisembuye bihenze.",
    },
  },
  "Baby Products": {
    icon: "BP",
    label: { en: "Baby Products", fr: "Produits pour bebe", rw: "Ibikoresho by'abana" },
    description: {
      en: "Milk, wipes, toys, and everyday care products for babies.",
      fr: "Lait, lingettes, jouets et soins quotidiens pour bebe.",
      rw: "Amata, wipes, ibikinisho n'ibikenerwa by'abana buri munsi.",
    },
  },
  "Cleaning & Sanitary": {
    icon: "CS",
    label: { en: "Cleaning & Sanitary", fr: "Nettoyage et sanitaire", rw: "Isuku n'isanasiyo" },
    description: {
      en: "Laundry, tissues, soaps, wipes, and home cleaning supplies.",
      fr: "Lessive, mouchoirs, savons, lingettes et produits de nettoyage.",
      rw: "Ifu yo kumesa, impapuro, amasabune na detergents zo mu rugo.",
    },
  },
  "Cosmetics & Personal Care": {
    icon: "CP",
    label: { en: "Cosmetics & Personal Care", fr: "Cosmetiques et soins", rw: "Amavuta n'isuku bwite" },
    description: {
      en: "Shampoo, lotions, oral care, beauty, and wellness essentials.",
      fr: "Shampoings, lotions, hygiene buccale, beaute et bien-etre.",
      rw: "Shampoo, lotions, isuku y'umunwa n'ibikoresho by'ubwiza.",
    },
  },
  "Food Products": {
    icon: "FD",
    label: { en: "Food Products", fr: "Produits alimentaires", rw: "Ibiribwa" },
    description: {
      en: "Pantry staples, dairy, bakery, canned foods, and kitchen basics.",
      fr: "Produits de base, laitages, boulangerie, conserves et cuisine.",
      rw: "Ibiribwa bya buri munsi, amata, bakery n'ibikoreshwa mu gikoni.",
    },
  },
  General: {
    icon: "GN",
    label: { en: "General", fr: "General", rw: "Rusange" },
    description: {
      en: "Mixed essentials and everyday household products.",
      fr: "Articles essentiels et produits varies du quotidien.",
      rw: "Ibikenerwa bitandukanye byo mu buzima bwa buri munsi.",
    },
  },
  "Kitchen Storage": {
    icon: "KS",
    label: { en: "Kitchen Storage", fr: "Rangement cuisine", rw: "Ububiko bwo mu gikoni" },
    description: {
      en: "Storage pieces and kitchen organization products.",
      fr: "Rangement et organisation de cuisine.",
      rw: "Ibikoresho byo kubika no gutunganya mu gikoni.",
    },
  },
  "Kitchenware & Electronics": {
    icon: "KE",
    label: { en: "Kitchenware & Electronics", fr: "Cuisine et electronique", rw: "Ibikoresho byo mu gikoni n'ikoranabuhanga" },
    description: {
      en: "Cookware, utensils, appliances, and electrical items.",
      fr: "Ustensiles, appareils de cuisine et articles electriques.",
      rw: "Ibikoresho byo mu gikoni n'ibikoresho by'amashanyarazi.",
    },
  },
  "Pet Care": {
    icon: "PC",
    label: { en: "Pet Care", fr: "Soins pour animaux", rw: "Kwita ku matungo" },
    description: {
      en: "Food and care products for pets.",
      fr: "Nourriture et soins pour animaux domestiques.",
      rw: "Ibiryo n'ibikoresho byo kwita ku matungo.",
    },
  },
  "Sports & Wellness": {
    icon: "SW",
    label: { en: "Sports & Wellness", fr: "Sport et bien-etre", rw: "Siporo n'ubuzima" },
    description: {
      en: "Health, activity, and personal wellness items.",
      fr: "Sante, activite et bien-etre personnel.",
      rw: "Ubuzima, siporo n'ibikoresho byo kwiyitaho.",
    },
  },
};

const translations = {
  en: {
    brandEdition: "Supermarket 2.0",
    navCategories: "Categories",
    navProducts: "Products",
    navServices: "Services",
    navAbout: "About",
    navContact: "Contact",
    favorites: "Favorites",
    cart: "Cart",
    heroEyebrow: "Rwanda's online supermarket, redesigned",
    heroTitle: "Fast daily shopping with a cleaner, smarter Simba experience.",
    heroText:
      "Explore the Simba catalog with modern search, category discovery, featured collections, and a responsive shopping flow built from the provided live-site reference and product dataset.",
    shopProducts: "Shop products",
    browseCategories: "Browse categories",
    heroPill1: "11 branches",
    heroPill2: "789 products loaded",
    heroPill3: "Local favorites + cart",
    todayAtSimba: "Today at Simba",
    heroPanelTitle: "Fresh picks, pantry staples, home essentials.",
    mainCategories: "main categories",
    averageItemPrice: "average item price",
    responsive: "Responsive",
    mobileFirst: "mobile-first storefront",
    productsInCatalog: "products in catalog",
    shoppingCategories: "shopping categories",
    itemsBelow: "items below RWF 5,000",
    kigali: "Kigali",
    deliveryReady: "delivery-ready experience",
    categoryEyebrow: "Category-led browsing",
    categoryTitle: "Shop the way Simba customers already think.",
    categoryText:
      "The original site is heavily category-driven. This redesign keeps that structure, but presents it with clearer cards, quick counts, and a direct jump into filtered products.",
    whyEyebrow: "Why this redesign works",
    whyTitle: "It keeps Simba familiar while removing the clutter.",
    whyText:
      "The experience is streamlined around product discovery, clear pricing, quick add-to-cart actions, and service trust signals pulled from the existing brand story.",
    fasterDiscovery: "Faster discovery",
    fasterDiscoveryText: "Search, sort, and filter products instantly without leaving the page.",
    betterMobile: "Better mobile behavior",
    betterMobileText: "Cards, controls, and navigation collapse cleanly for smaller screens.",
    strongerMerch: "Stronger merchandising",
    strongerMerchText: "Trending, budget-friendly, and premium product groups help users decide faster.",
    catalogEyebrow: "Live product catalog",
    catalogTitle: "Find products across the Simba dataset.",
    searchProducts: "Search products",
    searchPlaceholder: "Milk, bread, shampoo, kettle...",
    category: "Category",
    allCategories: "All categories",
    availability: "Availability",
    allItems: "All items",
    inStock: "In stock",
    outOfStock: "Out of stock",
    sortBy: "Sort by",
    featured: "Featured",
    priceAsc: "Price: Low to high",
    priceDesc: "Price: High to low",
    nameAsc: "Name: A to Z",
    budgetBasket: "Budget Basket",
    premiumPicks: "Premium Picks",
    popularInSimba: "Popular in Simba",
    viewAll: "View all",
    budgetText: "Reliable essentials under RWF 5,000 for quick household restocking.",
    premiumText: "Higher-ticket products for electronics, specialty items, and premium beverages.",
    popularText: "Representative picks from the most stocked categories in the provided dataset.",
    loadMore: "Load more",
    servicesEyebrow: "Supermarket services",
    servicesTitle: "More than shelves and checkout.",
    servicesText:
      "Simba's live site highlights supermarket branches, coffee shops, bakery operations, and online sales. This redesign turns those strengths into clearer service cards.",
    branches: "Branches",
    branchesText:
      "Centenary, Gishushu, Kimironko, Kicukiro, Kigali Heights, UTC, Gacuriro, Gikondo, Sonatube, Kisimenti, Rebero.",
    bakeryFresh: "Bakery & Fresh",
    bakeryFreshText: "Dedicated bakery support and fresh daily categories surfaced directly in the shopping flow.",
    coffeeShops: "Coffee Shops",
    coffeeShopsText: "Physical locations and cafe services become trust markers that make online ordering feel more local.",
    deliveryUx: "Delivery-ready UX",
    deliveryUxText: "A cleaner catalog, favorites, and cart state create a stronger base for a future checkout system.",
    aboutEyebrow: "About Simba",
    aboutTitle: "Built around the same Simba identity, but easier to use.",
    aboutText:
      "Simba Supermarket serves customers in Kigali with a broad catalog spanning food, baby products, cleaning items, home goods, cosmetics, electronics, and more. This concept keeps that range visible while updating the storefront to feel current and easier to shop.",
    designApproach: "Design approach",
    designPoint1: "Category-first structure inspired by the current live site.",
    designPoint2: "Modern visual hierarchy and stronger responsive behavior.",
    designPoint3: "Direct use of the provided Simba product dataset.",
    footerAddress: "KN 34 Street, Kiyovu, Kigali, Nyarugenge District, U.T.C Building 5th Floor.",
    contact: "Contact",
    builtWith: "Built with",
    builtWithText: "Provided PDF brief, live-site reference, and the supplied Simba product JSON.",
    close: "Close",
    addToCart: "Add to cart",
    added: "Added",
    showing: "Showing",
    of: "of",
    products: "products",
    loadingProducts: "Loading products...",
    noProducts: "No products match the current filters.",
    noProductsHint: "Try a different category, search term, or availability filter.",
    inStockShort: "In stock",
    outOfStockShort: "Out of stock",
    favoriteProducts: "Favorite products",
    cartProducts: "Cart products",
    noFavorites: "No products saved in favorites yet.",
    noCart: "No products saved in cart yet.",
    remove: "Remove",
    categoryProducts: "products",
  },
  fr: {
    brandEdition: "Supermarche 2.0",
    navCategories: "Categories",
    navProducts: "Produits",
    navServices: "Services",
    navAbout: "A propos",
    navContact: "Contact",
    favorites: "Favoris",
    cart: "Panier",
    heroEyebrow: "Le supermarche en ligne du Rwanda, repense",
    heroTitle: "Les courses quotidiennes, plus rapides et plus claires avec Simba.",
    heroText:
      "Explorez le catalogue Simba avec une recherche moderne, des categories claires, des collections mises en avant et une experience responsive.",
    shopProducts: "Acheter",
    browseCategories: "Voir les categories",
    heroPill1: "11 agences",
    heroPill2: "789 produits charges",
    heroPill3: "Favoris locaux et panier",
    todayAtSimba: "Aujourd'hui chez Simba",
    heroPanelTitle: "Produits frais, essentiels du garde-manger et maison.",
    mainCategories: "categories principales",
    averageItemPrice: "prix moyen",
    responsive: "Responsive",
    mobileFirst: "boutique mobile d'abord",
    productsInCatalog: "produits au catalogue",
    shoppingCategories: "categories d'achat",
    itemsBelow: "articles a moins de 5 000 RWF",
    kigali: "Kigali",
    deliveryReady: "experience prete pour la livraison",
    categoryEyebrow: "Navigation par categorie",
    categoryTitle: "Achetez comme les clients Simba pensent deja.",
    categoryText:
      "Le site d'origine est tres axe sur les categories. Cette refonte garde cette structure avec des cartes plus claires et un acces rapide aux produits filtres.",
    whyEyebrow: "Pourquoi cette refonte marche",
    whyTitle: "Simba reste familier, mais sans l'encombrement.",
    whyText:
      "L'experience met l'accent sur la decouverte des produits, des prix clairs, des ajouts rapides au panier et des signaux de confiance.",
    fasterDiscovery: "Decouverte plus rapide",
    fasterDiscoveryText: "Recherchez, triez et filtrez instantanement sans changer de page.",
    betterMobile: "Meilleur comportement mobile",
    betterMobileText: "Les cartes, controles et la navigation s'adaptent proprement aux petits ecrans.",
    strongerMerch: "Merchandising plus fort",
    strongerMerchText: "Les groupes tendance, budget et premium accelerent le choix.",
    catalogEyebrow: "Catalogue produit",
    catalogTitle: "Trouvez des produits dans le jeu de donnees Simba.",
    searchProducts: "Rechercher des produits",
    searchPlaceholder: "Lait, pain, shampoing, bouilloire...",
    category: "Categorie",
    allCategories: "Toutes les categories",
    availability: "Disponibilite",
    allItems: "Tous les articles",
    inStock: "En stock",
    outOfStock: "Rupture de stock",
    sortBy: "Trier par",
    featured: "En vedette",
    priceAsc: "Prix croissant",
    priceDesc: "Prix decroissant",
    nameAsc: "Nom : A a Z",
    budgetBasket: "Panier budget",
    premiumPicks: "Selection premium",
    popularInSimba: "Populaire chez Simba",
    viewAll: "Voir tout",
    budgetText: "Essentiels fiables a moins de 5 000 RWF pour le reapprovisionnement rapide.",
    premiumText: "Produits plus chers pour l'electronique, les specialites et les boissons premium.",
    popularText: "Picks representatifs des categories les plus fournies du jeu de donnees.",
    loadMore: "Voir plus",
    servicesEyebrow: "Services du supermarche",
    servicesTitle: "Bien plus que des rayons et une caisse.",
    servicesText:
      "Le site Simba met en avant ses agences, cafes, boulangerie et ventes en ligne. Cette refonte clarifie ces services.",
    branches: "Agences",
    branchesText:
      "Centenary, Gishushu, Kimironko, Kicukiro, Kigali Heights, UTC, Gacuriro, Gikondo, Sonatube, Kisimenti, Rebero.",
    bakeryFresh: "Boulangerie et frais",
    bakeryFreshText: "Un soutien boulangerie et des categories fraiches visibles directement dans le parcours d'achat.",
    coffeeShops: "Cafes",
    coffeeShopsText: "Les emplacements physiques et les cafes renforcent la confiance pour la commande en ligne.",
    deliveryUx: "UX prete pour la livraison",
    deliveryUxText: "Un catalogue plus propre, des favoris et un panier posent une base solide pour le checkout futur.",
    aboutEyebrow: "A propos de Simba",
    aboutTitle: "La meme identite Simba, mais plus simple a utiliser.",
    aboutText:
      "Simba Supermarket sert Kigali avec un large catalogue: alimentation, bebes, nettoyage, maison, cosmetiques, electronique et plus encore.",
    designApproach: "Approche design",
    designPoint1: "Structure par categorie inspiree du site actuel.",
    designPoint2: "Hierarchie visuelle moderne et meilleure reactivite.",
    designPoint3: "Utilisation directe du jeu de donnees Simba fourni.",
    footerAddress: "KN 34 Street, Kiyovu, Kigali, Nyarugenge District, U.T.C Building 5th Floor.",
    contact: "Contact",
    builtWith: "Construit avec",
    builtWithText: "Brief PDF fourni, reference du site en ligne et fichier JSON Simba.",
    close: "Fermer",
    addToCart: "Ajouter",
    added: "Ajoute",
    showing: "Affichage de",
    of: "sur",
    products: "produits",
    loadingProducts: "Chargement des produits...",
    noProducts: "Aucun produit ne correspond aux filtres actuels.",
    noProductsHint: "Essayez une autre categorie, recherche ou disponibilite.",
    inStockShort: "En stock",
    outOfStockShort: "Rupture",
    favoriteProducts: "Produits favoris",
    cartProducts: "Produits du panier",
    noFavorites: "Aucun produit en favoris pour l'instant.",
    noCart: "Aucun produit dans le panier pour l'instant.",
    remove: "Retirer",
    categoryProducts: "produits",
  },
  rw: {
    brandEdition: "Supermarket 2.0",
    navCategories: "Ibyiciro",
    navProducts: "Ibicuruzwa",
    navServices: "Serivisi",
    navAbout: "Ibyerekeye",
    navContact: "Twandikire",
    favorites: "Byakunzwe",
    cart: "Igare",
    heroEyebrow: "Supermarket yo kuri interineti mu Rwanda yongewemo ubwiza",
    heroTitle: "Guhaha bya buri munsi byihuse kandi byoroshye kuri Simba.",
    heroText:
      "Reba kataloge ya Simba ukoresheje gushakisha kigezweho, ibyiciro bisobanutse, amatsinda yatoranyijwe n'urubuga rworohereza telefoni n'ordinateur.",
    shopProducts: "Gura ibicuruzwa",
    browseCategories: "Reba ibyiciro",
    heroPill1: "Amashami 11",
    heroPill2: "Ibicuruzwa 789 byinjijwe",
    heroPill3: "Byakunzwe n'igare",
    todayAtSimba: "Uyu munsi kuri Simba",
    heroPanelTitle: "Ibiribwa bishya, ibyo mu bubiko n'ibyo mu rugo.",
    mainCategories: "ibyiciro by'ingenzi",
    averageItemPrice: "igiciro mpuzandengo",
    responsive: "Responsive",
    mobileFirst: "urubuga rubanza kuri telefoni",
    productsInCatalog: "ibicuruzwa muri kataloge",
    shoppingCategories: "ibyiciro byo guhaha",
    itemsBelow: "ibicuruzwa biri munsi ya RWF 5,000",
    kigali: "Kigali",
    deliveryReady: "uburambe bwiteguye delivery",
    categoryEyebrow: "Guhaha ukoresheje ibyiciro",
    categoryTitle: "Hahaha uko abakiliya ba Simba basanzwe babitekereza.",
    categoryText:
      "Urubuga rw'umwimerere rwibanda cyane ku byiciro. Uru rushya rubigumana ariko rukanabigaragaza neza kandi vuba.",
    whyEyebrow: "Impamvu uru rushya rukora neza",
    whyTitle: "Rugumana isura ya Simba ariko rugakuraho akajagari.",
    whyText:
      "Uburambe bwubakiye ku kubona ibicuruzwa vuba, ibiciro bisobanutse, kongera mu igare no kugaragaza icyizere cya brand.",
    fasterDiscovery: "Kubona vuba",
    fasterDiscoveryText: "Shakisha, tondekanya kandi ushungure ibicuruzwa utavuye kuri page.",
    betterMobile: "Imikorere myiza kuri telefoni",
    betterMobileText: "Amakarita, controls na navigation bihinduka neza ku zindi screens nto.",
    strongerMerch: "Kwerekana ibicuruzwa neza",
    strongerMerchText: "Amatsinda akundwa, ahendutse na premium afasha guhitamo vuba.",
    catalogEyebrow: "Kataloge y'ibicuruzwa",
    catalogTitle: "Shaka ibicuruzwa muri dataset ya Simba.",
    searchProducts: "Shakisha ibicuruzwa",
    searchPlaceholder: "Amata, umugati, shampoo, kettle...",
    category: "Icyiciro",
    allCategories: "Ibyiciro byose",
    availability: "Kuboneka",
    allItems: "Ibintu byose",
    inStock: "Birahari",
    outOfStock: "Ntibihari",
    sortBy: "Tondeka ukoresheje",
    featured: "Byatoranyijwe",
    priceAsc: "Igiciro: hasi kuzamuka",
    priceDesc: "Igiciro: hejuru kumanuka",
    nameAsc: "Izina: A kugeza Z",
    budgetBasket: "Igare rito",
    premiumPicks: "Ibyatoranyijwe bya premium",
    popularInSimba: "Bikunzwe kuri Simba",
    viewAll: "Reba byose",
    budgetText: "Ibikenerwa byizewe biri munsi ya RWF 5,000 byo kuzuza urugo vuba.",
    premiumText: "Ibicuruzwa bihenze kurushaho birimo electronics, specialites n'ibinyobwa premium.",
    popularText: "Ibyatoranyijwe bihagarariye ibyiciro bifite stock nyinshi muri dataset yatanzwe.",
    loadMore: "Reba ibindi",
    servicesEyebrow: "Serivisi za supermarket",
    servicesTitle: "Birenze amastock na caisse.",
    servicesText:
      "Urubuga rwa Simba rugaragaza amashami, coffee shops, bakery n'igurisha ryo kuri internet. Uru rushya rubigaragaza neza kurushaho.",
    branches: "Amashami",
    branchesText:
      "Centenary, Gishushu, Kimironko, Kicukiro, Kigali Heights, UTC, Gacuriro, Gikondo, Sonatube, Kisimenti, Rebero.",
    bakeryFresh: "Bakery n'ibishya",
    bakeryFreshText: "Serivisi za bakery n'ibicuruzwa bishya bigaragarira mu rugendo rwo guhaha.",
    coffeeShops: "Coffee shops",
    coffeeShopsText: "Aho bakorera na cafe bituma gutumiza online birushaho kwizera.",
    deliveryUx: "UX yiteguye delivery",
    deliveryUxText: "Kataloge isukuye, favorites n'igare bitanga umusingi mwiza wa checkout izaza.",
    aboutEyebrow: "Ibyerekeye Simba",
    aboutTitle: "Yubakiye ku isura imwe ya Simba ariko yoroshye gukoresha.",
    aboutText:
      "Simba Supermarket ikorera abakiliya i Kigali ifite kataloge nini irimo ibiribwa, iby'abana, isuku, ibikoresho byo mu rugo, cosmetics, electronics n'ibindi.",
    designApproach: "Uko design yubatswe",
    designPoint1: "Imiterere ishingiye ku byiciro nk'iyo ku rubuga rusanzwe.",
    designPoint2: "Visual hierarchy igezweho n'imikorere myiza kuri screens zitandukanye.",
    designPoint3: "Gukoresha dataset ya Simba yatanzwe mu buryo butaziguye.",
    footerAddress: "KN 34 Street, Kiyovu, Kigali, Nyarugenge District, U.T.C Building 5th Floor.",
    contact: "Twandikire",
    builtWith: "Byubakishijwe",
    builtWithText: "PDF brief yatanzwe, live site reference na JSON ya Simba.",
    close: "Funga",
    addToCart: "Shyira mu igare",
    added: "Byashyizwemo",
    showing: "Haragaragazwa",
    of: "muri",
    products: "ibicuruzwa",
    loadingProducts: "Ibicuruzwa biri kwinjizwa...",
    noProducts: "Nta bicuruzwa bihura n'aya mafilter wahisemo.",
    noProductsHint: "Gerageza ikindi cyiciro, ijambo washakishije cyangwa kuboneka.",
    inStockShort: "Birahari",
    outOfStockShort: "Ntibihari",
    favoriteProducts: "Ibicuruzwa wakunze",
    cartProducts: "Ibicuruzwa biri mu igare",
    noFavorites: "Nta bicuruzwa biri muri favorites ubu.",
    noCart: "Nta bicuruzwa biri mu igare ubu.",
    remove: "Kuramo",
    categoryProducts: "ibicuruzwa",
  },
};

const productGrid = document.querySelector("#productGrid");
const categoryGrid = document.querySelector("#categoryGrid");
const searchInput = document.querySelector("#searchInput");
const categorySelect = document.querySelector("#categorySelect");
const stockSelect = document.querySelector("#stockSelect");
const sortSelect = document.querySelector("#sortSelect");
const loadMoreButton = document.querySelector("#loadMoreButton");
const resultsSummary = document.querySelector("#resultsSummary");
const favoritesCount = document.querySelector("#favoritesCount");
const cartCount = document.querySelector("#cartCount");
const favoritesButton = document.querySelector("#favoritesButton");
const cartButton = document.querySelector("#cartButton");
const drawer = document.querySelector("#drawer");
const drawerTitle = document.querySelector("#drawerTitle");
const drawerContent = document.querySelector("#drawerContent");
const closeDrawer = document.querySelector("#closeDrawer");
const cardTemplate = document.querySelector("#productCardTemplate");
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
const languageButtons = document.querySelectorAll("[data-language]");

init().catch((error) => {
  console.error(error);
  resultsSummary.textContent = t("loadingProducts");
  productGrid.innerHTML = '<div class="empty-state">Product data could not be loaded.</div>';
});

async function init() {
  const data = simbaData;
  if (!data?.products) {
    throw new Error("Simba data is missing");
  }

  state.allProducts = data.products.map((product, index) => ({
    ...product,
    index,
  }));

  populateCategoryFilter();
  renderDashboardStats(data);
  bindEvents();
  applyLanguage();
  renderCategories();
  renderCuratedCollections();
  applyFilters();
}

function bindEvents() {
  searchInput.addEventListener("input", (event) => {
    state.searchTerm = event.target.value.trim().toLowerCase();
    state.visibleCount = INITIAL_RENDER_COUNT;
    applyFilters();
  });

  categorySelect.addEventListener("change", (event) => {
    state.selectedCategory = event.target.value;
    state.visibleCount = INITIAL_RENDER_COUNT;
    applyFilters();
  });

  stockSelect.addEventListener("change", (event) => {
    state.selectedStock = event.target.value;
    state.visibleCount = INITIAL_RENDER_COUNT;
    applyFilters();
  });

  sortSelect.addEventListener("change", (event) => {
    state.sortBy = event.target.value;
    applyFilters();
  });

  loadMoreButton.addEventListener("click", () => {
    state.visibleCount += LOAD_MORE_COUNT;
    renderProducts();
  });

  favoritesButton.addEventListener("click", () => openDrawer("favorites"));
  cartButton.addEventListener("click", () => openDrawer("cart"));
  closeDrawer.addEventListener("click", () => drawer.close());

  document.querySelectorAll("[data-preset]").forEach((button) => {
    button.addEventListener("click", () => {
      const preset = button.dataset.preset;
      state.visibleCount = INITIAL_RENDER_COUNT;
      state.selectedCategory = "all";
      categorySelect.value = "all";
      state.selectedStock = "all";
      stockSelect.value = "all";
      state.sortBy = "featured";
      sortSelect.value = "featured";
      state.searchTerm = "";
      searchInput.value = "";

      if (preset === "budget") {
        state.filteredProducts = [...state.allProducts]
          .filter((product) => product.price <= 5000)
          .sort((a, b) => a.price - b.price);
        renderProducts();
        return;
      }

      if (preset === "premium") {
        state.filteredProducts = [...state.allProducts]
          .filter((product) => product.price >= 50000)
          .sort((a, b) => b.price - a.price);
        renderProducts();
        return;
      }

      if (preset === "popular") {
        state.selectedCategory = "Alcoholic Drinks";
        categorySelect.value = "Alcoholic Drinks";
      }

      applyFilters();
    });
  });

  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  languageButtons.forEach((button) => {
    button.addEventListener("click", () => {
      state.language = button.dataset.language;
      languageButtons.forEach((item) => item.classList.toggle("active", item === button));
      applyLanguage();
      renderCategories();
      renderCuratedCollections();
      renderProducts();
    });
  });
}

function renderDashboardStats(data) {
  const categories = [...new Set(state.allProducts.map((product) => product.category))];
  const affordableItems = state.allProducts.filter((product) => product.price <= 5000).length;
  const averagePrice =
    state.allProducts.reduce((sum, product) => sum + Number(product.price || 0), 0) / state.allProducts.length;

  document.querySelector("#productsStat").textContent = formatNumber(state.allProducts.length);
  document.querySelector("#categoryStat").textContent = formatNumber(categories.length);
  document.querySelector("#affordableStat").textContent = formatNumber(affordableItems);
  document.querySelector("#heroCategoryCount").textContent = formatNumber(categories.length);
  document.querySelector("#heroAveragePrice").textContent = formatCurrency(averagePrice, data.store.currency);
}

function populateCategoryFilter() {
  const categories = [...new Set(state.allProducts.map((product) => product.category))].sort((a, b) =>
    a.localeCompare(b)
  );

  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    categorySelect.append(option);
  });
}

function renderCategories() {
  const groupedCounts = groupByCategory(state.allProducts);
  categoryGrid.innerHTML = "";

  Object.entries(groupedCounts)
    .sort(([, countA], [, countB]) => countB - countA)
    .forEach(([category, count]) => {
      const meta = categoryDetails[category] || fallbackCategoryMeta(category);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "category-card";
      button.innerHTML = `
        <span class="category-icon" aria-hidden="true">${meta.icon}</span>
        <p>${meta.label[state.language]}</p>
        <span>${count} ${t("categoryProducts")}</span>
        <span>${meta.description[state.language]}</span>
      `;
      button.addEventListener("click", () => {
        state.selectedCategory = category;
        categorySelect.value = category;
        state.visibleCount = INITIAL_RENDER_COUNT;
        applyFilters();
        document.querySelector("#products").scrollIntoView({ behavior: "smooth", block: "start" });
      });
      categoryGrid.append(button);
    });
}

function renderCuratedCollections() {
  renderMiniProducts(
    "#budgetProducts",
    [...state.allProducts].filter((product) => product.price <= 5000).sort((a, b) => a.price - b.price).slice(0, 3)
  );

  renderMiniProducts(
    "#premiumProducts",
    [...state.allProducts].filter((product) => product.price >= 50000).sort((a, b) => b.price - a.price).slice(0, 3)
  );

  renderMiniProducts(
    "#popularProducts",
    [...state.allProducts]
      .filter((product) => product.category === "Alcoholic Drinks" || product.category === "General")
      .slice(0, 3)
  );
}

function renderMiniProducts(selector, products) {
  const target = document.querySelector(selector);
  target.innerHTML = "";

  products.forEach((product) => {
    const item = document.createElement("article");
    item.className = "mini-product";
    item.innerHTML = `
      <img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy" />
      <div>
        <strong>${product.name}</strong>
        <span>${getCategoryLabel(product.category)}</span>
      </div>
      <strong>${formatCurrency(product.price)}</strong>
    `;
    target.append(item);
  });
}

function applyFilters() {
  const filtered = state.allProducts.filter((product) => {
    const matchesSearch =
      !state.searchTerm ||
      product.name.toLowerCase().includes(state.searchTerm) ||
      product.category.toLowerCase().includes(state.searchTerm);

    const matchesCategory = state.selectedCategory === "all" || product.category === state.selectedCategory;
    const matchesStock =
      state.selectedStock === "all" ||
      (state.selectedStock === "in" && product.inStock) ||
      (state.selectedStock === "out" && !product.inStock);

    return matchesSearch && matchesCategory && matchesStock;
  });

  state.filteredProducts = sortProducts(filtered, state.sortBy);
  renderProducts();
}

function renderProducts() {
  const visibleProducts = state.filteredProducts.slice(0, state.visibleCount);
  productGrid.innerHTML = "";

  if (!state.filteredProducts.length) {
    resultsSummary.textContent = t("noProducts");
    productGrid.innerHTML = `<div class="empty-state">${t("noProductsHint")}</div>`;
    loadMoreButton.hidden = true;
    return;
  }

  visibleProducts.forEach((product) => {
    const fragment = cardTemplate.content.cloneNode(true);
    const image = fragment.querySelector(".product-image");
    const favoriteButton = fragment.querySelector(".favorite-toggle");
    const addToCartButton = fragment.querySelector(".add-to-cart");
    const stockPill = fragment.querySelector(".stock-pill");

    image.src = product.image;
    image.alt = product.name;
    fragment.querySelector(".product-category").textContent = getCategoryLabel(product.category);
    fragment.querySelector(".product-name").textContent = product.name;
    fragment.querySelector(".product-price").textContent = formatCurrency(product.price);
    fragment.querySelector(".product-unit").textContent = product.unit || "Pcs";
    addToCartButton.textContent = state.cart.has(product.id) ? t("added") : t("addToCart");
    stockPill.textContent = product.inStock ? t("inStockShort") : t("outOfStockShort");

    if (!product.inStock) {
      stockPill.classList.add("out");
    }

    if (state.favorites.has(product.id)) {
      favoriteButton.classList.add("active");
    }

    favoriteButton.addEventListener("click", () => {
      toggleStoredId(state.favorites, product.id, FAVORITES_KEY);
      favoriteButton.classList.toggle("active", state.favorites.has(product.id));
      renderCounts();
    });

    addToCartButton.addEventListener("click", () => {
      toggleStoredId(state.cart, product.id, CART_KEY, true);
      addToCartButton.textContent = state.cart.has(product.id) ? t("added") : t("addToCart");
      renderCounts();
    });

    productGrid.append(fragment);
  });

  resultsSummary.textContent = `${t("showing")} ${visibleProducts.length} ${t("of")} ${state.filteredProducts.length} ${t("products")}`;
  loadMoreButton.hidden = state.visibleCount >= state.filteredProducts.length;
  renderCounts();
}

function openDrawer(type) {
  const ids = type === "favorites" ? state.favorites : state.cart;
  const products = state.allProducts.filter((product) => ids.has(product.id));
  drawerTitle.textContent = type === "favorites" ? t("favoriteProducts") : t("cartProducts");
  drawerContent.innerHTML = "";

  if (!products.length) {
    drawerContent.innerHTML = `<div class="empty-state">${type === "favorites" ? t("noFavorites") : t("noCart")}</div>`;
    drawer.showModal();
    return;
  }

  products.forEach((product) => {
    const item = document.createElement("article");
    item.className = "drawer-item";
    item.innerHTML = `
      <img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy" />
      <div>
        <strong>${product.name}</strong>
        <div>${getCategoryLabel(product.category)}</div>
        <div>${formatCurrency(product.price)}</div>
      </div>
      <button class="ghost-button" type="button">${t("remove")}</button>
    `;

    item.querySelector("button").addEventListener("click", () => {
      toggleStoredId(ids, product.id, type === "favorites" ? FAVORITES_KEY : CART_KEY);
      renderCounts();
      openDrawer(type);
    });
    drawerContent.append(item);
  });

  drawer.showModal();
}

function renderCounts() {
  favoritesCount.textContent = String(state.favorites.size);
  cartCount.textContent = String(state.cart.size);
}

function applyLanguage() {
  document.documentElement.lang = state.language;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });

  const allOption = categorySelect.querySelector('option[value="all"]');
  if (allOption) {
    allOption.textContent = t("allCategories");
  }

  [...categorySelect.options].forEach((option) => {
    if (option.value !== "all") {
      option.textContent = getCategoryLabel(option.value);
    }
  });
}

function getCategoryLabel(category) {
  return categoryDetails[category]?.label?.[state.language] || category;
}

function fallbackCategoryMeta(category) {
  return {
    icon: "SM",
    label: { en: category, fr: category, rw: category },
    description: {
      en: "Browse Simba essentials.",
      fr: "Parcourez les essentiels Simba.",
      rw: "Reba ibikenerwa bya Simba.",
    },
  };
}

function sortProducts(products, sortBy) {
  const sorted = [...products];

  if (sortBy === "price-asc") {
    return sorted.sort((a, b) => a.price - b.price);
  }

  if (sortBy === "price-desc") {
    return sorted.sort((a, b) => b.price - a.price);
  }

  if (sortBy === "name-asc") {
    return sorted.sort((a, b) => a.name.localeCompare(b.name));
  }

  return sorted.sort((a, b) => {
    const stockDiff = Number(b.inStock) - Number(a.inStock);
    if (stockDiff !== 0) {
      return stockDiff;
    }
    return a.index - b.index;
  });
}

function groupByCategory(products) {
  return products.reduce((accumulator, product) => {
    accumulator[product.category] = (accumulator[product.category] || 0) + 1;
    return accumulator;
  }, {});
}

function loadStoredIds(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
}

function toggleStoredId(store, id, key, forceAdd = false) {
  if (forceAdd || !store.has(id)) {
    store.add(id);
  } else {
    store.delete(id);
  }
  localStorage.setItem(key, JSON.stringify([...store]));
}

function formatCurrency(value, currency = "RWF") {
  return new Intl.NumberFormat("en-RW", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

function formatNumber(value) {
  return new Intl.NumberFormat("en-US").format(value);
}

function t(key) {
  return translations[state.language][key] || translations.en[key] || key;
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
