document.addEventListener('DOMContentLoaded', function() {
	var click = 0;
	var images = [
		'img/menu_pic01.jpg',
		'img/menu_pic02.jpg',
		'img/menu_pic03.jpg',
		'img/menu_pic01.jpg',
		'img/menu_pic02.jpg',
		'img/menu_pic03.jpg'
	];

	function goToSlide(index) {
		index = ((index % 6) + 6) % 6;
		click = index;

		document.querySelectorAll('#slide_title li').forEach(function(el) { el.className = ''; });
		document.querySelectorAll('#order_wrap li').forEach(function(el) { el.className = ''; });
		document.querySelectorAll('#slide_text span').forEach(function(el) { el.className = ''; });

		document.querySelector('#slide_title li:nth-child(' + (index + 1) + ')').className = 'title_open';
		document.querySelector('#order_wrap li:nth-child(' + (index + 1) + ')').className = 'order_open';
		document.querySelector('#slide_text span:nth-child(' + (index + 1) + ')').className = 'text_open';
		document.querySelector('#slide_wrap div').style.backgroundImage = 'url(' + images[index] + ')';
	}

	document.getElementById('arrow_left').addEventListener('click', function() {
		goToSlide(click - 1);
	});

	document.getElementById('arrow_right').addEventListener('click', function() {
		goToSlide(click + 1);
	});

	document.querySelectorAll('#order_wrap li').forEach(function(el, i) {
		el.addEventListener('click', function() {
			goToSlide(i);
		});
	});

	// 모바일 햄버거 메뉴
	var hamburger = document.getElementById('hamburger');
	var mobileNav = document.getElementById('mobile_nav');
	if (hamburger && mobileNav) {
		hamburger.addEventListener('click', function() {
			mobileNav.classList.toggle('open');
			hamburger.classList.toggle('active');
		});
	}
});
