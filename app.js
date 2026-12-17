const menu = [
  { id: 1, name: 'Idli', price: 30 },
  { id: 2, name: 'Masala Dosa', price: 50 },
  { id: 3, name: 'Veg Meals', price: 80 },
  { id: 4, name: 'Tea', price: 15 }
];

const $ = id => document.getElementById(id);
const load = key => JSON.parse(localStorage.getItem(key) || '[]');
const save = (key, value) => localStorage.setItem(key, JSON.stringify(value));
let cart = load('cart');
let orders = load('orders');

function render() {
  $('menu').innerHTML = menu.map(i =>
    `<li>${i.name} - ₹${i.price} <button data-add="${i.id}">Add</button></li>`).join('');
  $('cart').innerHTML = cart.map((i, n) =>
    `<li>${i.name} - ₹${i.price} <button data-remove="${n}">Remove</button></li>`).join('');
  $('total').textContent = cart.reduce((sum, i) => sum + i.price, 0);
  $('orders').innerHTML = orders.map(o =>
    `<li>Order ${o.id} - ₹${o.total} <span>${o.status}</span></li>`).join('');
  $('status').textContent = navigator.onLine ? 'Online' : 'Offline: orders will be saved';
}

function sync() {
  if (navigator.onLine) {
    orders.forEach(o => o.status = 'Sent');
    save('orders', orders);
  }
  render();
}

document.addEventListener('click', e => {
  const { add, remove } = e.target.dataset;
  if (add) cart.push(menu.find(i => i.id === Number(add)));
  if (remove) cart.splice(Number(remove), 1);
  if (e.target.id === 'order' && cart.length) {
    const total = cart.reduce((sum, i) => sum + i.price, 0);
    orders.push({ id: orders.length + 1, total, status: 'Pending' });
    cart = [];
  }
  save('cart', cart);
  save('orders', orders);
  sync();
});

window.addEventListener('online', sync);
window.addEventListener('offline', render);
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
sync();
