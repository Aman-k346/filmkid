$(document).on("mouseenter", ".hero-card", function () {
    $(this).find(".card__heading--circle").css("visibility", "visible");
});

$(document).on("mouseleave", ".hero-card", function () {
    $(this).find(".card__heading--circle").css("visibility", "hidden");
});

const pageMap = {
    C1: "work.html",
    C2: "blog.html",
    C3: "about.html",
    C4: "contact.html"
};

$.each(pageMap, function (id, page) {
    $("." + id).on("click", function () {
        window.location.href = page;
    });
});

const fonts = [
  "ManicFont_1",
  "ManicFont_2",
  "ManicFont_3"
];

$(document).on("mouseenter", ".hero-card", function () {
    const h3 = $(this).find("h3");
    let lastFont = null;  // remember previous font

    const intervalId = setInterval(() => {
        let randomFont;

        // pick a different font than last time
        do {
            randomFont = fonts[Math.floor(Math.random() * fonts.length)];
        } while (randomFont === lastFont);

        lastFont = randomFont;
        h3.css("font-family", randomFont);
    }, 200);

    $(this).data("fontInterval", intervalId);
});

$(document).on("mouseleave", ".hero-card", function () {
    const intervalId = $(this).data("fontInterval");

    if (intervalId) {
        clearInterval(intervalId);
        $(this).removeData("fontInterval");
    }

    $(this).find("h3").css("font-family", "");
});
