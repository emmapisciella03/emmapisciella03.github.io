const menuButton = document.getElementById("menu-button");
const closeButton = document.getElementById("close-menu");
const sideMenu = document.getElementById("side-menu");

menuButton.addEventListener("click", function () {
    sideMenu.classList.add("active");
    sideMenu.inert = false;
    menuButton.setAttribute("aria-expanded", "true");
});

closeButton.addEventListener("click", function () {
    sideMenu.classList.remove("active");
    sideMenu.inert = true;
    menuButton.setAttribute("aria-expanded", "false");
});

// Search bar

const searchButton = document.getElementById("search-button");
const searchBar = document.getElementById("search-bar");
const closeSearch = document.getElementById("close-search");
const searchInput = document.getElementById("search-input");

searchButton.addEventListener("click", function () {
    searchBar.classList.toggle("active");

    const isOpen = searchBar.classList.contains("active");
    searchButton.setAttribute("aria-expanded", isOpen);

    if (isOpen) {
        searchInput.focus();
    }
});

closeSearch.addEventListener("click", function () {
    searchBar.classList.remove("active");
    searchButton.setAttribute("aria-expanded", "false");
    searchButton.focus();
});

// Seasonal themes

function setTheme(theme) {

        document.querySelectorAll(".theme-switcher button")
        .forEach(button => {
            button.classList.toggle(
                "active",
                button.getAttribute("onclick") ===
                    `setTheme('${theme}')`
            );
        });
    document.body.classList.remove(
        "black-friday", "christmas"
    );

    const banner = document.getElementById("season-banner");
    const subtitle = document.getElementById("hero-subtitle");
    const title = document.getElementById("hero-title");
    const description = document.getElementById("hero-description");

    if (theme === "black-friday") {

        document.body.classList.add("black-friday");

        banner.textContent = "BLACK FRIDAY EDITION";
        subtitle.textContent = "BLACK FRIDAY";
        title.textContent = "Shine in black.";
        description.textContent =
            "Discover your favourite jewellery.";

    } else if (theme === "christmas") {

        document.body.classList.add("christmas");

        banner.textContent = "CHRISTMAS EDITION";
        subtitle.textContent = "CHRISTMAS COLLECTION";
        title.textContent = "Make Christmas shine.";
        description.textContent =
            "Find the perfect gift for someone special.";

    } else {

        banner.textContent = "Discover our collections";
        subtitle.textContent = "NEW COLLECTION";
        title.textContent = "Wear your story.";
        description.textContent =
            "Jewellery that expresses who you are.";

    }
}

// Automatic seasonal theme

function getSeasonalTheme() {

    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();

    const thanksgiving = new Date(year, 10, 1);

    while (thanksgiving.getDay() !== 4) {
        thanksgiving.setDate(thanksgiving.getDate() + 1);
    }

    thanksgiving.setDate(thanksgiving.getDate() + 21);

    const blackFriday = new Date(thanksgiving);
    blackFriday.setDate(blackFriday.getDate() + 1);

    const endBlackFriday = new Date(blackFriday);
    endBlackFriday.setDate(blackFriday.getDate() + 4);

    if (today >= blackFriday && today < endBlackFriday) {
        return "black-friday";
    }

    if (month === 11) {
        return "christmas";
    }

    return "standard";
}

setTheme(getSeasonalTheme());

// Product search

document.querySelectorAll('input[type="search"]')
    .forEach(input => {

        input.addEventListener("keydown", function(event) {

            if (event.key === "Enter") {

                event.preventDefault();

                const query = input.value.trim();

                if (query !== "") {

                    window.open(
                        "https://shop.vestopazzo.it/en/search?q=" +
                        encodeURIComponent(query),
                        "_blank"
                    );

                }
            }
        });
    });