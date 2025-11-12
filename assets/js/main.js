/***************************************************
==================== JS INDEX ======================
****************************************************
// Data Js
// Preloader Js
// Mobile Menu Js
// Sticky Js
// Search Bar Js
// CountDown Js
// Rating Js
// Fun Fact Js
// Nice Select Js
// Video Js
// Banner Slider Js
// Testimonial Slider Js
// Portfolio Slider Js
// Backtotop Js
// Wow Js

****************************************************/

(function ($) {
	"use strict";

	// Data Js
	$("[data-bg-image]").each(function () {
		var $this = $(this),
			$image = $this.data("bg-image");
		$this.css("background-image", "url(" + $image + ")");
	});

	// Preloader Js
	$(window).on("load", function () {
		$(".preloader").fadeOut(300);
	});

	// Mobile Menu Js
	$(".main-mobile-menu").meanmenu({
		meanMenuContainer: ".mobile_menu",
		meanScreenWidth: "10000",
		meanExpand: ['<i class="fa-light fa-plus"></i>'],
	});

	$(".mobile_menu_bar").on("click", function () {
		$(".hamburger-area").addClass("opened");
		$(".body-overlay").addClass("opened");
	});
	$(".hamburger_close_btn").on("click", function () {
		$(".hamburger-area").removeClass("opened");
		$(".body-overlay").removeClass("opened");
		$(".mobile_menu_bar").removeClass("on");
	});
	$(".body-overlay").on("click", function () {
		$(".hamburger-area").removeClass("opened");
		$(".body-overlay").removeClass("opened");
		$(".mobile_menu_bar").removeClass("on");
	});

	// Sticky Js
	$(window).scroll(function () {
		var Width = $(document).width();
		if ($("body").scrollTop() > 250 || $("html").scrollTop() > 250) {
			$(".header-sticky").addClass("sticky");
		} else {
			$(".header-sticky").removeClass("sticky");
		}
	});

	// Search Bar Js
	$(".header-search .search").on("click", function () {
		$(".search_popup").addClass("search-opened");
		$(".search-popup-overlay").addClass("search-popup-overlay-open");
	});
	$(".search_close_btn").on("click", function () {
		$(".search_popup").removeClass("search-opened");
		$(".search-popup-overlay").removeClass("search-popup-overlay-open");
	});

	// CountDown Js
	document.querySelectorAll(".fa-coming-soon-time").forEach(container => {
		const eventTimeAttr = container.getAttribute("data-event-time");
		if (!eventTimeAttr) return;

		const eventTime = new Date(eventTimeAttr).getTime();

		const dayEl = container.querySelector(".fa-day");
		const hourEl = container.querySelector(".fa-hour");
		const minEl = container.querySelector(".fa-min");
		const secEl = container.querySelector(".fa-sec");

		const updateCountdown = () => {
			const now = new Date().getTime();
			const diff = eventTime - now;

			if (diff <= 0) {
				clearInterval(timer);
				container.innerHTML =
					"<p class='countdown-ended'>Countdown has ended!</p>";
				return;
			}

			const days = Math.floor(diff / (1000 * 60 * 60 * 24));
			const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
			const minutes = Math.floor((diff / (1000 * 60)) % 60);
			const seconds = Math.floor((diff / 1000) % 60);

			dayEl.textContent = String(days).padStart(2, "0");
			hourEl.textContent = String(hours).padStart(2, "0");
			minEl.textContent = String(minutes).padStart(2, "0");
			secEl.textContent = String(seconds).padStart(2, "0");
		};

		updateCountdown();
		const timer = setInterval(updateCountdown, 1000);
	});

	// Rating Js
	if ($(".fill-ratings span").length > 0) {
		var star_rating_width = $(".fill-ratings span").width();
		$(".star-ratings").width(star_rating_width);
	}

	// Fun Fact Js
	if ($(".odometer").length > 0) {
		$(".odometer").appear(function () {
			var odo = $(".odometer");
			odo.each(function () {
				var countNumber = $(this).attr("data-count");
				$(this).html(countNumber);
			});
		});
	}

	// Nice Select Js
	if ($("select").length > 0) {
		$("select").niceSelect();
	}

	// Video Js
	var popupvideos = $(".popup-videos-button");
	if (popupvideos.length) {
		$(".popup-videos-button").magnificPopup({
			disableOn: 10,
			type: "iframe",
			mainClass: "mfp-fade",
			removalDelay: 160,
			preloader: false,
			fixedContentPos: false,
		});
	}

	// Banner Slider Js
	if ($(".fa-hero-slider").length > 0) {
		var hero = new Swiper(".fa-hero-slider", {
			slidesPerView: 1,
			spaceBetween: 30,
			speed: 3000,
			loop: true,
			autoplay: true,
			navigation: {
				nextEl: ".slider-next",
				prevEl: ".slider-prev",
			},
		});
	}

	// Testimonial Slider Js
	if ($(".fa-testimonial-slider").length > 0) {
		var testimonial = new Swiper(".fa-testimonial-slider", {
			slidesPerView: 2,
			spaceBetween: 50,
			loop: true,
			autoplay: {
				delay: 9000,
			},
			speed: 2000,
			breakpoints: {
				320: {
					slidesPerView: 1,
				},
				576: {
					slidesPerView: 1,
				},
				640: {
					slidesPerView: 1,
				},
				768: {
					slidesPerView: 2,
				},
				992: {
					slidesPerView: 2,
				},
				1024: {
					slidesPerView: 2,
				},
			},
		});
	}

	// Testimonial Slider Js
	if ($(".fa-testimonial-slider2").length > 0) {
		var testimonial = new Swiper(".fa-testimonial-slider2", {
			slidesPerView: 2,
			spaceBetween: 50,
			loop: true,
			autoplay: {
				delay: 9000,
			},
			speed: 2000,
			breakpoints: {
				320: {
					slidesPerView: 1,
				},
				576: {
					slidesPerView: 1,
				},
				640: {
					slidesPerView: 1,
				},
				768: {
					slidesPerView: 1,
				},
				992: {
					slidesPerView: 2,
				},
				1024: {
					slidesPerView: 2,
				},
			},
		});
	}

	// Portfolio Slider Js
	if ($(".fa-portfolio-slider").length > 0) {
		var portfolio = new Swiper(".fa-portfolio-slider", {
			slidesPerView: 5,
			spaceBetween: 30,
			loop: true,
			autoplay: {
				delay: 9000,
			},
			speed: 2000,
			breakpoints: {
				320: {
					slidesPerView: 1.5,
				},
				576: {
					slidesPerView: 2,
				},
				640: {
					slidesPerView: 2,
				},
				768: {
					slidesPerView: 3,
				},
				992: {
					slidesPerView: 3,
				},
				1200: {
					slidesPerView: 4,
				},
				1400: {
					slidesPerView: 5,
				},
			},
		});
	}

	// Backtotop Js
	function back_to_top() {
		var btn = $("#back_to_top");
		var btn_wrapper = $(".back-to-top-wrapper");

		$(window).on("scroll", function () {
			if ($(window).scrollTop() > 300) {
				btn_wrapper.addClass("back-to-top-btn-show");
			} else {
				btn_wrapper.removeClass("back-to-top-btn-show");
			}
		});

		btn.on("click", function (e) {
			e.preventDefault();
			$("html, body").animate({ scrollTop: 0 }, "300");
		});
	}
	back_to_top();

	/*****************************************************************
================================= GSAP ====================================
********************************************************************/
	gsap.registerPlugin(ScrollTrigger, TweenMax, ScrollToPlugin);

	gsap.config({
		nullTargetWarn: false,
	});

	// Text Effect Animation
	if ($(".text-anim").length) {
		let staggerAmount = 0.03,
			translateXValue = 20,
			delayValue = 0.1,
			easeType = "power2.out",
			animatedTextElements = document.querySelectorAll(".text-anim");

		animatedTextElements.forEach(element => {
			let animationSplitText = new SplitText(element, {
				type: "chars, words",
			});
			gsap.from(animationSplitText.chars, {
				duration: 1,
				delay: delayValue,
				x: translateXValue,
				autoAlpha: 0,
				stagger: staggerAmount,
				ease: easeType,
				scrollTrigger: { trigger: element, start: "top 85%" },
			});
		});
	}

	/*
	============================== Lenis Scroll Js =====================================
	*/
	const lenis = new Lenis();
	lenis.on("scroll", ScrollTrigger.update);
	gsap.ticker.add(time => {
		lenis.raf(time * 1000);
	});
	gsap.ticker.lagSmoothing(0);

	const portfolioCards = document.querySelectorAll(".portfolio-main-wrapper");
	portfolioCards?.forEach((portfolioCard, idx) => {
		portfolioCard?.addEventListener("mouseenter", function () {
			portfolioCards?.forEach(portfolioCardMain => {
				portfolioCardMain?.classList?.remove("active");
			});
			this?.classList?.add("active");
		});
	});

	// Wow Js
	$(window).on("load", function () {
		var wow = new WOW({
			boxClass: "wow",
			animateClass: "animated",
			offset: 0,
			mobile: true,
			live: true,
		});
		wow.init();
	});
})(jQuery);


