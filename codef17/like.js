let wish = JSON.parse(localStorage.getItem("wish")) || []; // Bəyənilənlər məhsulları

function renderWish() {
    const container = document.getElementById("likeList");
    container.innerHTML = "";

    if (wish.length === 0) {
        container.innerHTML = "<p>Heç bir məhsul bəyənilməyib.</p>";
        return;
    }

    wish.forEach((item, index) => {
        container.innerHTML += `
            <div class="product-card">
                <img class="product-img" src="${item.image}" alt="${item.title}">
                <h3>${item.title}</h3>
                <p>Price: ${item.price} ₼</p>
                <button onclick="removeFromWish(${index})">Sil</button>
            </div>
        `;
    });
}


function removeFromWish(index) {
    wish.splice(index, 1); 
    localStorage.setItem("wish", JSON.stringify(wish)); 
    renderWish(); 
}


renderWish();
