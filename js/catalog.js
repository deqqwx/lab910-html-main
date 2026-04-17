document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('catalog-grid');
    const loader = document.getElementById('loader');
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const sortSelect = document.getElementById('sortSelect');
    const errorMessage = document.getElementById('error-message');
    const emptyResult = document.getElementById('empty-result');

    let allProducts = [];

   
    async function fetchItems() {
        try {
         
            const response = await fetch('../data/items.json');
            if (!response.ok) throw new Error('Помилка завантаження');
            allProducts = await response.json();
            
            if (loader) loader.style.display = 'none';
            render(allProducts);
        } catch (error) {
            if (loader) loader.style.display = 'none';
            if (errorMessage) errorMessage.style.display = 'block';
            console.error(error);
        }
    }

    
    function render(items) {
        grid.innerHTML = '';
        
        if (items.length === 0) {
            emptyResult.style.display = 'block';
            return;
        }
        emptyResult.style.display = 'none';

        const favorites = JSON.parse(localStorage.getItem('favs')) || [];

        items.forEach(item => {
            const isFav = favorites.includes(item.id);
            const card = document.createElement('div');
            card.className = 'card'; 
            card.style.padding = '15px';
            
            card.innerHTML = `
                <img src="${item.image}" alt="${item.title}" style="width:100%; border-radius: 8px; height: 200px; object-fit: cover;">
                <h3 style="margin: 10px 0;">${item.title}</h3>
                <p style="font-size: 0.9em; color: #666; min-height: 40px;">${item.description}</p>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 15px;">
                    <strong>${item.price} грн</strong>
                    <button class="fav-btn" data-id="${item.id}" style="background: none; border: 1px solid #ccc; cursor: pointer; padding: 5px 10px; border-radius: 5px;">
                        ${isFav ? '❤️' : '🤍'}
                    </button>
                </div>
            `;
            grid.appendChild(card);
        });
    }

   
    function applyAllFilters() {
        let filtered = allProducts.filter(p => {
            const matchesSearch = p.title.toLowerCase().includes(searchInput.value.toLowerCase());
            const matchesCategory = categoryFilter.value === 'all' || p.category === categoryFilter.value;
            return matchesSearch && matchesCategory;
        });

        if (sortSelect.value === 'price-asc') {
            filtered.sort((a, b) => a.price - b.price);
        } else if (sortSelect.value === 'price-desc') {
            filtered.sort((a, b) => b.price - a.price);
        }

        render(filtered);
    }

    
    grid.addEventListener('click', (e) => {
        const btn = e.target.closest('.fav-btn');
        if (btn) {
            const id = parseInt(btn.dataset.id);
            let favorites = JSON.parse(localStorage.getItem('favs')) || [];
            
            if (favorites.includes(id)) {
                favorites = favorites.filter(favId => favId !== id);
                btn.innerText = '🤍';
            } else {
                favorites.push(id);
                btn.innerText = '❤️';
            }
            localStorage.setItem('favs', JSON.stringify(favorites));
        }
    });

   
    if (searchInput) searchInput.addEventListener('input', applyAllFilters);
    if (categoryFilter) categoryFilter.addEventListener('change', applyAllFilters);
    if (sortSelect) sortSelect.addEventListener('change', applyAllFilters);

    fetchItems();
});