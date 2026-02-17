$(function(){
  AOS.init();

  $('.study_slide').owlCarousel({
		loop: true,
		margin: 30,
		stagePadding: 10,
		autoplay: true,
		autoplayTimeout: 1500,
		smartSpeed: 750,
		responsiveClass: true,
		responsive: {
			0: {
				items: 1,
			
			},
			600: {
				items: 2,
			
			},
			1000: {
				items: 3,
			},
			1200: {
				items: 4,
			}
		}
	})
});