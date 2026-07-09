document.addEventListener('DOMContentLoaded', () => {
  
  // 1. PRELOADER
  const loaderWrapper = document.getElementById('loader-wrapper');
  if (loaderWrapper) {
    // Add a slight delay to ensure user sees the beautiful transition
    setTimeout(() => {
      loaderWrapper.style.opacity = '0';
      loaderWrapper.style.visibility = 'hidden';
      // Start typing animation after preloader finishes
      startTypingEffect();
    }, 800);
  } else {
    startTypingEffect();
  }

  // 2. NAV BAR SCROLL EFFECT
  const header = document.querySelector('.header');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Run once in case user starts scrolled

  // 3. HAMBURGER MENU TOGGLE
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navMenu.classList.toggle('open');
      document.body.classList.toggle('overflow-hidden');
    });

    // Close menu when link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navMenu.classList.remove('open');
        document.body.classList.remove('overflow-hidden');
      });
    });
  }

  // 4. TYPING EFFECT (Hero Section)
  function startTypingEffect() {
    const typingSpan = document.getElementById('typing-span');
    if (!typingSpan) return;

    const phrases = ["Modern Websites", "Stunning Interfaces", "Digital Products", "Startup Brands"];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
      const currentPhrase = phrases[phraseIndex];
      
      if (isDeleting) {
        typingSpan.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50; // Deleting is faster
      } else {
        typingSpan.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 120; // Natural typing speed
      }

      // If finished typing
      if (!isDeleting && charIndex === currentPhrase.length) {
        typingSpeed = 2000; // Pause at full word
        isDeleting = true;
      } 
      // If finished deleting
      else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typingSpeed = 500; // Pause before typing next word
      }

      setTimeout(type, typingSpeed);
    }

    type();
  }

  // 5. ACTIVE NAVBAR LINK ON SCROLL & SCROLL REVEAL
  const sections = document.querySelectorAll('section');
  const revealElements = document.querySelectorAll('.reveal');

  // Reveal observer
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target); // Reveal once only
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px' // Trigger slightly before element enters
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // Active Link Observer
  const sectionObserverOptions = {
    threshold: 0.35, // Trigger when 35% of the section is visible
    rootMargin: '-80px 0px 0px 0px' // Adjust for sticky header
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, sectionObserverOptions);

  sections.forEach(section => sectionObserver.observe(section));

  // 6. ANIMATED COUNTERS (Statistics)
  const stats = document.querySelectorAll('.stat-num');
  let statsAnimated = false;

  const animateStats = () => {
    stats.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'), 10);
      const suffix = stat.getAttribute('data-suffix') || '';
      let current = 0;
      const duration = 2000; // 2 seconds animation
      const stepTime = Math.max(Math.floor(duration / target), 15);
      
      const timer = setInterval(() => {
        current += Math.ceil(target / (duration / stepTime));
        if (current >= target) {
          stat.textContent = target + suffix;
          clearInterval(timer);
        } else {
          stat.textContent = current + suffix;
        }
      }, stepTime);
    });
  };

  const statsSection = document.querySelector('.stats-container');
  if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
          animateStats();
          statsAnimated = true;
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statsObserver.observe(statsSection);
  }

  // 7. OUR PROCESS TIMELINE PROGRESS
  const processSteps = document.querySelectorAll('.process-step');
  const progressBar = document.querySelector('.process-progress-bar');
  
  if (processSteps.length > 0 && progressBar) {
    const processObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Find step index
          const activeStepIndex = Array.from(processSteps).indexOf(entry.target);
          
          // Set active classes up to this step
          processSteps.forEach((step, index) => {
            if (index <= activeStepIndex) {
              step.classList.add('active');
            }
          });

          // Calculate progress percentage
          // For Desktop: width, Mobile: height
          const isMobile = window.innerWidth <= 768;
          const percentage = (activeStepIndex / (processSteps.length - 1)) * 90; // Up to 90% space between first and last node
          
          if (isMobile) {
            progressBar.style.height = `${percentage}%`;
            progressBar.style.width = '4px';
          } else {
            progressBar.style.width = `${percentage}%`;
            progressBar.style.height = '4px';
          }
        }
      });
    }, {
      threshold: 0.6,
      rootMargin: '0px 0px -100px 0px'
    });

    processSteps.forEach(step => processObserver.observe(step));
  }

  // 8. BUTTON RIPPLE EFFECT
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      const x = e.clientX - e.target.getBoundingClientRect().left;
      const y = e.clientY - e.target.getBoundingClientRect().top;
      
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      
      this.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

  // 9. BACK TO TOP BUTTON
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTop.classList.add('active');
      } else {
        backToTop.classList.remove('active');
      }
    });

    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // 10. CONTACT FORM FLOATING LABELS & FORM SUBMISSION
  const formInputs = document.querySelectorAll('.form-input');
  formInputs.forEach(input => {
    // Add value checker to handle autocomplete or default values
    const checkValue = () => {
      if (input.value.trim() !== '') {
        input.setAttribute('placeholder-shown', 'false');
      } else {
        input.removeAttribute('placeholder-shown');
      }
    };
    
    input.addEventListener('blur', checkValue);
    input.addEventListener('input', checkValue);
    // Initial check
    checkValue();
  });

  // Handle contact form submission (mock)
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Get form data
      const name = document.getElementById('formName').value;
      const email = document.getElementById('formEmail').value;
      const message = document.getElementById('formMessage').value;
      
      // Simple alert validation check
      if(name && email && message) {
        // Change submit button state to show success
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const origText = submitBtn.innerHTML;
        submitBtn.innerHTML = 'Sending...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
          submitBtn.innerHTML = 'Success! Message Sent';
          submitBtn.style.backgroundColor = '#10B981'; // Green
          submitBtn.style.boxShadow = '0 4px 14px rgba(16, 185, 129, 0.4)';
          
          // Reset form after delay
          setTimeout(() => {
            contactForm.reset();
            formInputs.forEach(input => input.removeAttribute('placeholder-shown'));
            submitBtn.innerHTML = origText;
            submitBtn.disabled = false;
            submitBtn.style.backgroundColor = '';
            submitBtn.style.boxShadow = '';
          }, 3000);
        }, 1500);
      }
    });
  }

  // Handle Newsletter form submission (mock)
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      if (input && input.value.trim() !== '') {
        const button = newsletterForm.querySelector('button');
        const originalIcon = button.innerHTML;
        button.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="white"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>';
        input.value = 'Subscribed!';
        input.disabled = true;
        button.disabled = true;
        
        setTimeout(() => {
          input.value = '';
          input.disabled = false;
          button.disabled = false;
          button.innerHTML = originalIcon;
        }, 3000);
      }
    });
  }
});
