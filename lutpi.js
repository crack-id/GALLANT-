
function filterGallery(category) {
    const items = document.querySelectorAll('.gallery-item');

    items.forEach(item => {
        if (category === 'all' || item.dataset.category === category) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}



// ======================================
// DATA PRODUK
// ======================================

const products = [
    { id: 1, name: "Trail Running Shoes", price: 450000 },
    { id: 2, name: "Trekking Shoes", price: 550000 },
    { id: 3, name: "Crampon Shoes", price: 650000 },
    { id: 4, name: "Hydropack", price: 180000 },
    { id: 5, name: "Carrier Outdoor", price: 350000 },
    { id: 6, name: "Daypack", price: 220000 },
    { id: 7, name: "Gorpcore Jacket", price: 400000 },
    { id: 8, name: "Puffer Jacket", price: 500000 },
    { id: 9, name: "Windbreaker Jacket", price: 380000 },
    { id: 10, name: "Dome Camping", price: 850000 },
    { id: 11, name: "Tunnel Tent", price: 1200000 },
    { id: 12, name: "A-Frame Tent", price: 750000 }
];


// ======================================
// DATA KERANJANG
// ======================================

let cart = [];


// ======================================
// FORMAT RUPIAH
// ======================================

function formatRupiah(number) {

    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0
    }).format(number);

}


// ======================================
// TAMBAH PRODUK
// ======================================

function addToCart(id) {

    const product = products.find(item => item.id === id);

    if (!product) return;

    const existingProduct = cart.find(item => item.id === id);

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    renderCart();

}


// ======================================
// TAMPILKAN KERANJANG
// ======================================

function renderCart() {

    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const cartCount = document.getElementById('cart-count');

    if (!cartItems || !cartTotal || !cartCount) return;

    cartItems.innerHTML = '';

    let total = 0;
    let totalItems = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="text-gray-500">
                Keranjang masih kosong.
            </p>
        `;

    }

    cart.forEach((item, index) => {

        const subtotal = item.price * item.quantity;

        total += subtotal;
        totalItems += item.quantity;

        cartItems.innerHTML += `

            <div class="flex flex-wrap justify-between items-center gap-4 border-b border-gray-300 pb-4">

                <div>

                    <h3 class="font-semibold text-[#1B4332]">
                        ${item.name}
                    </h3>

                    <p class="text-gray-600 text-sm">
                        ${formatRupiah(item.price)}
                    </p>

                </div>

                <div class="flex items-center gap-3">

                    <button
                        onclick="changeQuantity(${index}, -1)"
                        class="bg-gray-200 px-3 py-1 rounded">
                        -
                    </button>

                    <span>${item.quantity}</span>

                    <button
                        onclick="changeQuantity(${index}, 1)"
                        class="bg-gray-200 px-3 py-1 rounded">
                        +
                    </button>

                    <button
                        onclick="removeItem(${index})"
                        class="text-red-600 font-semibold ml-2">
                        Hapus
                    </button>

                </div>

                <span class="font-semibold">
                    ${formatRupiah(subtotal)}
                </span>

            </div>

        `;

    });

    cartTotal.textContent = formatRupiah(total);
    cartCount.textContent = totalItems;

}


// ======================================
// UBAH JUMLAH PRODUK
// ======================================

function changeQuantity(index, amount) {

    if (!cart[index]) return;

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    renderCart();

}


// ======================================
// HAPUS PRODUK
// ======================================

function removeItem(index) {

    if (!cart[index]) return;

    cart.splice(index, 1);

    renderCart();

}


// ======================================
// FILTER KATEGORI SMOOTH
// ======================================

let filterTimeout;

function filterGallery(category) {

    const items = document.querySelectorAll('.gallery-item');

    // Batalkan timer sebelumnya
    clearTimeout(filterTimeout);

    // Tahap 1: Hilangkan produk lama
    items.forEach(item => {

        item.classList.add('hide');

    });

    // Tahap 2: Tunggu animasi selesai
    filterTimeout = setTimeout(() => {

        items.forEach(item => {

            const match =
                category === 'all' ||
                item.dataset.category === category;

            if (match) {

                item.style.display = 'block';

            } else {

                item.style.display = 'none';

            }

        });

        // Tahap 3: Munculkan produk baru
        requestAnimationFrame(() => {

            requestAnimationFrame(() => {

                items.forEach(item => {

                    if (item.style.display !== 'none') {

                        item.classList.remove('hide');

                    }

                });

            });

        });

    }, 500);

}


// ======================================
// CHECKOUT
// ======================================

function checkout() {

    if (cart.length === 0) {

        alert('Keranjang masih kosong!');

        return;

    }

    let message = "Halo GALLANT STORE, saya ingin memesan:\n\n";

    let total = 0;

    cart.forEach(item => {

        const subtotal = item.price * item.quantity;

        total += subtotal;

        message += `${item.name} x${item.quantity} = ${formatRupiah(subtotal)}\n`;

    });

    message += `\nTotal: ${formatRupiah(total)}`;

    const phone = "6285726362281";

    const whatsappURL =
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, '_blank');

}


// ======================================
// NAVBAR MOBILE
// ======================================

const menuToggle = document.getElementById('menu-toggle');

const navbarMenu = document.getElementById('navbar-menu');

if (menuToggle && navbarMenu) {

    menuToggle.addEventListener('click', () => {

        navbarMenu.classList.toggle('hidden');

    });

}


// ======================================
// INISIALISASI
// ======================================

renderCart();

