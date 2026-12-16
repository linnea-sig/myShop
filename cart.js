const cartList = document.querySelector("#cart-list");
const totalText = document.querySelector("#total-text");

let cart = [];
let total = 0;

try {
    const saved = localStorage.getItem("cart");
    cart = JSON.parse(saved) || []
} catch (error) {
    console.log("Could not read saved items");
    cart = [];
}

function save() {
    const cartText = JSON.stringify(cart);
    localStorage.setItem("cart", cartText);
};

console.log(cart)



function render() {
    cartList.textContent = "";
    total = 0;

    for (let i = 0; i < cart.length; i++) {
        const item = document.createElement("div");
        item.classList.add("item");

        const itemName = document.createElement("div");
        const itemPrice = document.createElement("div");

        const productEmoji = document.createElement("p");
        productEmoji.textContent = cart[i].emoji;

        const productName = document.createElement("h4");
        productName.textContent = cart[i].name;

        const productPrice = document.createElement("p");
        productPrice.textContent = `${cart[i].price} kr`;

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "X";
        removeBtn.classList.add("remove-button");

        removeBtn.addEventListener("click", function() {
            cart.splice(i, 1);
            save();
            render();
            console.log(cart)
        })

        itemName.appendChild(productEmoji);
        itemName.appendChild(productName);
        itemPrice.appendChild(productPrice);
        itemPrice.appendChild(removeBtn);

        item.appendChild(itemName);
        item.appendChild(itemPrice);

        cartList.appendChild(item);

        total += cart[i].price;
    };

    totalText.textContent = `${total} kr`;
};

render();
console.log(total);