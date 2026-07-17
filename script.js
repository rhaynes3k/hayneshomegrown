const plants = [
  {
    name: "Roma Tomato",
    image: "assets/roma-tomato.svg",
    alt: "Illustration of a Roma tomato plant",
    summary: "A productive tomato variety known for firm, flavorful fruit.",
    points: ["Excellent for sauces, salsa, and cooking", "Compact fruit with fewer seeds", "Best sold as a strong, established starter"],
    price: "Sample price: $4"
  },
  {
    name: "Cherry Tomato",
    image: "assets/cherry-tomato.svg",
    alt: "Illustration of a cherry tomato plant",
    summary: "A customer favorite that produces clusters of sweet, bite-size tomatoes.",
    points: ["Great for containers and backyard gardens", "Heavy producer through the warm season", "Popular with families and beginner gardeners"],
    price: "Sample price: $4"
  },
  {
    name: "Bell Pepper",
    image: "assets/bell-pepper.svg",
    alt: "Illustration of a bell pepper plant",
    summary: "A versatile vegetable plant that produces crisp, mild peppers.",
    points: ["Useful fresh, grilled, stuffed, or frozen", "Needs warm weather and steady sunlight", "Easy to combine in vegetable starter bundles"],
    price: "Sample price: $4"
  },
  {
    name: "Jalapeño Pepper",
    image: "assets/jalapeno.svg",
    alt: "Illustration of a jalapeño pepper plant",
    summary: "A reliable pepper plant for customers who enjoy fresh heat and flavor.",
    points: ["Good for salsa, pickling, and grilling", "Can be harvested green or allowed to ripen", "A strong add-on item for tomato buyers"],
    price: "Sample price: $4"
  },
  {
    name: "Sweet Basil",
    image: "assets/sweet-basil.svg",
    alt: "Illustration of a sweet basil plant",
    summary: "A fragrant kitchen herb that fits easily into containers and garden beds.",
    points: ["Perfect for pesto, pasta, and fresh salads", "Frequent harvesting encourages fuller growth", "Pairs well with tomato plant bundles"],
    price: "Sample price: $3"
  },
  {
    name: "Mint",
    image: "assets/mint.svg",
    alt: "Illustration of a mint plant",
    summary: "A refreshing herb with fast growth and a bright, familiar fragrance.",
    points: ["Useful in tea, drinks, desserts, and cooking", "Best grown in a container to manage spreading", "Good choice for first-time herb buyers"],
    price: "Sample price: $3"
  },
  {
    name: "Cucumber",
    image: "assets/cucumber.svg",
    alt: "Illustration of a cucumber plant",
    summary: "A vigorous warm-season plant that can produce a generous harvest.",
    points: ["Works well on a trellis or garden support", "Popular for salads, snacking, and pickling", "Customers appreciate clear spacing instructions"],
    price: "Sample price: $4"
  },
  {
    name: "Marigold",
    image: "assets/marigold.svg",
    alt: "Illustration of a marigold plant",
    summary: "A bright flowering plant that adds easy color around vegetables and patios.",
    points: ["Cheerful blooms throughout the warm season", "Useful in garden borders and containers", "An attractive companion item at plant sales"],
    price: "Sample price: $3"
  }
];

const grid = document.getElementById("plant-grid");
const dialog = document.getElementById("plant-dialog");
const closeButton = document.querySelector(".dialog-close");
const dialogContact = document.getElementById("dialog-contact");

function createPlantCard(plant, index) {
  const card = document.createElement("article");
  card.className = "plant-card";
  card.innerHTML = `
    <button class="plant-image-button" type="button" data-plant-index="${index}" aria-label="Know more about ${plant.name}">
      <img src="${plant.image}" alt="${plant.alt}">
    </button>
    <div class="plant-card-body">
      <div>
        <h3>${plant.name}</h3>
        <p>${plant.summary}</p>
      </div>
      <button class="know-more" type="button" data-plant-index="${index}">Know more <span aria-hidden="true">→</span></button>
    </div>`;
  return card;
}

plants.forEach((plant, index) => grid.appendChild(createPlantCard(plant, index)));

function openPlant(index) {
  const plant = plants[index];
  document.getElementById("dialog-image").src = plant.image;
  document.getElementById("dialog-image").alt = plant.alt;
  document.getElementById("dialog-title").textContent = plant.name;
  document.getElementById("dialog-summary").textContent = plant.summary;
  document.getElementById("dialog-points").innerHTML = plant.points.map(point => `<li>${point}</li>`).join("");
  document.getElementById("dialog-price").textContent = plant.price;
  dialogContact.textContent = `Ask about ${plant.name}`;
  dialog.showModal();
}

grid.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-plant-index]");
  if (trigger) openPlant(Number(trigger.dataset.plantIndex));
});

function closeDialog() {
  dialog.close();
}

closeButton.addEventListener("click", closeDialog);
dialogContact.addEventListener("click", closeDialog);
dialog.addEventListener("click", (event) => {
  const rect = dialog.getBoundingClientRect();
  const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
  if (outside) closeDialog();
});

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
