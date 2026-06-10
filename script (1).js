let currentUser = null;
let myAds = [];
let allListings = [
    { id: 1, title: "iPhone 13", price: 45000, category: "Mobiles", desc: "Excellent condition", img: "https://picsum.photos/id/20/300/200" },
    { id: 2, title: "Honda City 2019", price: 850000, category: "Vehicles", desc: "Low mileage", img: "https://picsum.photos/id/1071/300/200" },
    { id: 3, title: "Sony Headphones", price: 4500, category: "Electronics", desc: "Brand new", img: "https://picsum.photos/id/201/300/200" },
    { id: 4, title: "Sofa Set", price: 12000, category: "Furniture", desc: "Wooden sofa", img: "https://picsum.photos/id/251/300/200" }
];

function showSection(section) {
    document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));
    document.getElementById(section + '-section').classList.remove('hidden');
    
    if (section === 'home') renderFeatured();
    if (section === 'dashboard') renderMyAds();
}

function renderFeatured() {
    const container = document.getElementById('featured-listings');
    container.innerHTML = allListings.map(item => `
        <div onclick="viewAd(${item.id})" class="listing-card bg-white rounded-3xl overflow-hidden shadow cursor-pointer">
            <img src="${item.img}" class="w-full h-48 object-cover">
            <div class="p-5">
                <p class="font-bold text-xl">₹${item.price.toLocaleString('en-IN')}</p>
                <p class="font-medium">${item.title}</p>
                <p class="text-sm text-gray-500">${item.category}</p>
            </div>
        </div>
    `).join('');
}

function renderCategories() {
    const categories = ["Mobiles", "Vehicles", "Property", "Electronics", "Furniture"];
    const container = document.getElementById('categories');
    container.innerHTML = categories.map(cat => `
        <div onclick="filterByCategory('${cat}')" class="bg-white p-6 rounded-3xl text-center cursor-pointer hover:bg-green-50">
            <p class="font-medium">${cat}</p>
        </div>
    `).join('');
}

function filterByCategory(cat) {
    const filtered = allListings.filter(item => item.category === cat);
    const container = document.getElementById('featured-listings');
    container.innerHTML = filtered.map(item => `
        <div onclick="viewAd(${item.id})" class="listing-card bg-white rounded-3xl overflow-hidden shadow cursor-pointer">
            <img src="${item.img}" class="w-full h-48 object-cover">
            <div class="p-5">
                <p class="font-bold text-xl">₹${item.price.toLocaleString('en-IN')}</p>
                <p class="font-medium">${item.title}</p>
            </div>
        </div>
    `).join('');
}

function searchListings() {
    const query = document.getElementById('search-input').value.toLowerCase();
    if (!query) return;
    
    const filtered = allListings.filter(item => 
        item.title.toLowerCase().includes(query) || 
        item.desc.toLowerCase().includes(query)
    );
    
    const container = document.getElementById('featured-listings');
    container.innerHTML = filtered.length ? 
        filtered.map(item => `
            <div onclick="viewAd(${item.id})" class="listing-card bg-white rounded-3xl overflow-hidden shadow cursor-pointer">
                <img src="${item.img}" class="w-full h-48 object-cover">
                <div class="p-5">
                    <p class="font-bold text-xl">₹${item.price.toLocaleString('en-IN')}</p>
                    <p class="font-medium">${item.title}</p>
                </div>
            </div>
        `).join('') : `<p class="col-span-4 text-center py-12 text-gray-500">No results found</p>`;
}

function showLoginModal() {
    document.getElementById('login-modal').classList.remove('hidden');
    document.getElementById('login-modal').classList.add('flex');
}

function closeLoginModal() {
    document.getElementById('login-modal').classList.add('hidden');
    document.getElementById('login-modal').classList.remove('flex');
}

function login() {
    currentUser = "User123";
    document.getElementById('login-btn').innerHTML = `👤 ${currentUser}`;
    closeLoginModal();
    alert("✅ Logged in successfully!");
}

function showPostAd() {
    if (!currentUser) {
        alert("Please login first!");
        showLoginModal();
        return;
    }
    showSection('sell');
}

function postAd() {
    const title = document.getElementById('ad-title').value;
    const price = document.getElementById('ad-price').value;
    const desc = document.getElementById('ad-desc').value;
    const category = document.getElementById('ad-category').value;
    
    if (title && price) {
        const newAd = {
            id: Date.now(),
            title: title,
            price: parseInt(price),
            category: category,
            desc: desc,
            img: "https://picsum.photos/id/" + Math.floor(Math.random()*100) + "/300/200"
        };
        myAds.unshift(newAd);
        allListings.unshift(newAd);
        
        alert("✅ Your ad has been posted successfully!");
        document.getElementById('ad-title').value = '';
        document.getElementById('ad-price').value = '';
        document.getElementById('ad-desc').value = '';
        
        showSection('dashboard');
    } else {
        alert("Please fill title and price");
    }
}

function renderMyAds() {
    const container = document.getElementById('my-ads-list');
    container.innerHTML = myAds.length ? myAds.map(ad => `
        <div class="bg-white rounded-3xl p-6 shadow">
            <img src="${ad.img}" class="w-full h-40 object-cover rounded-2xl mb-4">
            <h3 class="font-bold text-lg">${ad.title}</h3>
            <p class="text-green-600 font-semibold text-xl">₹${ad.price.toLocaleString('en-IN')}</p>
            <p class="text-sm text-gray-500 mt-1">${ad.category}</p>
        </div>
    `).join('') : `<p class="text-center py-20 text-gray-500">You haven't posted any ads yet.</p>`;
}

function viewAd(id) {
    const ad = allListings.find(item => item.id === id);
    if (ad) {
        alert(`📱 ${ad.title}\n💰 ₹${ad.price}\n\n${ad.desc}\n\nContact seller via chat (Demo)`);
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    showSection('home');
    renderCategories();
    renderFeatured();
});