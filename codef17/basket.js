let basket = JSON.parse(localStorage.getItem("basket")) || [];

function renderBasket() {
    const container = document.getElementById("basketList");
    container.innerHTML = "";

    let total = 0;

    if (basket.length === 0) {
        container.innerHTML = "<p>Səbət boşdur!</p>";
    }

    basket.forEach((item, index) => {
        container.innerHTML += `
            <div class="product-card">
                <img class="product-img" src="${item.image}" alt="${item.title}">
                <h3>${item.title}</h3>
                <p>Price: ${item.price} ₼</p>
                <p>Quantity: ${item.count}</p>
                <p>Total: ${item.price * item.count} ₼</p>
                <button onclick="removeFromBasket(${index})">Sil</button>
            </div>
        `;
        total += item.count * item.price;
    });

    document.getElementById("basketTotal").innerText = total;
}


function removeFromBasket(index) {
    basket.splice(index, 1); // məhsulu silir
    localStorage.setItem("basket", JSON.stringify(basket)); // yeniləyir
    renderBasket(); // səhifəni yenidən qurur

    // SweetAlert2 mesajı
   const swalWithBootstrapButtons = Swal.mixin({
  customClass: {
    confirmButton: "btn btn-success",
    cancelButton: "btn btn-danger"
  },
  buttonsStyling: false
});

}
renderBasket();