(function($) {
    "use strict";


    /*  Fixed Header*/
    $(window).scroll(function() {
        if ($(this).scrollTop() > 90) {
            $(".header-navbar-bottom").addClass("fixed");
        } else {
            $(".header-navbar-bottom").removeClass("fixed");
        }
    });
    /*  Preloader */
    $(window).on('load', function() {
        var preLoder = $(".preloader");
        preLoder.fadeOut(1000);

    });
        /* Banner Slider */
$('.feature-slider').slick({
  dots: false,
  infinite: false,
  speed: 300,
  slidesToShow: 4, 
  slidesToScroll: 4,
  responsive: [
    {
      breakpoint: 991,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 3
   } 
  },
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2
     }
  }
  ]
});
    /*  newsticker  */
/*    var nt_title = $('.newsticker-list').newsTicker({
        row_height: 40,
        max_rows: 1,
        duration: 3000,
        pauseOnHover: 0
    });
*/
    /*  Bootstrap Mega Menu  */

    $(document).on('click', '.dropdown-menu', function (e) {
    e.stopPropagation();
    });
    if ($(window).width() < 992) {
      $('.dropdown-menu a').click(function(e){
          if($(this).next('.submenu').length){ 
            $(this).next('.submenu').toggle();
          }
          $('.dropdown').on('hide.bs.dropdown', function () {
         $(this).find('.submenu').hide();
      })
      });
    }
    $('.dropdown').on('show.bs.dropdown', function() {
      $(this).find('.dropdown-menu').first().stop(true, true).slideDown();
    });

    $('.dropdown').on('hide.bs.dropdown', function() {
      $(this).find('.dropdown-menu').first().stop(true, true).slideUp();
    });
    /*  AOS  */
    AOS.init({
        offset: 120,
        delay: 0,
        duration: 1000,
        easing: 'ease',
        once: false,
        mirror: false,
        anchorPlacement: 'top-bottom',

    });
    // fitvideo
/*$(".container").fitVids();*/
    /*  Scrolltop  */
    function scrolltop() {


        var wind = $(window);

        wind.on("scroll", function() {

            var scrollTop = wind.scrollTop();

            if (scrollTop >= 500) {

                $(".footer-back").addClass("show");

            } else {

                $(".footer-back").removeClass("show");
            }

        });

        $(".footer-back").on("click", function() {

            var bodyTop = $("html, body");

            bodyTop.animate({
                scrollTop: 0
            }, 500, "easeOutCubic");
        });

    }


    scrolltop();




}(jQuery));