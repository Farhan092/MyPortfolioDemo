/* Theme and Tabs */
document.addEventListener('DOMContentLoaded', () => {
	AOS.init({ duration: 700, easing: 'ease-out-quart', once: true });

	const navItems = document.querySelectorAll('.nav-item');
	const panels = document.querySelectorAll('.panel');
	const switchers = document.querySelectorAll('[data-target]');

	function showPanel(id) {
		panels.forEach(p => p.classList.remove('visible'));
		document.getElementById(id)?.classList.add('visible');
		navItems.forEach(n => n.classList.toggle('active', n.getAttribute('data-target') === id));
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}

	// Sidebar nav
	navItems.forEach(item => {
		item.addEventListener('click', () => showPanel(item.dataset.target));
	});

	// Buttons with data-target anywhere
	switchers.forEach(el => {
		el.addEventListener('click', (e) => {
			const id = el.getAttribute('data-target');
			if (id) {
				e.preventDefault();
				showPanel(id);
			}
		});
	});

	// Force dark theme permanently
	document.body.classList.add('theme-dark');
	document.body.classList.remove('theme-light');
	try { localStorage.removeItem('theme'); } catch (e) {}

	// Contact Section Functionality
	// Contact Tabs Functionality
	const contactTabs = document.querySelectorAll('.tab-btn');
	const contactTabContents = document.querySelectorAll('.contact-tab-content');
	
	if (contactTabs.length > 0) {
		contactTabs.forEach(tab => {
			tab.addEventListener('click', function() {
				// Remove active class from all tabs
				contactTabs.forEach(t => t.classList.remove('active'));
				
				// Add active class to clicked tab
				this.classList.add('active');
				
				// Hide all tab contents
				contactTabContents.forEach(content => {
					content.classList.remove('active');
				});
				
				// Show corresponding tab content
				const tabId = this.getAttribute('data-tab');
				const activeContent = document.getElementById(tabId);
				if (activeContent) {
					activeContent.classList.add('active');
				}
			});
		});
		
		// Set default active tab
		if (contactTabs[0]) {
			contactTabs[0].click();
		}
	}
	
	// Contact form submission
	const form = document.getElementById('contactForm');
	const status = document.querySelector('.form-status');
	form?.addEventListener('submit', async (e) => {
		e.preventDefault();
		
		// Form validation
		const name = form.querySelector('#name')?.value.trim();
		const email = form.querySelector('#email')?.value.trim();
		const message = form.querySelector('#message')?.value.trim();
		
		if (!name || !email || !message) {
			status.textContent = 'Please fill in all required fields.';
			status.style.color = '#e53e3e';
			return;
		}
		
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			status.textContent = 'Please enter a valid email address.';
			status.style.color = '#e53e3e';
			return;
		}
		
		status.textContent = 'Sending...';
		status.style.color = '';
		await new Promise(r => setTimeout(r, 1500));
		status.textContent = 'Thanks! Your message has been sent.';
		form.reset();
	});

	// Scroll progress bar
	const progressBar = document.querySelector('.scroll-progress__bar');
	function updateProgress() {
		const scrollTop = window.scrollY;
		const docHeight = document.body.scrollHeight - window.innerHeight;
		const progress = Math.max(0, Math.min(1, scrollTop / docHeight));
		if (progressBar) progressBar.style.width = `${progress * 100}%`;
	}
	window.addEventListener('scroll', updateProgress, { passive: true });
	updateProgress();

	// Back to top button
	const backToTop = document.getElementById('backToTop');
	window.addEventListener('scroll', () => {
		if (window.scrollY > 400) {
			backToTop?.classList.add('show');
		} else {
			backToTop?.classList.remove('show');
		}
	});
	backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

	// Blog Filter and Search Functionality
	const blogFilters = document.querySelectorAll('.blog-filter-btn');
	const blogPosts = document.querySelectorAll('.blog-post');
	const blogSearchInput = document.getElementById('blog-search');
	const blogSearchBtn = document.querySelector('.blog-search-btn');
	
	// Blog Category Filtering
	if (blogFilters.length > 0) {
		blogFilters.forEach(filter => {
			filter.addEventListener('click', function() {
				// Remove active class from all filters
				blogFilters.forEach(f => f.classList.remove('active'));
				
				// Add active class to clicked filter
				this.classList.add('active');
				
				const category = this.getAttribute('data-category');
				
				// Show/hide blog posts based on category
				blogPosts.forEach(post => {
					if (category === 'all') {
						post.style.display = 'block';
						setTimeout(() => {
							post.style.opacity = '1';
							post.style.transform = 'translateY(0)';
						}, 50);
					} else if (post.getAttribute('data-category') === category) {
						post.style.display = 'block';
						setTimeout(() => {
							post.style.opacity = '1';
							post.style.transform = 'translateY(0)';
						}, 50);
					} else {
						post.style.opacity = '0';
						post.style.transform = 'translateY(20px)';
						setTimeout(() => {
							post.style.display = 'none';
						}, 300);
					}
				});
			});
		});
		
		// Set default active filter
		if (blogFilters[0]) {
			blogFilters[0].click();
		}
	}
	
	// Blog Search Functionality
	if (blogSearchBtn && blogSearchInput) {
		blogSearchBtn.addEventListener('click', function() {
			searchBlogPosts();
		});
		
		blogSearchInput.addEventListener('keypress', function(e) {
			if (e.key === 'Enter') {
				searchBlogPosts();
			}
		});
	}
	
	function searchBlogPosts() {
		const searchTerm = blogSearchInput.value.trim().toLowerCase();
		
		if (searchTerm === '') {
			// If search is empty, reset to show all posts
			blogFilters[0].click();
			return;
		}
		
		// Reset active filter
		blogFilters.forEach(f => f.classList.remove('active'));
		
		// Filter posts by search term
		let foundPosts = false;
		
		blogPosts.forEach(post => {
			const title = post.querySelector('.blog-title').textContent.toLowerCase();
			const excerpt = post.querySelector('.blog-excerpt').textContent.toLowerCase();
			const category = post.getAttribute('data-category').toLowerCase();
			
			if (title.includes(searchTerm) || excerpt.includes(searchTerm) || category.includes(searchTerm)) {
				post.style.display = 'block';
				setTimeout(() => {
					post.style.opacity = '1';
					post.style.transform = 'translateY(0)';
				}, 50);
				foundPosts = true;
			} else {
				post.style.opacity = '0';
				post.style.transform = 'translateY(20px)';
				setTimeout(() => {
					post.style.display = 'none';
				}, 300);
			}
		});
		
		// Show message if no posts found
		const noResultsMsg = document.querySelector('.no-results-message');
		if (noResultsMsg) {
			if (!foundPosts) {
				noResultsMsg.style.display = 'block';
			} else {
				noResultsMsg.style.display = 'none';
			}
		}
	}
	
	// Newsletter Subscription
	const newsletterForm = document.getElementById('newsletter-form');
	if (newsletterForm) {
		newsletterForm.addEventListener('submit', function(e) {
			e.preventDefault();
			const emailInput = newsletterForm.querySelector('input[type="email"]');
			const submitBtn = newsletterForm.querySelector('button[type="submit"]');
			const originalText = submitBtn.textContent;
			
			// Validate email
			const email = emailInput.value.trim();
			if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
				showNewsletterMessage('Please enter a valid email address.', 'error');
				return;
			}
			
			// Show subscribing state
			submitBtn.textContent = 'Subscribing...';
			submitBtn.disabled = true;
			
			// Simulate API call
			setTimeout(function() {
				// Show success message
				showNewsletterMessage('Thanks for subscribing to our newsletter!', 'success');
				
				// Reset form
				newsletterForm.reset();
				submitBtn.textContent = originalText;
				submitBtn.disabled = false;
			}, 1500);
		});
	}
	
	function showNewsletterMessage(message, type = 'success') {
		// Remove any existing message
		const existingMessage = document.querySelector('.newsletter-message');
		if (existingMessage) {
			existingMessage.remove();
		}
		
		// Create new message
		const messageEl = document.createElement('div');
		messageEl.className = 'newsletter-message';
		messageEl.textContent = message;
		
		if (type === 'error') {
			messageEl.style.color = '#e53e3e';
		} else {
			messageEl.style.color = '#38a169';
		}
		
		newsletterForm.appendChild(messageEl);
		
		// Remove message after 5 seconds
		setTimeout(function() {
			messageEl.remove();
		}, 5000);
	}

	// Typewriter effect
	function typewriter(el) {
		try {
			const words = JSON.parse(el.getAttribute('data-words'));
			let i = 0, j = 0, deleting = false;
			function tick() {
				const word = words[i];
				j = deleting ? j - 1 : j + 1;
				el.textContent = word.substring(0, j);
				if (!deleting && j === word.length) {
					deleting = true;
					setTimeout(tick, 1200);
					return;
				}
				if (deleting && j === 0) {
					deleting = false;
					i = (i + 1) % words.length;
				}
				setTimeout(tick, deleting ? 60 : 110);
			}
			tick();
		} catch(err) {}
	}
	const tw = document.getElementById('typewriter');
	if (tw) typewriter(tw);

	// Testimonials carousel (simple)
	(function initCarousel(){
		const track = document.querySelector('.testimonial-track');
		const prev = document.querySelector('.tns-btn.prev');
		const next = document.querySelector('.tns-btn.next');
		if (!track) return;
		let index = 0;
		const slides = Array.from(track.children);
		function render(){
			track.style.transform = `translateX(-${index * 100}%)`;
			track.style.transition = 'transform .35s ease';
		}
		next?.addEventListener('click', () => { index = (index + 1) % slides.length; render(); });
		prev?.addEventListener('click', () => { index = (index - 1 + slides.length) % slides.length; render(); });
		setInterval(() => { index = (index + 1) % slides.length; render(); }, 4000);
	})();

	// Animated counters
	function animateCounters() {
		const counters = document.querySelectorAll('.stat-number');
		counters.forEach(counter => {
			const target = parseInt(counter.getAttribute('data-target'));
			const duration = 2000;
			const step = target / (duration / 16);
			let current = 0;
			
			const updateCounter = () => {
				current += step;
				if (current < target) {
					counter.textContent = Math.floor(current);
					requestAnimationFrame(updateCounter);
				} else {
					counter.textContent = target;
				}
			};
			
			updateCounter();
		});
	}

	// Animated progress bars
	function animateProgressBars() {
		const bars = document.querySelectorAll('.progress-bar');
		bars.forEach(bar => {
			const width = bar.getAttribute('data-width');
			bar.style.setProperty('--progress', width + '%');
			bar.style.position = 'relative';
			bar.innerHTML = '<span class="pb-fill"></span>';
			const fill = bar.querySelector('.pb-fill');
			fill.style.position = 'absolute';
			fill.style.left = '0';
			fill.style.top = '0';
			fill.style.height = '100%';
			fill.style.width = '0%';
			fill.style.background = 'linear-gradient(90deg, var(--accent), var(--accent-2))';
			fill.style.transition = 'width 1.2s ease';
			requestAnimationFrame(() => { fill.style.width = width + '%'; });
		});
	}

	// Intersection Observer for animations
	const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
	const observer = new IntersectionObserver((entries) => {
		entries.forEach(entry => {
			if (entry.isIntersecting) {
				if (entry.target.classList.contains('stats-section')) animateCounters();
				if (entry.target.classList.contains('cards')) setTimeout(animateProgressBars, 300);
			}
		});
	}, observerOptions);

	const statsSection = document.querySelector('.stats-section');
	const cardsSection = document.querySelector('.cards');
	if (statsSection) observer.observe(statsSection);
	if (cardsSection) observer.observe(cardsSection);

	// Enhanced hover effects for cards
	const cards = document.querySelectorAll('.card');
	cards.forEach(card => {
		card.addEventListener('mouseenter', () => {
			card.style.transform = 'translateY(-8px) scale(1.02)';
		});
		
		card.addEventListener('mouseleave', () => {
			card.style.transform = 'translateY(0) scale(1)';
		});
	});

	// Floating elements animation
	function addFloatingEffect() {
		const floatingElements = document.querySelectorAll('.stat-item, .logo-item');
		floatingElements.forEach((el, index) => {
			el.style.animationDelay = `${index * 0.5}s`;
		});
	}

	addFloatingEffect();

	// Enhanced Resume Features
	function initResumeFeatures() {
		// Project filtering
		const filterBtns = document.querySelectorAll('.filter-btn');
		const projectCards = document.querySelectorAll('.project-card');

		filterBtns.forEach(btn => {
			btn.addEventListener('click', () => {
				const filter = btn.getAttribute('data-filter');
				
				// Update active button
				filterBtns.forEach(b => b.classList.remove('active'));
				btn.classList.add('active');
				
				// Filter projects
				projectCards.forEach(card => {
					const category = card.getAttribute('data-category');
					if (filter === 'all' || category === filter) {
						card.style.display = 'block';
						card.style.animation = 'fadeIn 0.5s ease forwards';
					} else {
						card.style.display = 'none';
					}
				});
			});
		});

		// Skill progress bars animation
		function animateSkillProgress() {
			const progressBars = document.querySelectorAll('.progress-fill');
			progressBars.forEach(bar => {
				const width = bar.getAttribute('data-width');
				if (width) {
					setTimeout(() => {
						bar.style.width = width + '%';
					}, 500);
				}
			});
		}

		// Achievement counter animation
		function animateAchievementCounter() {
			const counter = document.querySelector('.counter-number');
			if (counter) {
				const target = parseInt(counter.getAttribute('data-target'));
				let current = 0;
				const increment = target / 20;
				
				const timer = setInterval(() => {
					current += increment;
					if (current >= target) {
						current = target;
						clearInterval(timer);
					}
					counter.textContent = Math.floor(current);
				}, 100);
			}
		}

		// Education progress animation
		function animateEducationProgress() {
			const progressBars = document.querySelectorAll('.education-progress .progress-fill');
			progressBars.forEach(bar => {
				const width = bar.getAttribute('data-width');
				if (width) {
					setTimeout(() => {
						bar.style.width = width + '%';
					}, 1000);
				}
			});
		}

		// Initialize animations when elements come into view
		const observerOptions = {
			threshold: 0.3,
			rootMargin: '0px 0px -50px 0px'
		};

		const resumeObserver = new IntersectionObserver((entries) => {
			entries.forEach(entry => {
				if (entry.isIntersecting) {
					if (entry.target.classList.contains('skills-section')) {
						animateSkillProgress();
					}
					if (entry.target.classList.contains('achievements-section')) {
						animateAchievementCounter();
					}
					if (entry.target.classList.contains('education-col')) {
						animateEducationProgress();
					}
				}
			});
		}, observerOptions);

		// Observe resume sections
		const resumeSections = document.querySelectorAll('.skills-section, .achievements-section, .education-col');
		resumeSections.forEach(section => {
			resumeObserver.observe(section);
		});

		// Enhanced contact item interactions
		const contactItems = document.querySelectorAll('.contact-item');
		contactItems.forEach((item, index) => {
			item.addEventListener('mouseenter', () => {
				item.style.transform = `translateY(-4px) scale(1.02)`;
			});
			
			item.addEventListener('mouseleave', () => {
				item.style.transform = 'translateY(0) scale(1)';
			});
		});

		// Skill tag hover effects
		const skillTags = document.querySelectorAll('.skill-tag');
		skillTags.forEach(tag => {
			tag.addEventListener('mouseenter', () => {
				const level = tag.getAttribute('data-level');
				if (level) {
					tag.style.background = `linear-gradient(135deg, var(--accent), var(--accent-2))`;
					tag.style.color = '#05140a';
					tag.style.transform = 'translateY(-3px) scale(1.1)';
				}
			});
			
			tag.addEventListener('mouseleave', () => {
				tag.style.background = '';
				tag.style.color = '';
				tag.style.transform = '';
			});
		});

		// Project card interactions
		const projectCardElements = document.querySelectorAll('.project-card');
		projectCardElements.forEach(card => {
			card.addEventListener('mouseenter', () => {
				const badge = card.querySelector('.project-badge');
				if (badge) {
					badge.style.transform = 'scale(1.1) rotate(5deg)';
				}
			});
			
			card.addEventListener('mouseleave', () => {
				const badge = card.querySelector('.project-badge');
				if (badge) {
					badge.style.transform = 'scale(1) rotate(0deg)';
				}
			});
		});

		// Achievement item interactions
		const achievementItems = document.querySelectorAll('.achievement-item');
		achievementItems.forEach(item => {
			item.addEventListener('mouseenter', () => {
				const icon = item.querySelector('.achievement-icon');
				if (icon) {
					icon.style.transform = 'scale(1.2) rotate(10deg)';
				}
			});
			
			item.addEventListener('mouseleave', () => {
				const icon = item.querySelector('.achievement-icon');
				if (icon) {
					icon.style.transform = 'scale(1) rotate(0deg)';
				}
			});
		});

		// Download button glow effect
		const downloadBtn = document.querySelector('.btn-success');
		if (downloadBtn) {
			downloadBtn.addEventListener('mouseenter', () => {
				const glow = downloadBtn.querySelector('.btn-glow');
				if (glow) {
					glow.style.left = '100%';
				}
			});
			
			downloadBtn.addEventListener('mouseleave', () => {
				const glow = downloadBtn.querySelector('.btn-glow');
				if (glow) {
					glow.style.left = '-100%';
				}
			});
		}
	}

	// Initialize resume features when DOM is loaded
	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', initResumeFeatures);
	} else {
		initResumeFeatures();
	}
});


