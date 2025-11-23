$('.comparison-slider').each(function () {
    const $container = $(this);
    const $slider = $container.find('.slider');
    const $after = $container.find('.after');
    const $handle = $container.find('.handle');

    $slider.on('input', function () {
        const val = $(this).val();

        $after.css('clip-path', `inset(0 0 0 ${val}%)`);

        $handle.css('left', `${val}%`);
    });

    const initial = $slider.val();
    $after.css('clip-path', `inset(0 0 0 ${initial}%)`);
    $handle.css('left', `${initial}%`);
});
