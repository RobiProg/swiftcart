const trendingProductLoader = () => {
    fetch("https://fakestoreapi.com/products")
        .then(res => res.json())
        .then(products => displayAllProduct(products));
}
// id: 1,
// title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
// price: 109.95,
// description: "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
// category: "men's clothing",
// image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
// rating: {
// rate: 3.9,
// count: 120

function getRandomProduct(products, count) {
    const shuffled = [...products];
    for (let i = shuffled.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.slice(0, count);
}



const displayAllProduct = (products) => {


    const randomThree = getRandomProduct(products, 3)

    randomThree.forEach(product => {

        const trendingContainer = document.getElementById("trending-product-container");
        const cards = document.createElement("div");
        cards.innerHTML = `
        <div class="product-card border border-gray-400 space-y-3  p-2">
                    <div class="product-img bg-gray-200">
                        <img src="${product.image}" alt=""
                            class="max-w-11/12 mx-auto h-[300px] my-auto">
                    </div>
                    <div class="card-content max-w-11/12 mx-auto space-y-3">
                        <div class="catergory_ratting flex justify-between">
                            <p>${product.category}</p>
                            <p><i class="fa-solid fa-star"></i>${product.rating.rate}(${product.rating.count})</p>
                        </div>
                        <h4 class="text-xl font-bold ">${product.title}</h4>
                        <p class="text-xl font-semibold">$${product.price}</p>
                        <div class="btn-div flex justify-between">
                            <button class="btn ">details</button>
                            <button class="btn btn-primary"><i class="fa-solid fa-cart-arrow-down"></i>Add</button>
                        </div>
                    </div>

                </div>
        `
        trendingContainer.append(cards);
    });

}

trendingProductLoader();

