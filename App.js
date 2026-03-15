let productList = document.getElementById("productList");
let cartList = document.getElementById("cartList");
let cartCount = document.getElementById("cartCount");
let favCount = document.getElementById("favCount");
let favList = document.getElementById("favList");
let priceList = document.getElementById("priceList");

let sebet = [];
let favs = [];
let allProducts = []; // API-dən gələn datanı bura yığacağıq

// API-dən datanı çəkən funksiya
async function getData() {
    try {
        const res = await fetch('https://fakestoreapi.com/products');
        const data = await res.json();
        allProducts = data; // Datanı saxlayırıq ki, sonra sebetdə tapmaq asan olsun
        showProducts(data);
    } catch (error) {
        console.error("Data gəlmədi:", error);
    }
}

// Məhsulları ekrana yazdıran funksiya
function showProducts(data) {
    productList.innerHTML = data.map(item => `
        <div id="${item.id}" class="flex flex-col border border-gray-300 shadow-sm rounded-md p-1.5 transition-all relative overflow-hidden">
            <a onclick="showDetails('${item.id}')" href="javascript:void(0)" class="block">
                <div class="w-full bg-slate-50 rounded-md overflow-hidden">
                    <img src="${item.image}" alt="${item.title}" class="w-full aspect-square object-contain p-2" />
                </div>
                <div class="py-4 px-2 text-left">
                    <h6 class="text-sm font-semibold text-slate-900 line-clamp-2">${item.title}</h6>
                    <div class="mt-2">
                        <p class="text-slate-900 font-medium text-sm">
                            <span class="mr-1.5">MRP:</span>$${item.price}
                        </p>
                    </div>
                </div>
            </a>
            <div class="mt-3 h-10">
                <div class="flex items-center absolute bottom-0 left-0 right-0 w-full h-10 border-t border-gray-200">
                    <button onclick="addFavs(${item.id})" type="button" class="flex items-center justify-center cursor-pointer h-full w-1/4 hover:bg-gray-100">
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 fill-current text-gray-500" viewBox="0 0 64 64">
                            <path d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4Z"/>
                        </svg>
                    </button>
                    <button onclick="addBasket(${item.id})" type="button" class="flex items-center justify-center bg-[#fc2779] hover:bg-[#ff0968] text-sm text-white font-semibold h-full w-9/12">
                        Add to Bag
                    </button>
                </div>
            </div>
        </div>
    `).join("");
}

function showDetails(productId) {
    window.location.href = `detail.html?id=${productId}`;
}

// SEBET FUNKSİYALARI
function showSebet() {
    cartList.innerHTML = "";
    let totalPrice = 0;

    cartList.innerHTML = sebet.map((item, index) => {
        const product = allProducts.find(p => p.id === item.id);
        totalPrice += product.price * item.count;
        return `
            <div class="grid md:grid-cols-4 items-center md:gap-4 gap-6 py-4 border-b">
                <div class="col-span-2 flex items-center gap-6">
                    <div class="w-20 h-20 shrink-0"><img src="${product.image}" class="w-full h-full object-contain" /></div>
                    <div><h3 class="text-[15px] font-semibold text-slate-900">${product.title}</h3></div>
                </div>
                <div class="flex items-center gap-4">
                    <button onclick="updateCount(${index},'minus')" class="w-5 h-5 bg-gray-200 rounded-sm">-</button>
                    <span class="font-semibold">${item.count}</span>
                    <button onclick="updateCount(${index},'plus')" class="w-5 h-5 bg-gray-200 rounded-sm">+</button>
                </div>
                <div class="flex items-center justify-between">
                    <h4 class="font-semibold">$${(product.price * item.count).toFixed(2)}</h4>
                    <button onclick="removeItem(${index})" class="text-red-500 font-bold ml-2">X</button>
                </div>
            </div>`;
    }).join("");

    priceList.innerHTML = `<li class="flex justify-between text-lg pt-4 font-bold text-slate-900">Total <span>$${totalPrice.toFixed(2)}</span></li>`;
}

function addBasket(id) {
    let existingProduct = sebet.find(item => item.id === id);
    if (existingProduct) {
        existingProduct.count += 1;
    } else {
        sebet.push({ id: id, count: 1 });
    }
    cartCount.innerHTML = sebet.reduce((acc, curr) => acc + curr.count, 0);
    showSebet();
}

function removeItem(index) {
    sebet.splice(index, 1);
    cartCount.innerHTML = sebet.reduce((acc, curr) => acc + curr.count, 0);
    if (sebet.length === 0) document.getElementById('modal').style.display = 'none';
    showSebet();
}

function updateCount(index, action) {
    if (action === 'plus') sebet[index].count += 1;
    else if (action === 'minus') {
        if (sebet[index].count > 1) sebet[index].count -= 1;
        else sebet.splice(index, 1);
    }
    cartCount.innerHTML = sebet.reduce((acc, curr) => acc + curr.count, 0);
    showSebet();
}

function openSebet() {
    let modal = document.getElementById('modal');
    modal.style.display = (modal.style.display === 'none' || modal.style.display === '') ? 'block' : 'none';
}

// FAVORİT FUNKSİYALARI
function showFavs() {
    favList.innerHTML = favs.map((id, index) => {
        const fav = allProducts.find(f => f.id === id);
        return `
            <div class="flex items-center gap-4 py-4 border-b">
                <img src="${fav.image}" class="w-12 h-12 object-contain" />
                <div class="flex-1 text-sm font-semibold">${fav.title}</div>
                <button onclick="removeFav(${index})" class="text-red-500">Sil</button>
            </div>`;
    }).join("");
}

function addFavs(id) {
    if (!favs.includes(id)) {
        favs.push(id);
        favCount.innerHTML = favs.length;
        showFavs();
    }
}

function removeFav(index) {
    favs.splice(index, 1);
    favCount.innerHTML = favs.length;
    if (favs.length === 0) document.getElementById('modal2').style.display = 'none';
    showFavs();
}

function openFavs() {
    let modal2 = document.getElementById('modal2');
    modal2.style.display = (modal2.style.display === 'none' || modal2.style.display === '') ? 'block' : 'none';
}

// Başla
getData();