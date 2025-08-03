// Menu mobile
document.getElementById('mobile-menu-btn').addEventListener('click', function() {
    const menu = document.getElementById('main-menu');
    menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
});

// Redimensionnement de la fenêtre
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        document.getElementById('main-menu').style.display = '';
    }
});

// Chargement des articles de blog
document.addEventListener('DOMContentLoaded', function() {
    loadBlogPosts();
    loadProducts();
    setupContactForm();
});

function loadBlogPosts() {
    const blogContainer = document.getElementById('blog-container');
    
    // En réalité, vous pourriez faire une requête AJAX vers votre API
    // Ici nous simulons des données
    const blogPosts = [
        {
            title: "Les meilleurs écouteurs sans fil en 2023",
            excerpt: "Découvrez notre sélection des écouteurs sans fil offrant le meilleur rapport qualité-prix cette année.",
            date: "15 octobre 2023",
            category: "Technologie",
            image: "ecouteurs.jpg",
            link: "#",
            affiliateLink: "https://www.amazon.fr/link-affilie-ecouteurs"
        },
        {
            title: "Top 5 des robots cuiseurs",
            excerpt: "Nous avons testé pour vous les robots cuiseurs les plus populaires du moment.",
            date: "10 octobre 2023",
            category: "Maison",
            image: "robot-cuiseur.jpg",
            link: "#",
            affiliateLink: "https://www.amazon.fr/link-affilie-robots"
        }
    ];

    blogPosts.forEach(post => {
        const article = document.createElement('article');
        article.className = 'blog-post';
        article.innerHTML = `
            <img src="${post.image}" alt="${post.title}" loading="lazy">
            <div class="post-meta">${post.date} • ${post.category}</div>
            <h3>${post.title}</h3>
            <p>${post.excerpt}</p>
            <div class="post-links">
                <a href="${post.link}" class="read-more">Lire l'article</a>
                <a href="${post.affiliateLink}" class="affiliate-link" target="_blank">Voir sur Amazon</a>
            </div>
        `;
        blogContainer.appendChild(article);
    });
}

function loadProducts() {
    const productsContainer = document.getElementById('products-container');
    
    // Simuler des données de produits
    const products = [
        {
            id: 1,
            name: "Écouteurs sans fil XYZ",
            description: "Écouteurs avec annulation de bruit et 30h d'autonomie.",
            price: "89,99€",
            oldPrice: "129,99€",
            image: "ecouteurs-produit.jpg",
            category: "tech",
            rating: 4.5,
            affiliateLink: "https://www.amazon.fr/link-affilie-ecouteurs-xyz"
        },
        {
            id: 2,
            name: "Robot cuiseur ABC",
            description: "Robot multifonction avec 12 programmes automatiques.",
            price: "249,99€",
            oldPrice: "",
            image: "robot-produit.jpg",
            category: "home",
            rating: 4.8,
            affiliateLink: "https://www.amazon.fr/link-affilie-robot-abc"
        },
        {
            id: 3,
            name: "Crème hydratante 24h",
            description: "Crème visage pour peau sensible, effet hydratant 24h.",
            price: "15,99€",
            oldPrice: "19,99€",
            image: "creme-produit.jpg",
            category: "beauty",
            rating: 4.2,
            affiliateLink: "https://www.amazon.fr/link-affilie-creme"
        }
    ];

    products.forEach(product => {
        const productElement = document.createElement('div');
        productElement.className = `product ${product.category}`;
        productElement.innerHTML = `
            <img src="${product.image}" alt="${product.name}" loading="lazy">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="price">
                ${product.oldPrice ? `<span class="old-price">${product.oldPrice}</span>` : ''}
                <span class="current-price">${product.price}</span>
            </div>
            <div class="rating">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5-Math.floor(product.rating))} ${product.rating}</div>
            <a href="${product.affiliateLink}" class="btn affiliate-btn" target="_blank">Voir sur Amazon</a>
        `;
        productsContainer.appendChild(productElement);
    });

    // Filtrage des produits par catégorie
    const categoryBtns = document.querySelectorAll('.category-btn');
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            categoryBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const category = this.dataset.category;
            const products = document.querySelectorAll('.product');
            
            products.forEach(product => {
                if (category === 'all' || product.classList.contains(category)) {
                    product.style.display = 'block';
                } else {
                    product.style.display = 'none';
                }
            });
        });
    });
}

function setupContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Récupérer les valeurs du formulaire
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Ici, vous pourriez envoyer les données à un serveur
        // Pour l'exemple, nous affichons juste un message
        alert(`Merci ${name}, votre message a été envoyé! Nous vous répondrons à ${email} sous peu.`);
        
        // Réinitialiser le formulaire
        contactForm.reset();
    });
}

// Gestion des liens affiliés - ouverture dans un nouvel onglet
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('affiliate-link') || e.target.classList.contains('affiliate-btn')) {
        e.preventDefault();
        window.open(e.target.href, '_blank');
        
        // Ici vous pourriez ajouter un suivi des clics
        // Exemple avec Google Analytics:
        gtag('event', 'click', {
            'event_category': 'Affiliate Link',
            'event_label': e.target.href
        });
    }
});