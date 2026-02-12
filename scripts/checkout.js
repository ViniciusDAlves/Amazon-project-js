import {cart, removeFromCart, updateCheckoutCart} from '../data/cart.js';
import {products} from '../data/products.js';
import { formatCurrency } from './utils/money.js';
import { updateCartQuantity } from './amazon.js';


let cartSummaryHTML = '';

cart.forEach((cartItem) => {
        
    const productId = cartItem.productId;

    let matchingProduct;

    products.forEach((product) => {
        if(product.id === productId){
            matchingProduct = product;
        }
    });
    
        cartSummaryHTML += `
        <div class="cart-item-container 
            js-cart-container-${matchingProduct.id}">
                <div class="delivery-date">
                Delivery date: Tuesday, June 21
                </div>

                <div class="cart-item-details-grid">
                <img class="product-image"
                    src="${matchingProduct.image}">

                <div class="cart-item-details">
                    <div class="product-name">
                    ${matchingProduct.name}
                    </div>
                    <div class="product-price">
                    ${formatCurrency(matchingProduct.priceCents)}
                    </div>
                    <div class="product-quantity">
                    <span>
                        Quantity: <span class="quantity-label is-editing-quantity">${cartItem.quantity}</span>
                    </span>
                    <span class="update-quantity-link link-primary js-update-link is-editing-quantity" data-product-id= "${matchingProduct.id}">
                        Update
                    </span>
                    <input type="number" class="quantity-input js-quantity-selector-${productId}">
                    <span class="save-quantity-link link-primary js-save-link" data-product-id= "${matchingProduct.id}" ">Save</span>
                    <span class="delete-quantity-link link-primary js-delete-link" data-product-id= "${matchingProduct.id}">
                        Delete
                    </span>
                    </div>
                </div>

                <div class="delivery-options">
                    <div class="delivery-options-title">
                    Choose a delivery option:
                    </div>
                    <div class="delivery-option">
                    <input type="radio" checked
                        class="delivery-option-input"
                        name="delivery-option-${matchingProduct.id}">
                    <div>
                        <div class="delivery-option-date">
                        Tuesday, June 21
                        </div>
                        <div class="delivery-option-price">
                        FREE Shipping
                        </div>
                    </div>
                    </div>
                    <div class="delivery-option">
                    <input type="radio"
                        class="delivery-option-input"
                        name="delivery-option-${matchingProduct.id}">
                    <div>
                        <div class="delivery-option-date">
                        Wednesday, June 15
                        </div>
                        <div class="delivery-option-price">
                        $4.99 - Shipping
                        </div>
                    </div>
                    </div>
                    <div class="delivery-option">
                    <input type="radio"
                        class="delivery-option-input"
                        name="delivery-option-${matchingProduct.id}">
                    <div>
                        <div class="delivery-option-date">
                        Monday, June 13
                        </div>
                        <div class="delivery-option-price">
                        $9.99 - Shipping
                        </div>
                    </div>
                    </div>
                </div>
                </div>
            </div>
    `;

         
   
});

    //para renderizar o numero de itens no header do checkout  
     
     function updateCheckoutHeader() {
     const checkoutQuantity = updateCartQuantity();

     const checkoutElement = document.querySelector('.js-update-checkout-quantity');

        if (checkoutElement) {
        checkoutElement.innerHTML = `${checkoutQuantity} items`;
        }
    };
    
    updateCheckoutHeader();
   

    document.querySelector('.js-order-summary')
         .innerHTML = cartSummaryHTML;


    // Para usar funcionalidade Delete
    document.querySelectorAll('.js-delete-link').forEach((link) => {
        link.addEventListener('click', () => {
            const productId = link.dataset.productId;
            removeFromCart(productId);  
            
            const container = document.querySelector(`.js-cart-container-${productId}`);
            container.remove();
            updateCheckoutHeader(); 
        });
     });


     // Para usar funcionalidade Update
     document.querySelectorAll('.js-update-link').forEach((link) => {
        link.addEventListener('click', () => {
            const productId = link.dataset.productId;

            const container = document.querySelector(`.js-cart-container-${productId}`);
            if(container){
                container.classList.add('is-editing-quantity');
            };
        })
     });
    

     // Para voltar ao normal após clicar em save e atualizar o label da quantidade
     document.querySelectorAll('.js-save-link').forEach((link) => {
        link.addEventListener('click', () => {
            const productId = link.dataset.productId;

            updateCheckoutCart(productId);
            updateCheckoutHeader();
            const input = document.querySelector(`.js-quantity-selector-${productId}`);
            const newQuantity = Number(input.value);
            const quantityLabel = document.querySelector(`.js-cart-container-${productId} .quantity-label`);

            quantityLabel.innerHTML = newQuantity;
                

            const container = document.querySelector(`.js-cart-container-${productId}`);
            if(container){
                container.classList.remove('is-editing-quantity');
            };
            
            
        })
     });
    

     
     

     