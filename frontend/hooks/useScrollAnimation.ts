import { useEffect } from 'react';

const useScrollAnimation = () => {
  useEffect(() => {
    
    // ---- Footer Observer ----
    const initFooterObserver = () => {
      const footer = document.querySelector('footer');

      if ('IntersectionObserver' in window) {
        const footerObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('visible');
              } else {
                entry.target.classList.remove('visible');
              }
            });
          },
          { threshold: 0.2, rootMargin: '0px' }
        );

        if (footer) {
          footerObserver.observe(footer);
        }

        // Cleanup
        return () => {
          if (footer) footerObserver.unobserve(footer);
        };

      } else {
        // Fallback if IntersectionObserver not supported
        if (footer) footer.classList.add('visible');
      }
    };

    // ---- Sections Observer ----
    // Sections are visible by default (see global.scss). Here we only mark
    // the ones that are actually below the fold on mount as `.pending`, so
    // only those animate in on scroll — nothing above the fold ever starts
    // invisible, so there's no flash-of-invisible-content on load.
    const initSectionObserver = () => {
      const sections = document.querySelectorAll<HTMLElement>('.scroll-section');

      if (!('IntersectionObserver' in window) || window.innerWidth < 768) {
        return;
      }

      const viewportHeight = window.innerHeight;
      const belowFold: HTMLElement[] = [];

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const alreadyInView = rect.top < viewportHeight && rect.bottom > 0;
        if (!alreadyInView) {
          section.classList.add('pending');
          belowFold.push(section);
        }
      });

      if (belowFold.length === 0) return;

      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              sectionObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.2, rootMargin: '0px' }
      );

      belowFold.forEach((section) => sectionObserver.observe(section));

      // Cleanup
      return () => {
        belowFold.forEach((section) => sectionObserver.unobserve(section));
      };
    };

    // ---- Video Handler ----
    const initVideoHandler = () => {
      const videos = Array.from(document.querySelectorAll('video'));

      videos.forEach((v) => {
        v.loop = false;
        v.muted = true;
        v.playsInline = true;
      });

      const carousel = document.getElementById('carouselExampleCaptions');

      if (carousel) {
        // Pause all videos first
        carousel.querySelectorAll('video').forEach((v) => v.pause());

        // Play active slide video
        const active = carousel.querySelector('.carousel-item.active');
        if (active) {
          active.querySelectorAll('video').forEach((v) => (v as HTMLVideoElement).play());
        }

        // Handle slide change
        const handleSlideChange = () => {
          carousel
            .querySelectorAll('.carousel-item:not(.active) video')
            .forEach((v) => (v as HTMLVideoElement).pause());

          const nowActive = carousel.querySelector('.carousel-item.active');
          if (nowActive) {
            nowActive.querySelectorAll('video').forEach((v) => (v as HTMLVideoElement).play());
          }
        };

        carousel.addEventListener('slid.bs.carousel', handleSlideChange);

        // Cleanup
        return () => {
          carousel.removeEventListener('slid.bs.carousel', handleSlideChange);
        };
      }

      // Fallback for browsers that don't support loop
      videos.forEach((v) => {
        if (!('loop' in HTMLVideoElement.prototype)) {
          v.addEventListener('ended', () => {
            v.currentTime = 0;
            v.play();
          });
        }
      });
    };

    // Run all initializers
    const cleanupFooter = initFooterObserver();
    const cleanupSections = initSectionObserver();
    const cleanupVideos = initVideoHandler();

    // Cleanup all observers on unmount
    return () => {
      cleanupFooter?.();
      cleanupSections?.();
      cleanupVideos?.();
    };

  }, []); // Empty dependency array = runs once on mount
};

export default useScrollAnimation;