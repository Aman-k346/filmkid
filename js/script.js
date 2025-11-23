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
