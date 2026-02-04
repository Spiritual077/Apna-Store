async function getProducts() {
    try{
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();
        console.log(data);

        const container = document.getElementById("parentContainer");

        data.forEach((items) => {
            const card = document.createElement("div");
            card.className = "productCard";

            card.innerHTML = `
                <img src = '${items.image}'/>
                <h4>${items.title}</h4>
                <p>$ ${items.price} </p>
                <button>Buy Now</button>
            `;

            container.appendChild(card);
        });
    } catch (error) {
        console.log(error);
    }
}

getProducts();