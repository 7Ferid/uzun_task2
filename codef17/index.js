let products = [];


fetch("https://fakestoreapi.com/products")
  .then(res => res.json())
  .then(data => {
    products = data;
    renderProducts(products);
  })
  .catch(err => console.log("Xəta:", err));

let basket = JSON.parse(localStorage.getItem("basket")) || [];
let wish = JSON.parse(localStorage.getItem("wish")) || []; 


function renderProducts(list) {
    const container = document.getElementById("productList");
    container.innerHTML = "";

    list.forEach(p => {
        container.innerHTML += `
        <div class="product-card">
            <img class="product-img" src="${p.image}">
            <h3>${p.title}</h3>
            <p>${p.price} ₼</p>
            <button onclick="addToBasket(${p.id})">Səbətə əlavə et</button>
            <button onclick="addToWish(${p.id})">Like</button>
        </div>`;
    });
}


function addToWish(id) {
    const p = products.find(item => item.id === id);
    if (!wish.includes(p)) {
        wish.push(p);
        localStorage.setItem("wish", JSON.stringify(wish)); 
    }
    document.getElementById("wishCount").innerText = wish.length;
}


function addToBasket(id) {
    let item = basket.find(x => x.id === id);
    if (item) item.count++;
    else {
        const p = products.find(x => x.id === id);
        basket.push({
            ...p,
            count: 1
        });
    }
    updateBasketCount();
    localStorage.setItem("basket", JSON.stringify(basket));
    Swal.fire({
  position: "top-end",
  icon: "success",
  title: "Mehsul sebete elave olundu",
  showConfirmButton: false,
  timer: 1500
});

}


function updateBasketCount() {
    const total = basket.reduce((s, x) => s + x.count, 0);
    document.getElementById("basketCount").innerText = total;
}

basket.forEach(item => {
    if (item.count) {
        updateBasketCount();
    }
});
document.getElementById("searchInput").addEventListener("keyup", function () {
    const value = this.value.toLowerCase(); 
    const filtered = products.filter(p => p.title.toLowerCase().includes(value)); 
    renderProducts(filtered); 
});