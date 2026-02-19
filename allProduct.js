const categoryLoader = () => {
    fetch("https://fakestoreapi.com/products/categories")
        .then(res => res.json())
        .then(categories => {
            displayCategories(categories);


        });

}
const trendingProductLoader = () => {
    fetch("https://fakestoreapi.com/products")
        .then(res => res.json())
        .then(products => {
            displayAllProduct(products);


        }
        );
}
let cart = [];
const displayCategories = (categories) => {
    const categoriesContainer = document.getElementById("categoris-container");
    const allLi = document.createElement("li");
    allLi.innerText = "All";
    allLi.className = "category-li btn border border-gray-400 px-3 rounded-lg active";

    allLi.addEventListener("click", () => {
        handleCategoryProduct("all", allLi);
    });

    categoriesContainer.appendChild(allLi);;

    categories.forEach(category => {

        const li = document.createElement("li");


        li.innerText = category;
        li.className = "category-li  btn border border-gray-400 px-3 rounded-lg";
        li.addEventListener('click', () => {
            handleCategoryProduct(category, li);
        })
        categoriesContainer.append(li);

    });
}
const handleCategoryProduct = (category, li) => {
    const allCategory = document.querySelectorAll(".category-li");
    allCategory.forEach(cat => {
        cat.classList.remove("active");
    });
    li.classList.add("active");
    displayCatPro(category);


}
const displayCatPro = (category) => {
    fetch("https://fakestoreapi.com/products")
        .then(res => res.json())
        .then(data => {
            let filterCategory;
            if (category === "all") {
                filterCategory = data;
            }
            else {
                filterCategory = data.filter(product => product.category === category);
            }

            displayAllProduct(filterCategory);
            document.getElementById("product_type").innerText = category;

        });


};
const displayProductDetail = (details) => {
    console.log(details);
    const modalContent = document.getElementById("modal_content");
    modalContent.innerHTML = `
    <h2 class="text-xl font-semibold">${details.title}</h2>
                    <p>${details.description}</p>
                    <div class="price_rating flex justify-between">
                        <h4 class="font-bold">$${details.price}</h4>
                                <p><i class="fa-solid fa-star"></i>${details.rating.rate} (${details.rating.count})</p>

                    </div>
                    <button onclick="loadCart(${details.id})" class="btn btn-primary"><i class="fa-solid fa-cart-arrow-down"></i>Add</button>
    `;
    document.getElementById("details").showModal();

}
const displayCartDetail = (details) => {
    console.log(details);
    const modalContent = document.getElementById("cart_content");
    modalContent.innerHTML = `
    <h2 class="text-xl font-semibold">${details.title} Added to cart successfully</h2>
                    
                    <div class="price_rating flex justify-between">
                        <h4 class="font-bold">Price = $${details.price}</h4>
                                <p><i class="fa-solid fa-star"></i>${details.rating.rate} (${details.rating.count})</p>

                    </div>
                    
    `;
    document.getElementById("cart_modal").showModal();


}
const removeItem = (id, price) => {
    cart = cart.filter(item => item !== id);
    loadCartfunc();
}
let total = 0;
const displayCartFunc = (details, element) => {

    const cartElement = document.getElementById("cartElement");
    const cartBody = document.getElementById("cartBody")
    const tr = document.createElement("tr");
    tr.innerHTML = `
    
                            
                            <td>${details.title.slice(0, 15)}</td>
                            <td>${details.price}</td>
                            <td onclick="removeItem(${element},${details.price})" class="btn"> remove</td>
                        
    `;
    cartBody.append(tr);

    console.log(element);

    document.getElementById("cartItem").showModal();

}
const loadCartfunc = () => {
    const cartElement = document.getElementById("cartElement");
    if (cart.length == 0) {
        document.getElementById("totalAmountText").innerText = "00";


    }
    cartElement.innerHTML = "";
    cartElement.innerHTML = `
    <thead>
                        <tr>

                            <th>title</th>
                            <th>price</th>
                            <th>quantity</th>
                        </tr>
                    </thead>
                    <tbody id="cartBody">
                    </tbody>
    `;
    total = 0;

    cart.forEach(element => {
        fetch(`https://fakestoreapi.com/products/${element}`)
            .then(res => res.json())
            .then(detail => {
                total += Number(detail.price);
                displayCartFunc(detail, element);
                document.getElementById("totalAmountText").innerText = total;

            });
    });
}

const loadDetails = (id) => {
    fetch(`https://fakestoreapi.com/products/${id}`)
        .then(res => res.json())
        .then(detail => {
            displayProductDetail(detail);

        });

}
const loadCart = (id) => {
    fetch(`https://fakestoreapi.com/products/${id}`)
        .then(res => res.json())
        .then(detail => {

            displayCartDetail(detail);
        });
    cart.push(id);
    console.log(cart);

}




const displayAllProduct = (products) => {
    const trendingContainer = document.getElementById("trending-product-container");
    trendingContainer.innerHTML = "";
    console.log(products);

    products.forEach(product => {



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
                            <button onclick="loadDetails(${product.id})" class="btn ">details</button>
                            <button onclick="loadCart(${product.id})" class="btn btn-primary"><i class="fa-solid fa-cart-arrow-down"></i>Add</button>
                        </div>
                    </div>

                </div>
        `


        trendingContainer.append(cards);

    });

}
// document.getElementById("my_modal_5").addEventListener('click', function () {
//     console.log("hello");
// }
// )
categoryLoader();
trendingProductLoader();