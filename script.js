
// =====================================
// MENU HAMBURGER
// =====================================

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {

    const mobileScreen = window.matchMedia("(max-width: 768px)");

    // Fonction ouverture / fermeture
    function closeMenu() {

        navigation.classList.remove("is-open");
        menuToggle.classList.remove("is-open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Ouvrir le menu");

    }

    function openMenu() {

        navigation.classList.add("is-open");
        menuToggle.classList.add("is-open");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Fermer le menu");

    }

    // Clic sur le bouton hamburger
    menuToggle.addEventListener("click", function () {

        if (!mobileScreen.matches) return;

        const isOpen = navigation.classList.contains("is-open");

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }

    });

    // Fermer après sélection d'une rubrique
    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", function () {
            closeMenu();
        });

    });

    // Fermer en cliquant à l'extérieur
    document.addEventListener("click", function (event) {

        if (
            mobileScreen.matches &&
            !menuToggle.contains(event.target) &&
            !navigation.contains(event.target)
        ) {
            closeMenu();
        }

    });

    // Fermer avec la touche Échap
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeMenu();
        }

    });

    // Réinitialiser lorsque l'écran devient un ordinateur
    mobileScreen.addEventListener("change", function (event) {

        if (!event.matches) {
            closeMenu();
        }

    });

}

// =====================================
// ANIMATION DES PROJETS AU DEFILEMENT
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const projectCards = document.querySelectorAll(".project-card");

    // Vérifier que les cartes existent
    // et que le navigateur prend en charge IntersectionObserver
    if (!projectCards.length || !("IntersectionObserver" in window)) {
        return;
    }

    const projectObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    projectCards.forEach((card) => {

        card.classList.add("will-animate");

        projectObserver.observe(card);

    });

});

// =====================================
// FORMULAIRE DE CONTACT - EMAILJS
// =====================================

// Initialisation EmailJS
emailjs.init({
    publicKey: "Sp2JjGXFcl6Xvdkrh"
});

const contactForm = document.getElementById("contact-form");
const contactSubmit = document.getElementById("contact-submit");
const contactStatus = document.getElementById("contact-status");

if (contactForm && contactSubmit && contactStatus) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Protection anti-spam
        const honeypot = document.getElementById("website");

        if (honeypot && honeypot.value.trim() !== "") {
            return;
        }

        // Vérification des champs
        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        // Désactivation du bouton pendant l'envoi
        contactSubmit.disabled = true;

        contactSubmit.querySelector(".button-text").textContent =
            "Envoi en cours...";

        contactStatus.className = "contact-status";
        contactStatus.textContent = "";

        // Envoi réel avec EmailJS
        emailjs.sendForm(
            "service_ctltjci",
            "template_odlo7vq",
            contactForm
        )

        .then(function(response) {

            console.log("Message envoyé :", response);

            contactStatus.className = "contact-status success";

            contactStatus.textContent =
                "Votre message a bien été envoyé ! Merci pour votre prise de contact. Je vous répondrai dès que possible.";

            contactForm.reset();

        })

        .catch(function(error) {

            console.error("Erreur EmailJS :", error);

            contactStatus.className = "contact-status error";

            contactStatus.textContent =
                "Une erreur est survenue lors de l'envoi. Veuillez réessayer ultérieurement ou me contacter directement par e-mail.";

        })

        .finally(function() {

            contactSubmit.disabled = false;

            contactSubmit.querySelector(".button-text").textContent =
                "Envoyer mon message";

        });

    });

}
// =====================================
// ANNÉE AUTOMATIQUE DU FOOTER
// =====================================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}