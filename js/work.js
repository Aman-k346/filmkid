const $slider = $('.comparison-slider .slider');
const $container = $('.comparison-slider');
const $after = $container.find('.after');
const $handle = $container.find('.handle');

$slider.on('input', function () {
  const val = $(this).val();

  $after.css('clip-path', `inset(0 0 0 ${val}%)`);

  $handle.css('left', `${val}%`);
});

$(document).ready(function () {
  const initial = $slider.val();
  $after.css('clip-path', `inset(0 0 0 ${initial}%)`);
  $handle.css('left', `${initial}%`);
});
