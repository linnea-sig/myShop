const products = [
  { id: 1, name: "Headphones", price: 499, emoji: "🎧", category: "audio" },
  { id: 2, name: "Keyboard", price: 799, emoji: "⌨️", category: "computer" },
  { id: 3, name: "Mouse", price: 349, emoji: "🖱️", category: "computer" },
  { id: 4, name: "Webcam", price: 599, emoji: "📷", category: "computer" },
  { id: 5, name: "Speaker", price: 699, emoji: "🔊", category: "audio" },
  { id: 6, name: "Phone case", price: 149, emoji: "📱", category: "phone" },
  { id: 7, name: "Charger", price: 199, emoji: "🔌", category: "phone" },
  { id: 8, name: "Backpack", price: 899, emoji: "🎒", category: "other" },
  { id: 9, name: "Desk lamp", price: 299, emoji: "💡", category: "other" },
  { id: 10, name: "Notebook", price: 99, emoji: "📓", category: "other" },
];

const productList = document.querySelector("#product-list");
let cart = [];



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



function render() {
    productList.textContent = "";

    for (let i = 0; i < products.length; i++) {
        const card = document.createElement("div");
        card.classList.add("card");

        const productEmoji = document.createElement("p");
        productEmoji.textContent = products[i].emoji;

        const productName = document.createElement("h4");
        productName.textContent = products[i].name;

        const productPrice = document.createElement("p");
        productPrice.textContent = `${products[i].price} kr`;

        const addBtn = document.createElement("button");
        addBtn.textContent = "Add to cart";
        addBtn.classList.add("button");

        addBtn.addEventListener("click", function() {
            const cartObject = {
                id: products[i].id,
                emoji: productEmoji.textContent,
                name: productName.textContent,
                price: products[i].price
            };

            cart.push(cartObject);
            console.log(cart);
            save();
        });

        card.appendChild(productEmoji);
        card.appendChild(productName);
        card.appendChild(productPrice);
        card.appendChild(addBtn);

        productList.appendChild(card);
    };
};

render();