import {cart} from "../Data/cart.js";
import {products} from "../Data/products.js";
import { formatCurrency } from "./utils/money.js";

let productsHtml = "";
products.forEach((product) => {
    
    productsHtml += `
    <div class="product-preview">
        <div class="product-image-container"><img class="product-image" src="${product.image}" alt=""></div>
        <div class="product-name">${product.name}</div>
        <div class="rating-container">
            <img class="rating-image" src="./images/ratings/rating-${product.rating.stars * 10}.png" alt="">
            <div>${product.rating.count}</div>
        </div>
        <div class="product-price">$${formatCurrency(product.priceCents)}</div>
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
            <button class="cart-button js-add-to-cart button-primary" data-product-id = "${product.id}">Add to cart</button>
        </div>
    </div>`;
    
});
document.querySelector(".js-grid-container").innerHTML = productsHtml;
function addToCart(productId){

    let marchingItem;
    cart.forEach((item) => {
        if (productId === item.productId){
            marchingItem = item;
            

        }
        
    });
    if (marchingItem){
        marchingItem.quantity += 1;
    } else{
        cart.push({
        productId: productId,
        quantity: 1
    });
    }
}
function updateCartQuantity(){
    totalQuantity += 1;
    document.querySelector(".js-order-count").innerHTML = totalQuantity;
}
let totalQuantity = 0;
document.querySelectorAll(".js-add-to-cart").forEach((button) => {
    button.addEventListener("click", () => {
        const productId = button.dataset.productId;
        addToCart(productId);
        updateCartQuantity();
        });
});



