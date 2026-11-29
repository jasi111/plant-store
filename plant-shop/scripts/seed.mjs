// Seed script: adds sample plants and garden supplies to the "products" collection in Firestore.
// Run with:  npm run seed   (see package.json)
//
// NOTE: this script was used to load the starting data while Firestore was in
// "test mode". Once the security rules (firestore.rules) are published, nobody
// can add products from code, so this script will be blocked. After that,
// products are added or edited by hand in the Firebase console.
//
// Each product has: name, price (in AED), image (URL), category, stock, description.
// Images are from Wikimedia Commons (free-licensed photos).

import { doc, setDoc, collection, getDocs } from "firebase/firestore";
import { db } from "../lib/firebase.js"; // reuse the same Firebase setup as the website

// The sample data. The "id" becomes the Firestore document ID, which we will
// also use in the product page URL later, e.g. /product/monstera
const products = [
  // ---- Indoor ----
  {
    id: "monstera",
    name: "Monstera Deliciosa",
    price: 899,
    category: "Indoor",
    stock: 12,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Monstera_deliciosa_-_Wilhelma_01.jpg/960px-Monstera_deliciosa_-_Wilhelma_01.jpg",
    description: "Large split leaves that bring a tropical look to any room. Prefers bright, indirect light and watering once a week.",
  },
  {
    id: "snake-plant",
    name: "Snake Plant",
    price: 449,
    category: "Indoor",
    stock: 20,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Sansevieria_trifasciata_%2836268%29.jpg/960px-Sansevieria_trifasciata_%2836268%29.jpg",
    description: "Very hardy plant with tall upright leaves. Tolerates low light and only needs watering every 2-3 weeks.",
  },
  {
    id: "money-plant",
    name: "Money Plant",
    price: 249,
    category: "Indoor",
    stock: 30,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Money_Plant_%28Epipremnum_aureum%29_4.jpg/960px-Money_Plant_%28Epipremnum_aureum%29_4.jpg",
    description: "Fast-growing trailing plant, great for shelves or hanging pots. Grows well in water or soil.",
  },
  {
    id: "zz-plant",
    name: "ZZ Plant",
    price: 599,
    category: "Indoor",
    stock: 15,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Zamioculcas_zamiifolia_1.jpg/960px-Zamioculcas_zamiifolia_1.jpg",
    description: "Glossy dark-green leaves and almost no maintenance. Perfect for offices and beginners.",
  },

  // ---- Succulents ----
  {
    id: "aloe-vera",
    name: "Aloe Vera",
    price: 199,
    category: "Succulents",
    stock: 25,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Aloe_vera_Lanzarote.jpg/960px-Aloe_vera_Lanzarote.jpg",
    description: "Useful succulent with soothing gel in its leaves. Loves sunlight and needs little water.",
  },
  {
    id: "jade-plant",
    name: "Jade Plant",
    price: 299,
    category: "Succulents",
    stock: 18,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Crassula_ovata_2012.jpg/960px-Crassula_ovata_2012.jpg",
    description: "Thick, shiny leaves on woody stems. Considered a good-luck plant and lives for many years.",
  },
  {
    id: "echeveria",
    name: "Echeveria",
    price: 149,
    category: "Succulents",
    stock: 40,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Echeveria_laui_01.JPG/960px-Echeveria_laui_01.JPG",
    description: "Small rosette-shaped succulent, ideal for desks and windowsills. Water only when the soil is dry.",
  },

  // ---- Flowering ----
  {
    id: "peace-lily",
    name: "Peace Lily",
    price: 499,
    category: "Flowering",
    stock: 14,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Peace_Lily_%28Spathiphyllum_chopin%29.jpg/960px-Peace_Lily_%28Spathiphyllum_chopin%29.jpg",
    description: "Elegant white flowers and dark leaves. Grows well indoors in shade and helps purify the air.",
  },
  {
    id: "hibiscus",
    name: "Hibiscus",
    price: 349,
    category: "Flowering",
    stock: 10,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Hibiscus_rosa-sinensis_22.jpg/960px-Hibiscus_rosa-sinensis_22.jpg",
    description: "Big, bright red flowers through most of the year. Needs full sun and regular watering.",
  },
  {
    id: "mogra-jasmine",
    name: "Mogra (Jasmine)",
    price: 299,
    category: "Flowering",
    stock: 16,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Jasminum_sambac_kz01.jpg/960px-Jasminum_sambac_kz01.jpg",
    description: "Famous for its sweet-smelling white flowers in summer. Best grown on a sunny balcony.",
  },

  // ---- Herbs ----
  {
    id: "tulsi",
    name: "Tulsi (Holy Basil)",
    price: 99,
    category: "Herbs",
    stock: 50,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Holy_Basil%28Rama%2CKrishna%3BOcimum_tenuiflorum%29.jpg/960px-Holy_Basil%28Rama%2CKrishna%3BOcimum_tenuiflorum%29.jpg",
    description: "Sacred aromatic herb used in teas and home remedies. Keep in sunlight and water daily in summer.",
  },
  {
    id: "mint",
    name: "Mint",
    price: 79,
    category: "Herbs",
    stock: 0, // out of stock, so we can test how the shop handles it
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Mint_leaves_%28Mentha_spicata%29.jpg/960px-Mint_leaves_%28Mentha_spicata%29.jpg",
    description: "Fresh, fast-growing herb for chutneys, drinks and cooking. Likes moist soil and partial sun.",
  },

  // ---- Outdoor ----
  {
    id: "bougainvillea",
    name: "Bougainvillea",
    price: 399,
    category: "Outdoor",
    stock: 12,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Bougainvillea_in_a_pot.JPG/960px-Bougainvillea_in_a_pot.JPG",
    description: "Covered in bright pink-purple blooms for most of the year. Loves full sun and is perfect for terraces, gates and balconies.",
  },
  {
    id: "areca-palm",
    name: "Areca Palm",
    price: 699,
    category: "Outdoor",
    stock: 10,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Dypsis_lutescens_02.jpg/960px-Dypsis_lutescens_02.jpg",
    description: "Graceful feathery palm that adds a resort feel to patios and entrances. Prefers bright light and regular watering.",
  },
  {
    id: "croton",
    name: "Croton",
    price: 279,
    category: "Outdoor",
    stock: 18,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Codiaeum_variegatum%2C_Ciudad_Ho_Chi_Minh%2C_Vietnam%2C_2013-08-14%2C_DD_01.JPG/960px-Codiaeum_variegatum%2C_Ciudad_Ho_Chi_Minh%2C_Vietnam%2C_2013-08-14%2C_DD_01.JPG",
    description: "Bold leaves in green, yellow, orange and red. The more sunlight it gets, the brighter its colours become.",
  },
  {
    id: "lemon-plant",
    name: "Lemon Plant",
    price: 549,
    category: "Outdoor",
    stock: 8,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Brampton_ON_Lemon-Meyer_2021-12-06.jpg/960px-Brampton_ON_Lemon-Meyer_2021-12-06.jpg",
    description: "Compact grafted lemon that fruits in a large pot. Fragrant white flowers followed by fresh lemons. Needs 6+ hours of sun.",
  },
  {
    id: "adenium",
    name: "Adenium (Desert Rose)",
    price: 449,
    category: "Outdoor",
    stock: 9,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Adenium_Plant.jpg/960px-Adenium_Plant.jpg",
    description: "Sculptural plant with a swollen trunk and pink, rose-like flowers. Very drought tolerant; water sparingly and keep in full sun.",
  },

  // ---- Garden Tools ----
  {
    id: "hand-trowel",
    name: "Hand Trowel",
    price: 199,
    category: "Garden Tools",
    stock: 25,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Trowel.JPG/960px-Trowel.JPG",
    description: "Steel trowel with a wooden handle for digging, planting and re-potting. A must-have for every gardener.",
  },
  {
    id: "pruning-shears",
    name: "Pruning Shears",
    price: 449,
    category: "Garden Tools",
    stock: 15,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Secateur_ouvert.jpg/960px-Secateur_ouvert.jpg",
    description: "Sharp secateurs for trimming stems, dead leaves and small branches. Comfortable grip with a safety lock.",
  },
  {
    id: "watering-can",
    name: "Watering Can (5 L)",
    price: 549,
    category: "Garden Tools",
    stock: 10,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Regadera%2C_jard%C3%ADn_del_molino%2C_Sierra_de_San_Felipe%2C_Set%C3%BAbal%2C_Portugal%2C_2012-05-11%2C_DD_01.JPG/960px-Regadera%2C_jard%C3%ADn_del_molino%2C_Sierra_de_San_Felipe%2C_Set%C3%BAbal%2C_Portugal%2C_2012-05-11%2C_DD_01.JPG",
    description: "Durable metal watering can with a long spout for gentle, even watering of pots and beds.",
  },
  {
    id: "gardening-gloves",
    name: "Gardening Gloves",
    price: 149,
    category: "Garden Tools",
    stock: 30,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/A_hand_wearing_bright_floral_gardening_gloves.jpg/960px-A_hand_wearing_bright_floral_gardening_gloves.jpg",
    description: "Lightweight, breathable gloves with a rubber-coated grip. Protects your hands from soil, thorns and blisters.",
  },

  // ---- Pots & Soil ----
  {
    id: "terracotta-planter",
    name: "Terracotta Planter",
    price: 349,
    category: "Pots & Soil",
    stock: 20,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Terracotta_Pot.jpg/960px-Terracotta_Pot.jpg",
    description: "Handmade clay planter with a decorative rim. Clay lets roots breathe and keeps soil cool.",
  },
  {
    id: "potting-mix",
    name: "Potting Mix (5 kg)",
    price: 249,
    category: "Pots & Soil",
    stock: 35,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Potting_soil.jpg/960px-Potting_soil.jpg",
    description: "Ready-to-use soil blend with cocopeat and perlite for good drainage. Ideal for indoor and balcony plants.",
  },
  {
    id: "vermicompost",
    name: "Organic Vermicompost (2 kg)",
    price: 179,
    category: "Pots & Soil",
    stock: 40,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Sifted_vermicompost_vermicast.png/960px-Sifted_vermicompost_vermicast.png",
    description: "Natural fertiliser made by earthworms. Mix into soil to give plants healthy nutrients and stronger growth.",
  },
];

async function seed() {
  console.log(`Adding ${products.length} products...`);

  for (const product of products) {
    const { id, ...data } = product; // separate the ID from the other fields

    // setDoc with a fixed ID means running the script again UPDATES the
    // existing products instead of creating duplicates.
    await setDoc(doc(db, "products", id), data);
    console.log(`  added: ${data.name}`);
  }

  // Read the collection back to confirm the data is in Firestore
  const snapshot = await getDocs(collection(db, "products"));
  console.log(`Done! The products collection now has ${snapshot.size} documents.`);
}

seed()
  .then(() => process.exit(0)) // exit, otherwise Firebase keeps the connection open
  .catch((error) => {
    console.error("Seeding failed:", error.message);
    if (error.code === "permission-denied") {
      console.error("The security rules blocked this (expected once they are published). Edit products in the Firebase console instead.");
    }
    process.exit(1);
  });
