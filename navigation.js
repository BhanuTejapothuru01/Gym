// Common Navigation & Interactive Features for Elite Physique

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Drawer Toggle
  const menuButtons = document.querySelectorAll('.mobile-menu-trigger');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const closeDrawerBtn = document.getElementById('close-drawer');

  if (mobileDrawer) {
    // Open drawer
    menuButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        mobileDrawer.classList.remove('hidden');
        // Small timeout to allow transition
        setTimeout(() => {
          mobileDrawer.classList.remove('opacity-0');
          mobileDrawer.classList.add('opacity-100');
          const panel = mobileDrawer.querySelector('.drawer-panel');
          if (panel) {
            panel.classList.remove('translate-x-full');
            panel.classList.add('translate-x-0');
          }
        }, 10);
      });
    });

    // Close drawer function
    const closeDrawer = () => {
      mobileDrawer.classList.remove('opacity-100');
      mobileDrawer.classList.add('opacity-0');
      const panel = mobileDrawer.querySelector('.drawer-panel');
      if (panel) {
        panel.classList.remove('translate-x-0');
        panel.classList.add('translate-x-full');
      }
      setTimeout(() => {
        mobileDrawer.classList.add('hidden');
      }, 300);
    };

    if (closeDrawerBtn) {
      closeDrawerBtn.addEventListener('click', closeDrawer);
    }

    // Close drawer when clicking backdrop
    const backdrop = mobileDrawer.querySelector('.drawer-backdrop');
    if (backdrop) {
      backdrop.addEventListener('click', closeDrawer);
    }
  }

  // Active Click Scale Feedback for Buttons
  document.querySelectorAll('button, .btn-scale').forEach(button => {
    button.addEventListener('mousedown', () => {
      button.style.transform = 'scale(0.96)';
    });
    button.addEventListener('mouseup', () => {
      button.style.transform = 'scale(1)';
    });
    button.addEventListener('mouseleave', () => {
      button.style.transform = 'scale(1)';
    });
  });

  // Micro-interaction for Coach Bento Cards (personal training page)
  document.querySelectorAll('.bento-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-4px)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0)';
    });
  });

  // Highlight Current Navigation Link based on current URL path
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a, #mobile-drawer nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === 'index.html' && href === '/')) {
      link.classList.remove('text-on-surface-variant');
      link.classList.add('text-primary', 'font-bold', 'border-b-2', 'border-primary', 'pb-1');
    } else {
      link.classList.remove('text-primary', 'font-bold', 'border-b-2', 'border-primary', 'pb-1');
      link.classList.add('text-on-surface-variant');
    }
  });
});
