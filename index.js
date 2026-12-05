class NavIcon {
    constructor(navicon, menulinks, navLinks) {
        this.navicon = document.querySelector(navicon); // Ícone burger
        this.menulinks = document.querySelector(menulinks); // Links do menu
        this.navLinks = document.querySelectorAll(navLinks); // Cada link individual do menu
        this.activeClass = "active"; // Classe para abrir/fechar menu
        this.openClass = "open"; // Classe para animar ícone burger

        this.handleClick = this.handleClick.bind(this);
    }

    animateLinks() {
        this.navLinks.forEach((link, index) => {
            link.style.animation 
                ? (link.style.animation = "")
                : (link.style.animation = `navLinkFade 0.5s ease forwards ${index / 6 + 0.3}s`);
        });
    }

    handleClick() {
        this.menulinks.classList.toggle(this.activeClass); // Abre/fecha o menu
        this.navicon.classList.toggle(this.openClass); // Anima o ícone burger
        this.animateLinks(); // Anima os links do menu
    }

    addClickEvent() {
        const checkbox = this.navicon.querySelector('input[type="checkbox"]'); // Seleciona o checkbox do burger
        checkbox.addEventListener("click", this.handleClick);
    }

    init() {
        if (this.navicon) {
            this.addClickEvent();
        }
        return this;
    }
}

// Inicializando a classe
const navIcon = new NavIcon(
    "#navicon",   // Seleciona o ícone burger
    ".menulinks", // Seleciona o contêiner dos links do menu
    ".menulinks a" // Seleciona cada link individual dentro do contêiner
);

navIcon.init();
