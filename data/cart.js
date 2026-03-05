export let cart = undefined;

loadFromStorage();

export function loadFromStorage(){
    cart = JSON.parse(localStorage.getItem('cart'));

    if(!cart){
        cart = [{
        productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity: 2,
        deliveryOptionId: '1'
        }, {
        productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
        quantity: 1,
        deliveryOptionId: '2'
        }];
    }    
}

function saveToStorage(){
    localStorage.setItem('cart', JSON.stringify(cart))
}

//função para adicionar um item ao carrinho
export function addToCart(productId){
        let matchingItem;

        cart.forEach((cartItem) => {
            if(productId === cartItem.productId){
                matchingItem = cartItem;
            }
        });

        if(matchingItem){
            matchingItem.quantity +=  Number(document.querySelector(`.js-quantity-selector-${productId}`).value);
        }
        else {
            cart.push({
            productId: productId,
            quantity: Number(document.querySelector(`.js-quantity-selector-${productId}`).value),
            deliveryOptionId: '1'
        })
        }
        saveToStorage();
    };


    //função para remover um item do carrinho
    export function removeFromCart(productId) {
        const newCart = [];

        cart.forEach((cartItem) => {
            if(cartItem.productId !== productId){
                newCart.push(cartItem);
            }
        });

        cart = newCart;

        saveToStorage();
    };

    //função para modificar quantidade de itens a partir da botão update
    export function updateCheckoutCart(productId){
        let matchingItem;

        cart.forEach((cartItem) => {
            if(productId === cartItem.productId){
                matchingItem = cartItem;
            }
        });

        if(matchingItem){
            matchingItem.quantity = Number(document.querySelector(`.js-quantity-selector-${productId}`).value);
        }
        else {
            cart.push({
            productId: productId,
            quantity: Number(document.querySelector(`.js-quantity-selector-${productId}`).value)
        });
        }
        saveToStorage();
    };

    export function updateDeliveryOption (productId, deliveryOptionId) {
        let matchingItem;

        cart.forEach((cartItem) => {
            if(productId === cartItem.productId){
                matchingItem = cartItem;
            }
        });

        matchingItem.deliveryOptionId = deliveryOptionId;

        saveToStorage();
    }