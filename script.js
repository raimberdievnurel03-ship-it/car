
const cars = [
  {
    id: 1,
    name: "Toyota Camry 2024",
    brand: "Toyota",
    price: 32000,
    year: 2024,
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800"
  },
  {
    id: 2,
    name: "BMW M4 2023",
    brand: "BMW",
    price: 65000,
    year: 2023,
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800"
  },
  {
    id: 3,
    name: "Mercedes-Benz 2024",
    brand: "Mercedes",
    price: 58000,
    year: 2024,
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800"
  },
  {
    id: 4,
    name: "BYD Song Plus 2025",
    brand: "BYD",
    price: 27000,
    year: 2025,
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800"
  },
  {
    id: 5,
    name: "Toyota Supra 2023",
    brand: "Toyota",
    price: 45000,
    year: 2023,
    image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=800"
  },
  {
    id: 6,
    name: "BMW 5 Series 2024",
    brand: "BMW",
    price: 49000,
    year: 2024,
    image: "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?w=800"
  }
];

const carList = document.getElementById("carList");
const search = document.getElementById("search");
const brand = document.getElementById("brand");
const sort = document.getElementById("sort");

let favorites = [];

function showCars() {
  let result = [...cars];

  const query = search.value.toLowerCase();

  result = result.filter(car =>
    car.name.toLowerCase().includes(query)
  );

  if (brand.value !== "all") {
    result = result.filter(car =>
      car.brand === brand.value
    );
  }

  if (sort.value === "low") {
    result.sort((a, b) => a.price - b.price);
  }

  if (sort.value === "high") {
    result.sort((a, b) => b.price - a.price);
  }

  carList.innerHTML = "";

  if (result.length === 0) {
    carList.innerHTML = "<h3>Унаа табылган жок.</h3>";
    return;
  }

  result.forEach(car => {
    const card = document.createElement("article");
    card.className = "car-card";

    card.innerHTML = `
      <img src="${car.image}" alt="${car.name}">
      <div class="car-info">
        <h3>${car.name}</h3>
        <p>Жылы: ${car.year}</p>
        <div class="price">$${car.price.toLocaleString()}</div>
        <div class="car-actions">
          <a class="details" href="details.html?id=${car.id}">
            Толук маалымат
          </a>
          <button class="favorite" data-id="${car.id}">
            ${favorites.includes(car.id) ? "❤️" : "♡"}
          </button>
        </div>
      </div>
    `;

    carList.appendChild(card);
  });
}

carList.addEventListener("click", event => {
  const button = event.target.closest(".favorite");

  if (!button) return;

  const id = Number(button.dataset.id);

  if (favorites.includes(id)) {
    favorites = favorites.filter(item => item !== id);
  } else {
    favorites.push(id);
  }

  showCars();
});

search.addEventListener("input", showCars);
brand.addEventListener("change", showCars);
sort.addEventListener("change", showCars);

document.getElementById("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("light");
});

showCars();
