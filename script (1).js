// Bouton retour en haut
const toTop = document.getElementById("toTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        toTop.style.display = "block";
    } else {
        toTop.style.display = "none";
    }
});

toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Animation sur les liens du menu
const links = document.querySelectorAll(".navbar a");

links.forEach(link => {
    link.addEventListener("click", function(e) {
        // Empêcher le comportement par défaut uniquement pour les ancres
        if (this.getAttribute("href").startsWith("#")) {
            e.preventDefault();
            
            const targetId = this.getAttribute("href");
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80,
                    behavior: "smooth"
                });
            }
        }
        
        // Gérer la classe active
        links.forEach(l => l.classList.remove("active"));
        this.classList.add("active");
    });
});

// Mettre à jour la classe active lors du défilement
window.addEventListener("scroll", () => {
    let current = "";
    const sections = document.querySelectorAll("section");
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= (sectionTop - 100)) {
            current = section.getAttribute("id");
        }
    });
    
    links.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});

// Effet fade-in des sections
const sections = document.querySelectorAll(".section");

function showOnScroll() {
    sections.forEach(sec => {
        const pos = sec.getBoundingClientRect().top;
        if (pos < window.innerHeight - 50) {
            sec.style.opacity = "1";
            sec.style.transform = "translateY(0)";
        }
    });
}

window.addEventListener("scroll", showOnScroll);

// Initialisation des sections
sections.forEach(sec => {
    sec.style.opacity = "0";
    sec.style.transform = "translateY(40px)";
    sec.style.transition = "0.8s";
});

// Initialiser l'affichage des sections visibles au chargement
window.addEventListener("load", showOnScroll);