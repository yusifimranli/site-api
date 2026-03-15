const detailContainer = document.getElementById("detailContainer");

// 1. URL-dən ID-ni götürürük
const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get("id");

// 2. API-dən məlumatı çəkən funksiya
async function getProductDetails() {
    if (!productId) {
        detailContainer.innerHTML = "<h2 class='text-center py-10'>Məhsul ID-si tapılmadı.</h2>";
        return;
    }

    try {
        // Real API-yə müraciət edirik
        const response = await fetch(`https://fakestoreapi.com/products/${productId}`);
        const product = await response.json();

        if (product) {
            renderDetail(product);
        } else {
            detailContainer.innerHTML = "<h2 class='text-center py-10'>Məhsul tapılmadı.</h2>";
        }
    } catch (error) {
        console.error("Xəta baş verdi:", error);
        detailContainer.innerHTML = "<h2 class='text-center py-10'>Məlumat yüklənərkən xəta oldu.</h2>";
    }
}

// 3. HTML-i render edən funksiya
function renderDetail(product) {
    detailContainer.innerHTML = `
        <div class="grid items-start grid-cols-1 lg:grid-cols-5 gap-12 shadow-lg p-6 rounded-md bg-white">
          <div class="lg:col-span-3 w-full lg:sticky top-0 text-center">
            <div class="px-4 py-10 rounded-sm shadow-md relative bg-white">
              <img
                src="${product.image}" 
                alt="${product.title}"
                class="w-3/4 aspect-square object-contain mx-auto"
              />
              <button type="button" class="absolute top-4 right-4 cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" width="20px" fill="#ccc" class="hover:fill-red-500" viewBox="0 0 64 64">
                  <path d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"></path>
                </svg>
              </button>
            </div>
          </div>

          <div class="lg:col-span-2">
            <h3 class="text-2xl font-bold text-slate-900">${product.title}</h3>
            
            <div class="flex items-center gap-2 mt-2">
                <span class="text-sm font-semibold bg-blue-100 text-blue-700 px-2 py-0.5 rounded">${product.category}</span>
                <span class="text-sm text-gray-500">Rating: ${product.rating?.rate || 'N/A'} ★</span>
            </div>

            <p class="text-base text-slate-600 mt-6 leading-relaxed">
              ${product.description}
            </p>

            <div class="flex flex-wrap gap-4 mt-8 border-t pt-4">
              <p class="text-slate-900 text-3xl font-bold">$${product.price}</p>
            </div>

            <div class="flex gap-4 mt-10 max-w-md">
              <button type="button" class="w-full px-4 py-3 cursor-pointer bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-md transition-all">
                Buy now
              </button>
              <button type="button" class="w-full px-4 py-3 cursor-pointer border-2 border-blue-600 text-blue-600 font-bold rounded-md hover:bg-blue-50 transition-all">
                Add to cart
              </button>
            </div>
          </div>
        </div>
    `;
}

// Funksiyanı çağırırıq
getProductDetails();