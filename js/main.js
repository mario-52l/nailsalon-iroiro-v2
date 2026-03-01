console.log("main.js loaded");
/* =====================
  To Top
===================== */

$(function () {
    const $toTop = $('.to-top');

    const $about = $('#about').length ? $('#about')
        : $('.about').length ? $('.about').first()
            : $();

    function toggleToTop() {
        const st = $(window).scrollTop();

        if ($about.length) {
            const aboutStart = $about.offset().top; // ←開始位置
            if (st > aboutStart) $toTop.addClass('is-show');
            else $toTop.removeClass('is-show');
            return;
        }

        // 保険
        if (st > 300) $toTop.addClass('is-show');
        else $toTop.removeClass('is-show');
    }

    $(window).on('scroll resize', toggleToTop);
    toggleToTop();

    $toTop.on('click', function (e) {
        e.preventDefault();
        $('html, body').animate({ scrollTop: 0 }, 600);
    });
});


/* =====================
   ロゴ　フェード
===================== */
$(function () {
    $('.fade-sub, .fade-main').addClass('is-show');
});


/* =====================
   Section-title　フェード
===================== */

$(function () {
    const $items = $('.fade-up');

    function onScroll() {
        const wh = $(window).height();
        const st = $(window).scrollTop();

        $items.each(function () {
            const $t = $(this);
            if ($t.hasClass('is-show')) return;
            if (st + wh > $t.offset().top + 80) {
                $t.addClass('is-show');
            }
        });
    }

    $(window).on('scroll load', onScroll);
});




/* =====================
Slick
===================== */


$(function () {
    $('.slide-items').slick({
        dots: true,
        arrows: false,
        autoplay: true,
        autoplaySpeed: 2500,
        slidesToShow: 3,
        responsive: [
            {
                breakpoint: 930,
                settings: {
                    slidesToShow: 1
                }
            }
        ]
    });
});


$('.toggle-btn').on('click', function () {
    $('body').toggleClass('is-open');
    $(this).attr('aria-expanded', $('body').hasClass('is-open'));
    $('#mask').attr('aria-hidden', !$('body').hasClass('is-open'));
});


