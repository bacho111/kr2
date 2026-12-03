const extractNumbers = (str) => {
  return (str.match(/\d+/g) || []).map(Number);
};

console.log("Задание 1:", extractNumbers("a1fg5hj6")); // [1, 5, 6]

function fibonacci(a = 0, b = 1) {
  if (a > 144) return;
  console.log("Фибоначчи:", a);
  setTimeout(() => fibonacci(b, a + b), 1000);
}

fibonacci();

async function getTitles() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    if (!response.ok) throw new Error(`Ошибка запроса: ${response.status}`);

    const products = await response.json();
    products.forEach((product) => console.log("Title:", product.title));
  } catch (error) {
    console.error("Задание 3, ошибка:", error.message);
  }
}

getTitles();

{
  const colors = document.getElementById("colors");

  colors.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    document.body.style.backgroundColor = button.textContent.trim();
  });
}

{
  const toggleBtn = document.getElementById("toggleBtn");
  const menu = document.getElementById("menu");
  const items = menu.querySelectorAll("li");

  toggleBtn.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    toggleBtn.textContent = isOpen ? "Закрыть меню" : "Открыть меню";
  });

  items.forEach((item) => {
    item.addEventListener("click", () => {
      items.forEach((el) => el.classList.remove("active"));
      item.classList.add("active");
    });
  });
}

{
  const counter = document.getElementById("counter");
  let count = 0;

  const timer = setInterval(() => {
    count++;
    counter.textContent = count;
    if (count >= 100) clearInterval(timer);
  }, 1);
}

{
  const list = document.getElementById("productsList");

  async function loadProducts() {
    try {
      const response = await fetch("products.json");
      if (!response.ok) throw new Error(`Ошибка: ${response.status}`);

      const products = await response.json();

      const available = products.filter((product) => product.inStock);

      list.innerHTML = available
        .map(
          (p) => `
                    <div class="card">
                        <h3>${p.name}</h3>
                        <p>${p.price} сом</p>
                    </div>`,
        )
        .join("");
    } catch (error) {
      list.textContent = "Не удалось загрузить товары: " + error.message;
    }
  }

  loadProducts();
}

{
  const loadBtn = document.getElementById("loadBtn");
  const searchInput = document.getElementById("search");
  const list = document.getElementById("storeList");

  let products = [];

  function render(items) {
    if (items.length === 0) {
      list.textContent = "Ничего не найдено";
      return;
    }
    list.innerHTML = items
      .map(
        (p) => `
                <div class="card">
                    <h3>${p.title}</h3>
                    <p>Цена: $${p.price}</p>
                    <p>Рейтинг: ${p.rating.rate} (${p.rating.count})</p>
                </div>`,
      )
      .join("");
  }

  async function loadStore() {
    try {
      const response = await fetch("https://fakestoreapi.com/products");
      if (!response.ok) throw new Error(`Ошибка: ${response.status}`);
      products = await response.json();
      render(products);
    } catch (error) {
      list.textContent = "Не удалось загрузить товары: " + error.message;
    }
  }

  loadBtn.addEventListener("click", loadStore);

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase().trim();
    render(products.filter((p) => p.title.toLowerCase().includes(query)));
  });
}