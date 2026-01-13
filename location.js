const map = L.map('map').setView([7.0000, 79.9200], 12);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

const storeLocations = [
  {
    name: "Wattala",
    address: "No.335, Negombo Road, Wattala",
    lat: 6.9953,
    lng: 79.8880
  },
  {
    name: "Enderamulla",
    address: "No.459, Enderamulla, Wattala",
    lat: 7.0104,
    lng: 79.9132
  },
  {
    name: "Mattakkuliya",
    address: "No.851, Aluthmawatha Road, Colombo 15",
    lat: 6.9613,
    lng: 79.8581
  },
  {
    name: "Kiribathgoda",
    address: "No.70A, Kandy Road, Dalugama, Kelaniya",
    lat: 6.9750,
    lng: 79.9228
  }
];

storeLocations.forEach((store) => {
  L.marker([store.lat, store.lng])
    .addTo(map)
    .bindPopup(`<b>${store.name}</b><br>${store.address}`);
});

const orderButtons = document.querySelectorAll('.order-btn');
const selectedOutletDiv = document.getElementById('selected-outlet');

orderButtons.forEach((btn, index) => {
  btn.addEventListener('click', () => {
    const selected = storeLocations[index];
    selectedOutletDiv.textContent = `You selected: ${selected.name} Outlet`;

    setTimeout(() => {
      window.location.href = 'menu.html';
    }, 1500);
  });
});
// Hide loader after short delay
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
  }, 1500);
});
