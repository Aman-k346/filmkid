$(document).on("mouseenter", ".hero-card", function () {
    $(this).find(".card__heading--circle").css("visibility", "visible");
});

$(document).on("mouseleave", ".hero-card", function () {
    $(this).find(".card__heading--circle").css("visibility", "hidden");
});
