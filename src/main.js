import './style.css'
import { pages } from './pages.js'

// SEO Metadata mapping
const routeMeta = {
  home: { title: "Amyan Appliance Service | Appliance Repair Seminole FL", desc: "Top-rated appliance repair in Seminole, FL. Amyan Appliance Service handles refrigerators, ovens, washers, dryers, and more." },
  about: { title: "About Us | Amyan Appliance Service", desc: "Learn about Daniel Amyan and our 10 years of experience providing reliable, expert appliance repairs in Pinellas County." },
  services: { title: "Our Services | Appliance Repair Seminole FL", desc: "We repair refrigerators, ovens, microwaves, washers, and dryers. Trusted service for all major appliance brands." },
  serviceareas: { title: "Service Areas | Amyan Appliance Service", desc: "Proudly serving Seminole, Largo, Clearwater, St. Petersburg, and the Pinellas County beaches with expert appliance repair." },
  contact: { title: "Contact Us | Amyan Appliance Service", desc: "Get in touch for fast appliance repair in Seminole, FL. Call 727-386-6594 today." },
  gallery: { title: "Our Work | Amyan Appliance Service", desc: "View our gallery of recent appliance repairs, OEM part installations, and happy customers in Pinellas County." }
};

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger);

const appContent = document.getElementById('app-content');
const navLinks = document.querySelectorAll('.nav-links a');
const logoLink = document.querySelector('.logo a');

// --- SPA Routing Logic ---
function navigateTo(route) {
  // Update URL hash
  window.history.pushState(null, null, `#${route}`);
  
  // Render content
  if (pages[route]) {
    appContent.innerHTML = pages[route];
  } else {
    appContent.innerHTML = pages.home; // Fallback
  }

  // Update active nav link
  navLinks.forEach(link => {
    if (link.dataset.route === route) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Update SEO metadata
  const meta = routeMeta[route] || routeMeta.home;
  document.title = meta.title;
  let metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', meta.desc);
  let ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', meta.title);
  let ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', meta.desc);

  // Initialize interactive components
  initInteractiveComponents();

  // Re-initialize scroll animations for new content
  initScrollAnimations();
  
  // Scroll to top smoothly if we are truly navigating to a new page, 
  // but if it's an anchor on the same page, we might want to just scroll to it.
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Initial load
function handleInitialLoad() {
  let initialRoute = window.location.hash.replace('#', '') || 'home';
  navigateTo(initialRoute);
}

// Event Listeners for Navigation
document.addEventListener('click', (e) => {
  const link = e.target.closest('[data-route]');
  if (link) {
    e.preventDefault();
    const route = link.dataset.route;
    if (route) {
      navigateTo(route);
    }
  }
});

window.addEventListener('popstate', () => {
  let route = window.location.hash.replace('#', '') || 'home';
  navigateTo(route);
});

// --- Scroll Animations ---

// 1. Background Wrench Animation
// The user wants a bunch of small wrenches that spin as we scroll down.
function initBackgroundAnimation() {
  const wrenches = document.querySelectorAll('.spin-wrench');
  
  if (wrenches.length === 0) return;

  // We want the wrenches to rotate continuously as we scroll down the document.
  // Because it's an SPA, document height changes when we navigate. 
  // We'll create a ScrollTrigger that ties to the body scroll.
  
  // Reset any existing ScrollTriggers on the background
  ScrollTrigger.getAll().filter(st => st.vars.id === "bg-anim").forEach(st => st.kill());
  
  const tl = gsap.timeline({
    scrollTrigger: {
      id: "bg-anim",
      trigger: "body",
      start: "top top",
      end: "bottom bottom",
      scrub: 1, // smooth scrubbing
    }
  });

  wrenches.forEach((wrench, index) => {
    // Alternate spin direction based on index
    const direction = index % 2 === 0 ? 1 : -1;
    tl.to(wrench, {
      rotation: 720 * direction,
      transformOrigin: "0 0",
      ease: "none"
    }, 0);
  });
}

// 2. Content Reveal Animations
function initScrollAnimations() {
  // Refresh ScrollTrigger to recalculate heights of new content
  ScrollTrigger.refresh();
  
  // Re-init background animation because doc height might have changed
  initBackgroundAnimation();

  // Reveal elements with .animate-on-scroll class
  const elements = document.querySelectorAll('.animate-on-scroll');
  
  elements.forEach(el => {
    // Reset classes if they were already visible (edge case for SPA)
    el.classList.remove('is-visible');
    
    ScrollTrigger.create({
      trigger: el,
      start: "top 85%", // Trigger when top of element hits 85% of viewport
      onEnter: () => el.classList.add('is-visible'),
      once: true // only animate once
    });
  });
}

// Start app
document.addEventListener('DOMContentLoaded', () => {
  handleInitialLoad();
});

function initInteractiveComponents() {
  // Mobile Nav
  const navToggle = document.getElementById('nav-toggle');
  const navList = document.querySelector('.nav__list');
  if (navToggle && navList) {
    const newToggle = navToggle.cloneNode(true);
    navToggle.parentNode.replaceChild(newToggle, navToggle);
    newToggle.addEventListener('click', () => {
      navList.style.display = navList.style.display === 'flex' ? 'none' : 'flex';
      navList.style.flexDirection = 'column';
      navList.style.position = 'absolute';
      navList.style.top = '100%';
      navList.style.left = '0';
      navList.style.width = '100%';
      navList.style.background = 'var(--bg-dark)';
      navList.style.padding = '1rem';
    });
  }

  // Process Slider
  const slides = document.querySelectorAll('.slider__slide');
  const steps = document.querySelectorAll('.stepper__step');
  const nextBtn = document.getElementById('slider-next');
  const prevBtn = document.getElementById('slider-prev');
  const progressBar = document.getElementById('stepper-progress-bar');
  
  if (slides.length > 0 && nextBtn && prevBtn) {
    let currentSlide = 0;
    
    const updateSlider = (index) => {
      slides.forEach(s => s.classList.remove('slider__slide--active'));
      steps.forEach(s => s.classList.remove('stepper__step--active'));
      
      slides[index].classList.add('slider__slide--active');
      steps[index].classList.add('stepper__step--active');
      
      if (progressBar) progressBar.style.width = `${(index / (slides.length - 1)) * 100}%`;
      
      prevBtn.disabled = index === 0;
      nextBtn.disabled = index === slides.length - 1;
      currentSlide = index;
    };

    const newNext = nextBtn.cloneNode(true);
    const newPrev = prevBtn.cloneNode(true);
    nextBtn.parentNode.replaceChild(newNext, nextBtn);
    prevBtn.parentNode.replaceChild(newPrev, prevBtn);

    newNext.addEventListener('click', () => {
      if (currentSlide < slides.length - 1) updateSlider(currentSlide + 1);
    });
    newPrev.addEventListener('click', () => {
      if (currentSlide > 0) updateSlider(currentSlide - 1);
    });
    
    steps.forEach((step, i) => {
      step.addEventListener('click', () => updateSlider(i));
    });
  }

  // FAQ Accordion
  const accordionHeaders = document.querySelectorAll('.accordion__header');
  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const content = item.querySelector('.accordion__content');
      const isActive = item.classList.contains('active');
      
      // Close all
      document.querySelectorAll('.accordion__item').forEach(i => {
        i.classList.remove('active');
        if(i.querySelector('.accordion__content')) i.querySelector('.accordion__content').style.maxHeight = null;
      });
      
      if (!isActive) {
        item.classList.add('active');
        if(content) content.style.maxHeight = content.scrollHeight + "px";
      }
    });
  });
}
