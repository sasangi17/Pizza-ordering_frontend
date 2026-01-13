const pizzas = [
  { name: "Pepperoni", basePrice: 800, img: "images/Pepperoni Passion.jpeg", desc: "Pepperoni slices with cheese on crispy crust." },
  { name: "Veggie Delight", basePrice: 1000, img: "images/Spring Veggie Delight Pizza.jpeg", desc: "Mixed veggies and herbs on a soft cheesy base." },
  { name: "Cheese Lovers", basePrice: 1100, img: "images/Get ready to indulge in a slice of cheesy….jpeg", desc: "Loaded with three kinds of rich, melty cheese." },
  { name: "BBQ Chicken", basePrice: 1200, img: "images/BBQ Chicken Pizza.jpeg", desc: "Grilled chicken with BBQ sauce and cheese." },
  { name: "Hawaiian Heaven", basePrice: 900, img: "images/Hawaiian Pizza Recipe 🍍🍕  A perfect balance of….jpeg", desc: "Ham and pineapple on cheesy tomato crust." },
  { name: "White Sauce ", basePrice: 900, img: "images/Cheese Burst.jpeg", desc: "Creamy white sauce with mushrooms and herbs." },
  { name: "Peri Peri Chicken", basePrice: 900, img: "images/Peri Peri Chicken.jpeg", desc: "Spicy peri peri chicken with jalapeños." },
  { name: "Truffle Mushroom", basePrice: 900, img: "images/Truffle Mushroom.jpeg", desc: "Truffle oil with mushrooms and mozzarella cheese." },
  { name: "Seafood Lovers", basePrice: 900, img: "images/Seafood Lovers.jpeg", desc: "Shrimp and crab on cheesy tomato base." },
  { name: "Mac & Cheese ", basePrice: 900, img: "images/Mac & Cheese Pizza.jpeg", desc: "Creamy mac and cheese on buttery pizza crust." },
  { name: "Italian Classic", basePrice: 900, img: "images/Italian Classic.jpeg", desc: "Tomatoes, olives, and basil on a cheese base." },
  { name: "Farmhouse", basePrice: 900, img: "images/Farmhouse pizza.jpeg", desc: "Fresh veggies and cheese on a soft crust." },
  { name: "Spinach Alfredo", basePrice: 900, img: "images/Spinach Alfredo.jpeg", desc: "Spinach and Alfredo sauce with cheese." },
  { name: "Meat Feast", basePrice: 900, img: "images/Meat Feast.jpeg", desc: "Sausage, ham, and beef with mozzarella." },
  { name: "Margherita", basePrice: 900, img: "images/Pizza Margherita Recipe.jpeg", desc: "Classic tomato, mozzarella, and basil." },
  { name: "Buffalo Chicken", basePrice: 900, img: "images/Buffalo Chicken.jpeg", desc: "Buffalo sauce with spicy chicken and cheese." },
  { name: "Spicy Paneer", basePrice: 900, img: "images/Spicy Paneer.jpeg", desc: "Paneer cubes in spicy Indian-style sauce with herbs." },
  { name: "Mexican Fiesta", basePrice: 900, img: "images/Mexican Pizza.jpeg", desc: "Jalapeños and salsa on cheesy Mexican base." },
  { name: "Four Cheese", basePrice: 900, img: "images/Four Cheese.jpeg", desc: "Mozzarella, parmesan, gouda, and blue cheese." },
  { name: "Tandoori Chicken", basePrice: 900, img: "images/Tandoori Chicken.jpeg", desc: "Tandoori chicken with herbs, onions, and soft crust." },
];

const sizeMultipliers = {
  Small: 1,
  Medium: 1.5,
  Large: 2
};

let cart = [];

const menuDiv = document.getElementById("pizzaMenu");
const cartList = document.getElementById("cartList");
const totalEl = document.getElementById("total");
const cartCount = document.getElementById("cartCount");

function renderMenu() {
  pizzas.forEach((pizza, index) => {
    const card = document.createElement("div");
    card.className = "card pizza-card";
    card.innerHTML = `
      <img src="${pizza.img}" alt="${pizza.name}">
      <h3>${pizza.name}</h3>
      <p>${pizza.desc}</p>
      <select id="size-${index}">
        <option value="Small">Small - Rs. ${Math.round(pizza.basePrice * sizeMultipliers.Small)}</option>
        <option value="Medium">Medium - Rs. ${Math.round(pizza.basePrice * sizeMultipliers.Medium)}</option>
        <option value="Large">Large - Rs. ${Math.round(pizza.basePrice * sizeMultipliers.Large)}</option>
      </select>
      <button onclick="addToCart(${index})">Add to Cart</button>
    `;
    menuDiv.appendChild(card);
  });
}

function renderCart() {
  cartList.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    const li = document.createElement("li");
    li.innerHTML = `
      <div>
        ${item.name} (${item.size})<br>Rs. ${item.price}
      </div>
      <button class="remove-btn" onclick="removeFromCart(${index})">X</button>
    `;
    cartList.appendChild(li);
  });

  totalEl.textContent = `Total: Rs. ${total}`;
  cartCount.textContent = `Items in cart: ${cart.length}`;
}

function addToCart(index) {
  const size = document.getElementById(`size-${index}`).value;
  const multiplier = sizeMultipliers[size];
  const price = Math.round(pizzas[index].basePrice * multiplier);

  const item = {
    name: pizzas[index].name,
    size: size,
    price: price
  };

  cart.push(item);
  renderCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
}

function checkout() {
  if (cart.length === 0) {
    alert("Cart is empty!");
    return;
  }

  // Prompt for customer details
  const customer_name = prompt("Enter your name:");
  const phone = prompt("Enter your phone number:");
  const address = prompt("Enter your address:");

  if (!customer_name || !phone || !address) {
    alert("Please fill in all customer details.");
    return;
  }

  const orderData = {
    customer_name,
    phone,
    address,
    cart: cart,
    total: cart.reduce((sum, item) => sum + item.price, 0)
  };

  fetch("submit_order.php", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(orderData)
  })
    .then(res => res.text())
    .then(response => {
      document.body.innerHTML = `
        <div class="success-message">
          <h1>🎉 Order Placed Successfully!</h1>
          <p>Thank you ${customer_name}. Your pizza is on the way!</p>
          <p>Total: Rs. ${orderData.total}</p>
          <button onclick="location.reload()">Back to Menu</button>
        </div>
      `;
    })
    .catch(error => {
      console.error("Order Error:", error);
      alert("There was a problem placing your order. Please try again.");
    });
}

function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("active");
}

renderMenu();
renderCart();

window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
  }, 1500);
});
