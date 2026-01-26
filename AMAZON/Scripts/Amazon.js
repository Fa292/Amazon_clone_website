const products = [{
    image: "./Amazon images/athletic-cotton-socks-6-pairs.jpg",
    name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
    rating: {
        stars: 4.5,
        count: 87
    },
    priceCents: 1090
}, {
    image: "./Amazon images/intermediate-composite-basketball.jpg",
    name: "Intermediate Size Basketball",
    rating: {
        stars: 4,
        count: 127
    },
    priceCents: 2095
}, {
    image: "./Amazon images/adults-plain-cotton-tshirt-2-pack-teal.jpg",
    name: "Adults Plain Cotton T-Shirt - 2 Pack",
    rating: {
        stars: 4.5,
        count: 56
    },
    priceCents: 799
}];
let productsHtml = "";
products.forEach((product) => {
    
    productsHtml += `
    <div class="product-preview">
        <div class="product-image-container"><img class="product-image" src="${product.image}" alt=""></div>
        <div class="product-name">${product.name}</div>
        <div class="rating-container">
            <img class="rating-image" src="./Amazon images/rating-${product.rating.stars * 10}.png" alt="">
            <div>${product.rating.count}</div>
        </div>
        <div class="product-price">$${(product.priceCents / 100).toFixed(2)}</div>
        <div class="quantity-container">
            <select class="quantity-selector" name="" id="">
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="6">6</option>
                <option value="7">7</option>
                <option value="8">8</option>
                <option value="9">9</option>
                <option value="10">10</option>
                
            </select>
        </div>
        <div>
            <button class="cart-button">Add to cart</button>
        </div>
    </div>`;
    
});
document.querySelector(".js-grid-container").innerHTML = productsHtml;


