(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner(0);
    
    
    // Initiate the wowjs
    new WOW().init();


    // Sticky Navbar with Hero Section Detection
    $(window).scroll(function () {
        const scrollTop = $(this).scrollTop();
        const heroSection = $('.hero');
        const heroHeight = heroSection.length ? heroSection.outerHeight() : 0;
        const navbar = $('.navbar');
        
        if (scrollTop > 45) {
            navbar.addClass('sticky-top shadow-sm');
        } else {
            navbar.removeClass('sticky-top shadow-sm');
        }
        
        // For transparent navbar on home page hero section
        if (navbar.hasClass('navbar-transparent')) {
            if (scrollTop < heroHeight - 100) {
                // Still in hero section - keep transparent
                navbar.removeClass('sticky-top');
            } else {
                // Scrolled past hero - make sticky with white background
                navbar.addClass('sticky-top');
            }
        }
    });

    // Hero Header carousel
    $(".header-carousel").owlCarousel({
        animateOut: 'slideOutDown',
        items: 1,
        autoplay: true,
        smartSpeed: 1000,
        dots: true,
        loop: true,
        nav : true,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
    });


    // Modal Video
    $(document).ready(function () {
        var $videoSrc;
        $('.btn-play').click(function () {
            $videoSrc = $(this).data("src");
        });
        console.log($videoSrc);

        $('#videoModal').on('shown.bs.modal', function (e) {
            $("#video").attr('src', $videoSrc + "?autoplay=1&amp;modestbranding=1&amp;showinfo=0");
        })

        $('#videoModal').on('hide.bs.modal', function (e) {
            $("#video").attr('src', $videoSrc);
        })
    });


    // Dance Class carousel
    $(".class-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1500,
        dots: false,
        loop: true,
        margin: 25,
        nav : true,
        navText : [
            '<i class="fas fa-chevron-left"></i>',
            '<i class="fas fa-chevron-right"></i>'
        ],
        responsiveClass: true,
        responsive: {
            0:{
                items:1
            },
            576:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:3
            },
            1200:{
                items:4
            }
        }
    });

    // blog carousel
    $(".blog-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1500,
        dots: false,
        loop: true,
        margin: 25,
        nav : true,
        navText : [
            '<i class="fas fa-chevron-left"></i>',
            '<i class="fas fa-chevron-right"></i>'
        ],
        responsiveClass: true,
        responsive: {
            0:{
                items:1
            },
            576:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:3
            },
            1200:{
                items:3
            }
        }
    });

    // Dance Training carousel
    $(".training-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        dots: false,
        loop: true,
        margin: 25,
        nav : true,
        navText : [
            '<i class="fas fa-chevron-left"></i>',
            '<i class="fas fa-chevron-right"></i>'
        ],
        responsiveClass: true,
        responsive: {
            0:{
                items:1
            },
            576:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:3
            },
            1200:{
                items:3
            }
        }
    });


    // team carousel
    $(".team-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        dots: false,
        loop: true,
        margin: 25,
        nav : true,
        navText : [
            '<i class="fas fa-chevron-left"></i>',
            '<i class="fas fa-chevron-right"></i>'
        ],
        responsiveClass: true,
        responsive: {
            0:{
                items:1
            },
            576:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:3
            },
            1200:{
                items:4
            }
        }
    });


    // testimonial carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        dots: false,
        loop: true,
        margin: 25,
        nav : true,
        navText : [
            '<i class="fas fa-chevron-left"></i>',
            '<i class="fas fa-chevron-right"></i>'
        ],
        responsiveClass: true,
        responsive: {
            0:{
                items:1
            },
            576:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:3
            },
            1200:{
                items:3
            }
        }
    });


    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 5,
        time: 2000
    });


    
   // Back to top button
   $(window).scroll(function () {
    if ($(this).scrollTop() > 300) {
        $('.back-to-top').fadeIn('slow');
    } else {
        $('.back-to-top').fadeOut('slow');
    }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


   

})(jQuery);


// Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", function() {
    let popupShown = false;

    // Scroll trigger for popup
    window.addEventListener("scroll", function () {
        const heroSection = document.querySelector(".hero");
        if (heroSection) {
            const heroHeight = heroSection.offsetHeight;
            if (window.scrollY > heroHeight && !popupShown) {
                const popup = document.getElementById("hackathonPopup");
                if (popup) {
                    popup.style.display = "flex";
                    popupShown = true;
                }
            }
        }
    });

    // Close Button
    const closeBtn = document.getElementById("closePopup");
    if (closeBtn) {
        closeBtn.addEventListener("click", function () {
            const popup = document.getElementById("hackathonPopup");
            if (popup) {
                popup.style.display = "none";
                document.body.style.overflow = "auto";
            }
        });
    }

    // Open popup button
    const openBtn = document.getElementById("openHackathonPopup");
    if (openBtn) {
        openBtn.addEventListener("click", function (e) {
            e.preventDefault();
            const popup = document.getElementById("hackathonPopup");
            if (popup) {
                popup.style.display = "flex";
                document.body.style.overflow = "hidden";
            }
        });
    }

    // Close popup on overlay click
    const popupOverlay = document.getElementById("hackathonPopup");
    if (popupOverlay) {
        popupOverlay.addEventListener("click", function(e) {
            if (e.target === this) {
                this.style.display = "none";
                document.body.style.overflow = "auto";
            }
        });
    }

    // Form submission with animation
    const hackathonForm = document.getElementById("hackathonForm");
    if (hackathonForm) {
        hackathonForm.addEventListener("submit", function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector(".form-submit-btn");
            if (!submitBtn) return;
            
            const originalText = submitBtn.innerHTML;
            
            // Animate button
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Registering...</span>';
            submitBtn.disabled = true;
            submitBtn.style.opacity = "0.7";
            
            // Simulate form submission (replace with actual API call)
            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fas fa-check"></i> <span>Registered Successfully!</span>';
                submitBtn.style.background = "linear-gradient(135deg, #10b981, #059669)";
                
                // Reset form after 2 seconds
                setTimeout(() => {
                    this.reset();
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.opacity = "1";
                    submitBtn.style.background = "linear-gradient(135deg, #0d6efd, #0056b3)";
                    
                    // Close popup
                    const popup = document.getElementById("hackathonPopup");
                    if (popup) {
                        popup.style.display = "none";
                        document.body.style.overflow = "auto";
                    }
                }, 2000);
            }, 1500);
        });
    }

    // Program Popup Functionality
    $(document).ready(function() {
        // Open program popup
        $('.openProgramPopup').on('click', function(e) {
            e.preventDefault();
            const programId = $(this).data('program');
            const popup = $('#programPopup-' + programId);
            
            if (popup.length) {
                popup.addClass('active');
                $('body').css('overflow', 'hidden');
            }
        });

        // Close program popup
        $('.program-popup-close').on('click', function() {
            $('.program-popup-overlay').removeClass('active');
            $('body').css('overflow', 'auto');
        });

        // Close popup when clicking outside
        $('.program-popup-overlay').on('click', function(e) {
            if ($(e.target).hasClass('program-popup-overlay')) {
                $(this).removeClass('active');
                $('body').css('overflow', 'auto');
            }
        });

        // Close popup with Escape key
        $(document).on('keydown', function(e) {
            if (e.key === 'Escape' || e.keyCode === 27) {
                $('.program-popup-overlay').removeClass('active');
                $('body').css('overflow', 'auto');
            }
        });
    });
});

