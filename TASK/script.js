



const mainDiv = document.getElementById("main1");
const wishlistItems=JSON.parse(localStorage.getItem("wishlist")) || []




function fetchDataFromApi() {
    fetch("https://fakestoreapi.com/products")
        .then((res) => res.json())
        .then((data) => { 
            db = data
            db.forEach(product => {
                const card = document.createElement("div");
                card.classList.add("main__div__image")
                console.log(product.id
                );
                

                card.innerHTML = `
              <img src="${product.image}" alt="">
              <p id="productName">${product.title.slice(0, 5)}...</p>
              <p id="productCategori">${product.category}</p>
              <p id="productPrice">${product.price} ₼</p>
             <button class="cart" data-id="${product.id}">add to basket</button>
             <button class="wish" data-id="${product.id}">add to wish</button>
            `;
            mainDiv.appendChild(card);

            });
        });
}

function addToWishlist(product) {
    if (!product) return;

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    if (wishlist.some(item => item.id === product.id)) {
        alert("Bu məhsul artıq wishlist-də var!");
        return;
    }

    wishlist.push(product);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    alert("Məhsul wishlist-ə əlavə olundu!");
}


mainDiv.addEventListener("click", (e) => {
    if (e.target.classList.contains("wish")) {
        const id = +e.target.dataset.id;
        const product = db.find(p => p.id === id);
        addToWishlist(product);
    }
});
fetchDataFromApi()










// function renderUI(products) {
//     let str = ``
//     for (let i = 0; i < products.length; i++) {
//         str += `  <div class="main__div">
//                 <div class="main__div__image">
//                     <img src="${products[i].image}" alt="">
//                     <p id="productName">${products[i].title}</p>
//                     <p id="productCategori">${products[i].category}</p>
//                     <p id="productPrice">${products[i].price}</p>
//                     <button class="cart">add to cart</button>
//                     <button class="wish">add to wish</button>
//                 </div>
//             </div> `
//     }

// }