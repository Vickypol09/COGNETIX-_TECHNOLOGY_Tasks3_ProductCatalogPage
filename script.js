const products = [
    { id: 1, name: "Ultra Wireless Headphones", category: "electronics", price: 299, image: "https://via.placeholder.com/200", badge: "New", date: "2023-10-01" },
    { id: 2, name: "Smart Watch Series 5", category: "wearables", price: 199, image: "https://via.placeholder.com/200", badge: "Sale", date: "2023-09-15" },
    { id: 3, name: "Mechanical Keyboard", category: "accessories", price: 89, image: "https://via.placeholder.com/200", badge: "", date: "2023-11-20" },
    { id: 4, name: "Gaming Mouse", category: "accessories", price: 45, image: "https://via.placeholder.com/200", badge: "", date: "2023-08-05" },
    { id: 5, name: "Noise Cancelling Earbuds", category: "electronics", price: 129, image: "https://via.placeholder.com/200", badge: "New", date: "2023-12-01" },
    { id: 6, name: "4K Monitor 27\"", category: "electronics", price: 450, image: "https://via.placeholder.com/200", badge: "", date: "2023-07-20" },
];

const productGrid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const priceFilter = document.getElementById('priceFilter');
const priceValue = document.getElementById('priceValue');
const sortOptions = document.getElementById('sortOptions');

function displayProducts(filteredList) {
    productGrid.innerHTML = "";
    
    if (filteredList.length === 0) {
        productGrid.innerHTML = "<p>No products found.</p>";
        return;
    }

    filteredList.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            ${product.badge ? `<span class="badge">${product.badge}</span>` : ''}
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="price">$${product.price}</p>
            <button style="width:100%; padding:8px; margin-top:10px; cursor:pointer;">Add to Cart</button>
        `;
        productGrid.appendChild(card);
    });
}

function filterAndSort() {
    let filtered = products.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchInput.value.toLowerCase());
        const matchesCategory = categoryFilter.value === "all" || p.category === categoryFilter.value;
        const matchesPrice = p.price <= priceFilter.value;
        return matchesSearch && matchesCategory && matchesPrice;
    });

    // Sorting
    const sortVal = sortOptions.value;
    if (sortVal === "lowHigh") filtered.sort((a, b) => a.price - b.price);
    if (sortVal === "highLow") filtered.sort((a, b) => b.price - a.price);
    if (sortVal === "newest") filtered.sort((a, b) => new Date(b.date) - new Date(a.date));

    displayProducts(filtered);
}

// Event Listeners
searchInput.addEventListener('input', filterAndSort);
categoryFilter.addEventListener('change', filterAndSort);
sortOptions.addEventListener('change', filterAndSort);
priceFilter.addEventListener('input', (e) => {
    priceValue.innerText = e.target.value;
    filterAndSort();
});

// Initial Load
displayProducts(products);