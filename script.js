	// Contact form validation
	const contactForm = document.querySelector('.contact-form');
	if (contactForm) {
		contactForm.addEventListener('submit', function(e) {
			const name = contactForm.querySelector('#name');
			const email = contactForm.querySelector('#email');
			const message = contactForm.querySelector('#message');
			let valid = true;
			// Remove previous error styles
			[name, email, message].forEach(field => field.classList.remove('input-error'));
			// Validate name
			if (!name.value.trim()) {
				name.classList.add('input-error');
				valid = false;
			}
			// Validate email
			if (!email.value.trim() || !/^\S+@\S+\.\S+$/.test(email.value)) {
				email.classList.add('input-error');
				valid = false;
			}
			// Validate message
			if (!message.value.trim()) {
				message.classList.add('input-error');
				valid = false;
			}
			if (!valid) {
				e.preventDefault();
				alert('Please fill in all fields with valid information.');
			}
		});
	}
	// Project filter feature
	const filterBtns = document.querySelectorAll('.filter-btn');
	const projectArticles = document.querySelectorAll('#projects article');
	filterBtns.forEach(btn => {
		btn.addEventListener('click', function() {
			filterBtns.forEach(b => b.classList.remove('active'));
			btn.classList.add('active');
			const filter = btn.getAttribute('data-filter');
					projectArticles.forEach(article => {
						const techs = article.getAttribute('data-tech').split(' ');
						if (filter === 'all' || techs.includes(filter)) {
							article.classList.remove('project-hidden');
						} else {
							article.classList.add('project-hidden');
						}
					});
		});
	});
document.addEventListener('DOMContentLoaded', function() {
	// Hamburger menu toggle
	const navToggle = document.querySelector('.nav-toggle');
	const navMenu = document.querySelector('.nav-menu');
	if (navToggle && navMenu) {
		navToggle.addEventListener('click', function() {
			const expanded = navToggle.getAttribute('aria-expanded') === 'true';
			navToggle.setAttribute('aria-expanded', !expanded);
			navMenu.classList.toggle('nav-menu-active');
		});
	}

	// Smooth scrolling for nav links
	document.querySelectorAll('.nav-menu a[href^="#"]').forEach(link => {
		link.addEventListener('click', function(e) {
			const targetId = this.getAttribute('href').slice(1);
			const target = document.getElementById(targetId);
			if (target) {
				e.preventDefault();
				target.scrollIntoView({ behavior: 'smooth' });
				// Optionally close menu on mobile
				if (navMenu.classList.contains('nav-menu-active')) {
					navMenu.classList.remove('nav-menu-active');
					navToggle.setAttribute('aria-expanded', false);
				}
			}
		});
	});
});