document.querySelectorAll('.open-popup').forEach(btn => {
  btn.addEventListener('click', function(e) {
    e.preventDefault();

    document.getElementById('popupTitle').textContent = this.dataset.title;
    document.getElementById('popupTime').textContent  = this.dataset.time;
    document.getElementById('popupDetails').innerHTML = this.dataset.details;

    document.getElementById('eventPopup').style.display = 'flex';
  });
});

// Close Popup
document.querySelector('.popup-close').addEventListener('click', () => {
  document.getElementById('eventPopup').style.display = 'none';
});

// Close when clicking outside
window.addEventListener('click', (e) => {
  if (e.target.classList.contains('popup-overlay')) {
    document.getElementById('eventPopup').style.display = 'none';
  }
});

document.addEventListener("DOMContentLoaded", function () {

    // Open Popup
    document.querySelectorAll(".open-popup").forEach(function (btn) {
        btn.addEventListener("click", function (e) {
            e.preventDefault();

            // Get popup data
            const title = this.getAttribute("data-title");
            const time = this.getAttribute("data-time");
            const details = this.getAttribute("data-details");

            // Update popup content
            document.querySelector("#popup-title").innerHTML = title;
            document.querySelector("#popup-time").innerHTML = time;
            document.querySelector("#popup-details").innerHTML = details;

            // Show popup
            document.querySelector(".popup-overlay").classList.add("active");
        });
    });

    // Close popup
    document.querySelectorAll(".close-popup").forEach(function (close) {
        close.addEventListener("click", function () {
            document.querySelector(".popup-overlay").classList.remove("active");
        });
    });

});

    const buttons = document.querySelectorAll('[data-filter]');
    const items = document.querySelectorAll('.emirate-item');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {

            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            items.forEach(item => {
                if (filter === "all") {
                    item.style.display = "flex";
                } else if (item.classList.contains(filter)) {
                    item.style.display = "flex";
                } else {
                    item.style.display = "none";
                }
            });
        });
    });


	document.addEventListener("DOMContentLoaded", function () {
    const title = document.querySelector(".slider-title");
    title.classList.add("animate-in");
});

