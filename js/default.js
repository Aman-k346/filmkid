$(document).ready(function () {

  $(".hamburger").on("click", function () {
    $(this).toggleClass("active");
    $(".nav-links").toggleClass("show");
  });

  $(".nav-links a").on("click", function () {
    $(".hamburger").removeClass("active");
    $(".nav-links").removeClass("show");
  });

});



const fonts = [
  "ManicFont_1",
  "ManicFont_2",
  "ManicFont_3"
];

// $(document).on("mouseenter", ".nav-links a", function () {
//     const link = $(this);
//     let lastFont = null;

//     // Start infinite loop
//     const intervalId = setInterval(() => {
//         let randomFont;

//         // Ensure the font is different from the previous one
//         do {
//             randomFont = fonts[Math.floor(Math.random() * fonts.length)];
//         } while (randomFont === lastFont);

//         lastFont = randomFont;
//         link.css("font-family", randomFont);
//     }, 150); // speed of switching

//     // Store interval id so we can stop it later
//     link.data("fontInterval", intervalId);
// });

// $(document).on("mouseleave", ".nav-links a", function () {
//     const link = $(this);
//     const intervalId = link.data("fontInterval");

//     if (intervalId) {
//         clearInterval(intervalId);
//         link.removeData("fontInterval");
//     }

//     // Reset to default font
//     link.css("font-family", "ManicFont_3");
// });
