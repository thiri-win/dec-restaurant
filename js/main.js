document.addEventListener('DOMContentLoaded', function () {
	const toggle = $document.querySelector('.nav-toggle');
	const menu = document.getElementById('nav-menu');

	if (!toggle || !menu) return;

	function setExpanded(val) {
		toggle.setAttribute('aria-expanded', String(val));
		if (val) menu.classList.add('active'); else menu.classList.remove('active');
	}

	toggle.addEventListener('click', function (e) {
		const expanded = toggle.getAttribute('aria-expanded') === 'true';
		setExpanded(!expanded);
	});

	// Close on outside click
	document.addEventListener('click', function (e) {
		if (!menu.contains(e.target) && !toggle.contains(e.target)) setExpanded(false);
	});

	// Close on Escape
	document.addEventListener('keydown', function (e) {
		if (e.key === 'Escape') setExpanded(false);
	});

	// Ensure correct state on resize
	window.addEventListener('resize', function () {
		if (window.innerWidth >= 768) setExpanded(false);
	});
});
