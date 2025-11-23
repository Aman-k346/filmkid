const $slider = $('.comparison-slider .slider');
const $container = $('.comparison-slider');
const $after = $container.find('.after');

$slider.on('input', function () {
  const val = $(this).val();

  $container.css('--pos', `${val}%`);
  $container.attr('data-slider', val);

  // FIX: clip from left instead of right
  $after.css('clip-path', `inset(0 0 0 ${val}%)`);
});
