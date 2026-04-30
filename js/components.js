document.addEventListener('DOMContentLoaded', function () {
	var base = (function () {
		var path = location.pathname.replace(/\\/g, '/');
		var depth = path.split('/').length - 1;
		// components/ 폴더 기준 상대경로 계산 (루트에서 열면 그냥 ./)
		return './';
	}());

	function loadComponent(selector, url, callback) {
		var el = document.querySelector(selector);
		if (!el) return;
		fetch(base + url)
			.then(function (r) { return r.text(); })
			.then(function (html) {
				el.outerHTML = html;
				if (callback) callback();
			})
			.catch(function (e) { console.warn('component load failed:', url, e); });
	}

	loadComponent('#header-placeholder', 'components/header.html', function () {
		initHamburger();
		markActiveNav();
	});

	loadComponent('#footer-placeholder', 'components/footer.html');

	function initHamburger() {
		var hamburger = document.getElementById('hamburger');
		var mobileNav = document.getElementById('mobile_nav');
		if (!hamburger || !mobileNav) return;
		hamburger.addEventListener('click', function () {
			mobileNav.classList.toggle('open');
			hamburger.classList.toggle('active');
		});
	}

	function markActiveNav() {
		var page = location.pathname.split('/').pop() || 'index.html';
		document.querySelectorAll('nav .one > li > h2 > a').forEach(function (a) {
			var href = a.getAttribute('href');
			if (href && href !== '#' && page === href) {
				a.style.textDecoration = 'underline';
				a.style.fontWeight = '700';
			}
		});
	}
});
