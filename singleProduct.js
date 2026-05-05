const getUrl = () => {
    let url = new URLSearchParams(window.location.search);
    let id = url.get('id');
    getProduct(id);
    console.log(id);
}

getUrl();

async function getProduct(id) {
    let res = await fetch(`https://dummyjson.com/products/${id}`);
    let product = await res.json();
    console.log(product);
    displayProduct(product);
};

const displayProduct = (product) => {
    let container = document.getElementById('container');

    const { thumbnail, price, rating, description, title } = product;

    container.innerHTML = `
        <div class="detail-card">
            
            <div class="image-box">
                <img src="${thumbnail}">
                <span class="price-badge">$${price}</span>
            </div>

            <div class="details">
                <h2>${title}</h2>
                <p class="rating">⭐ ${rating}</p>
                <p class="desc">${description}</p>
                <button>Buy Now</button>
            </div>

        </div>
    `;
};