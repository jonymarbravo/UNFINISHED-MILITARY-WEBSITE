/*Toggle Section*/
const menu = document.querySelector('#mobile-menu');
const menuLinks = document.querySelector('.navbar__menu');
const navLogo = document.querySelector('#navbar__logo');

// Display Mobile Menu
const mobileMenu = () => {
  menu.classList.toggle('is-active');
  menuLinks.classList.toggle('active');
};

menu.addEventListener('click', mobileMenu);

// Show active menu when scrolling
const highlightMenu = () => {
  const elem = document.querySelector('.highlight');
  const homeMenu = document.querySelector('#home-page');
  const aboutMenu = document.querySelector('#about-page');
  const servicesMenu = document.querySelector('#services-page');
  let scrollPos = window.scrollY;
  // console.log(scrollPos);

  // adds 'highlight' class to my menu items
  if (window.innerWidth > 960 && scrollPos < 600) {
    homeMenu.classList.add('highlight');
    aboutMenu.classList.remove('highlight');
    return;
  } else if (window.innerWidth > 960 && scrollPos < 1300) {
    aboutMenu.classList.add('highlight');
    homeMenu.classList.remove('highlight');
    servicesMenuMenu.classList.remove('highlight');
    return;
  } else if (window.innerWidth > 960 && scrollPos < 2000) {
    servicesMenuMenu.classList.add('highlight');
    aboutMenu.classList.remove('highlight');
    return;
  }

  if ((elem && window.innerWIdth < 960 && scrollPos < 600) || elem) {
    elem.classList.remove('highlight');
  }
};

window.addEventListener('scroll', highlightMenu);
window.addEventListener('click', highlightMenu);

//  Close mobile Menu when clicking on a menu item
const hideMobileMenu = () => {
  const menuBars = document.querySelector('.is-active');
  if (window.innerWidth <= 768 && menuBars) {
    menu.classList.toggle('is-active');
    menuLinks.classList.remove('active');
  }
};

menuLinks.addEventListener('click', hideMobileMenu);
navLogo.addEventListener('click', hideMobileMenu);



            // Toggle dropdown visibility when button clicked
    document.querySelectorAll('.dropdown-toggle').forEach(button => {
      button.addEventListener('click', function() {
        const dropdownMenu = this.nextElementSibling;
        dropdownMenu.style.display = dropdownMenu.style.display === 'block' ?  'none' : 'block';
      });
    });

    // Handle click event on dropdown items
    document.querySelectorAll('.dropdown-item').forEach(item => {
      item.addEventListener('click', function(event) {
        event.preventDefault();

        // Hide all contents
        document.querySelectorAll('.content').forEach(content => {
          content.style.display = 'none';
        });

        // Show the content related to the clicked item
        const targetId = this.getAttribute('data-target');
        const targetContent = document.getElementById(targetId);
        if (targetContent) {
          targetContent.style.display = 'block';
        }
      });
    });

    // Hide dropdown menus when clicking outside
    document.addEventListener('click', function(event) {
      if (!event.target.closest('.btn-group')) {
        document.querySelectorAll('.dropdown-menu').forEach(menu => {
          menu.style.display = 'none';
        });
      }
    });

    // Handle carousel navigation
    let currentIndex = 0;
    const slides = document.querySelectorAll('.carousel-item');
    document.getElementById('nextBtn').addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % slides.length;
      updateCarousel();
    });

    document.getElementById('prevBtn').addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      updateCarousel();
    });

    function updateCarousel() {
      const carouselInner = document.querySelector('.carousel-inner');
      carouselInner.style.transform = `translateX(-${currentIndex * 100}%)`;
    }
        

        /*Accordion Button*/
        const headers = document.querySelectorAll('.accordion-header');

        headers.forEach(header => {
          header.addEventListener('click', () => {
            // Close all other accordions
            headers.forEach(h => {
              if (h !== header) {
                h.classList.remove('active');
                h.nextElementSibling.style.display = 'none';
              }
            });
    
            // Toggle current accordion
            header.classList.toggle('active');
            const body = header.nextElementSibling;
            body.style.display = header.classList.contains('active') ? 'block' : 'none';
          });
        });


        /*Testimonials*/
        const commentsTrigger = document.getElementById('comments-trigger');

        const mediaTrigger = document.getElementById('media-trigger');
      
        const commentsSection = document.getElementById('comments-section');

        const mediaSection = document.getElementById('media-section');
      
        commentsTrigger.addEventListener('click', () => {
          commentsSection.style.display = 'flex';
          mediaSection.style.display = 'none';
        });
      
      
        mediaTrigger.addEventListener('click', () => {
          commentsSection.style.display = 'none';
    
          mediaSection.style.display = 'block';
        });
      
        // Initialize display
        commentsSection.style.display = 'flex';
        mediaSection.style.display = 'none';
      
        // Carousel functionality
        let currentSlide = 0;
        const totalSlides = document.querySelectorAll('.carousel-element').length;
      
        function rotateCarousel(direction) {
          if (direction === 'next') {
            currentSlide = (currentSlide + 1) % totalSlides;
          } else {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
          }
          document.querySelector('.carousel-line').style.transform = `translateX(-${currentSlide * 100}%)`;
        }