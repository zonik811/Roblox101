/* =====================================================
   CURSO ROBLOX - JAVASCRIPT PRINCIPAL
   Core functionality, navigation, and utilities
   ===================================================== */

// ============== STORAGE MANAGER ==============
const StorageManager = {
  // Keys
  KEYS: {
    PROGRESS: 'roblox_course_progress',
    GDD_DATA: 'roblox_gdd_data',
    CONCEPTS: 'roblox_concepts',
    GAME_ANALYSIS: 'roblox_game_analysis',
    BADGES: 'roblox_badges',
    USER_DATA: 'roblox_user_data'
  },

  // Get item from localStorage
  get(key) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error(`Error getting ${key}:`, error);
      return null;
    }
  },

  // Set item to localStorage
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Error setting ${key}:`, error);
      return false;
    }
  },

  // Remove item from localStorage
  remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error(`Error removing ${key}:`, error);
      return false;
    }
  },

  // Clear all course data
  clearAll() {
    const confirmed = confirm('¿Estás seguro de que quieres borrar todos los datos del curso? Esta acción no se puede deshacer.');
    if (confirmed) {
      Object.values(this.KEYS).forEach(key => {
        localStorage.removeItem(key);
      });
      window.location.reload();
    }
  },

  // Export all data
  exportData() {
    const data = {};
    Object.entries(this.KEYS).forEach(([name, key]) => {
      data[name] = this.get(key);
    });

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `curso-roblox-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  },

  // Import data
  importData(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        Object.entries(data).forEach(([name, value]) => {
          const key = this.KEYS[name];
          if (key && value) {
            this.set(key, value);
          }
        });
        alert('Datos importados exitosamente');
        window.location.reload();
      } catch (error) {
        alert('Error al importar los datos. Asegúrate de que el archivo sea válido.');
        console.error(error);
      }
    };
    reader.readAsText(file);
  }
};

// ============== PROGRESS TRACKER ==============
const ProgressTracker = {
  // Initialize progress
  init() {
    let progress = StorageManager.get(StorageManager.KEYS.PROGRESS);
    if (!progress) {
      progress = {
        startDate: new Date().toISOString(),
        completedDays: [],
        currentDay: 1,
        badges: [],
        totalDays: 21
      };
      StorageManager.set(StorageManager.KEYS.PROGRESS, progress);
    }
    return progress;
  },

  // Get progress
  getProgress() {
    return StorageManager.get(StorageManager.KEYS.PROGRESS) || this.init();
  },

  // Mark day as completed
  completeDay(dayNumber) {
    const progress = this.getProgress();
    if (!progress.completedDays.includes(dayNumber)) {
      progress.completedDays.push(dayNumber);
      progress.completedDays.sort((a, b) => a - b);

      // Update current day
      if (dayNumber >= progress.currentDay) {
        progress.currentDay = Math.min(dayNumber + 1, 21);
      }

      // Check for badges
      this.checkBadges(progress);

      StorageManager.set(StorageManager.KEYS.PROGRESS, progress);
      this.showNotification(`¡Día ${dayNumber} completado!`, 'success');

      return true;
    }
    return false;
  },

  // Unmark day as completed
  uncompleteDay(dayNumber) {
    const progress = this.getProgress();
    const index = progress.completedDays.indexOf(dayNumber);
    if (index > -1) {
      progress.completedDays.splice(index, 1);
      StorageManager.set(StorageManager.KEYS.PROGRESS, progress);
      return true;
    }
    return false;
  },

  // Check if day is completed
  isDayCompleted(dayNumber) {
    const progress = this.getProgress();
    return progress.completedDays.includes(dayNumber);
  },

  // Get completion percentage
  getCompletionPercentage() {
    const progress = this.getProgress();
    return Math.round((progress.completedDays.length / progress.totalDays) * 100);
  },

  // Get phase progress
  getPhaseProgress(phase) {
    const phases = {
      1: [1, 2, 3],
      2: [4, 5, 6, 7],
      3: [8, 9, 10, 11, 12],
      4: [13, 14, 15, 16, 17],
      5: [18, 19, 20, 21]
    };

    const phaseDays = phases[phase];
    const progress = this.getProgress();
    const completed = phaseDays.filter(day => progress.completedDays.includes(day)).length;

    return {
      completed,
      total: phaseDays.length,
      percentage: Math.round((completed / phaseDays.length) * 100)
    };
  },

  // Check and award badges
  checkBadges(progress) {
    const badges = [
      { id: 'first_step', name: 'Primer Paso', condition: () => progress.completedDays.length >= 1 },
      { id: 'designer', name: 'Diseñador', condition: () => this.getPhaseProgress(1).percentage === 100 },
      { id: 'builder', name: 'Constructor', condition: () => this.getPhaseProgress(2).percentage === 100 },
      { id: 'programmer', name: 'Programador', condition: () => this.getPhaseProgress(3).percentage === 100 },
      { id: 'creative', name: 'Creativo', condition: () => this.getPhaseProgress(4).percentage === 100 },
      { id: 'publisher', name: 'Publicador', condition: () => this.getPhaseProgress(5).percentage === 100 },
      { id: 'game_developer', name: 'Game Developer', condition: () => progress.completedDays.length === 21 }
    ];

    badges.forEach(badge => {
      if (badge.condition() && !progress.badges.includes(badge.id)) {
        progress.badges.push(badge.id);
        this.showBadgeNotification(badge.name);
      }
    });
  },

  // Show badge notification
  showBadgeNotification(badgeName) {
    this.showNotification(`🏆 ¡Nuevo logro desbloqueado: ${badgeName}!`, 'success', 5000);
  },

  // Show notification
  showNotification(message, type = 'info', duration = 3000) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <span>${message}</span>
      <button class="notification-close" aria-label="Cerrar">×</button>
    `;

    document.body.appendChild(notification);

    // Close button
    notification.querySelector('.notification-close').addEventListener('click', () => {
      notification.remove();
    });

    // Auto remove
    setTimeout(() => {
      notification.classList.add('fade-out');
      setTimeout(() => notification.remove(), 300);
    }, duration);
  }
};

// ============== THEME MANAGER ==============
const ThemeManager = {
  init() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    this.setTheme(savedTheme);

    // Theme toggle button
    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => this.toggle());
    }
  },

  setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  },

  toggle() {
    const current = document.documentElement.getAttribute('data-theme');
    const newTheme = current === 'dark' ? 'light' : 'dark';
    this.setTheme(newTheme);
  }
};

// ============== MODAL MANAGER ==============
const ModalManager = {
  open(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  },

  close(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  },

  init() {
    // Close on overlay click
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          overlay.classList.remove('active');
          document.body.style.overflow = '';
        }
      });
    });

    // Close on close button
    document.querySelectorAll('.modal-close, [data-modal-close]').forEach(btn => {
      btn.addEventListener('click', () => {
        const modal = btn.closest('.modal-overlay');
        if (modal) {
          modal.classList.remove('active');
          document.body.style.overflow = '';
        }
      });
    });

    // Open modal buttons
    document.querySelectorAll('[data-modal-open]').forEach(btn => {
      btn.addEventListener('click', () => {
        const modalId = btn.getAttribute('data-modal-open');
        this.open(modalId);
      });
    });
  }
};

// ============== ACCORDION MANAGER ==============
const AccordionManager = {
  init() {
    document.querySelectorAll('.accordion-header').forEach(header => {
      header.addEventListener('click', () => {
        const item = header.closest('.accordion-item');
        const wasActive = item.classList.contains('active');

        // Close all accordions in the same group
        const group = item.closest('.accordion');
        if (group) {
          group.querySelectorAll('.accordion-item').forEach(i => {
            i.classList.remove('active');
          });
        }

        // Toggle current
        if (!wasActive) {
          item.classList.add('active');
        }
      });
    });
  }
};

// ============== TABS MANAGER ==============
const TabsManager = {
  init() {
    document.querySelectorAll('.tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const tabGroup = tab.closest('.tabs');
        const targetId = tab.getAttribute('data-tab');

        // Remove active from all tabs in group
        tabGroup.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));

        // Add active to clicked tab
        tab.classList.add('active');

        // Handle dashboard phase filtering (special case)
        if (targetId === 'all-days') {
          // Show all cards
          document.querySelectorAll('.card-day').forEach(card => {
            card.style.display = '';
          });
        } else if (targetId.startsWith('fase-')) {
          // Extract phase number (fase-1 -> 1)
          const phaseNumber = parseInt(targetId.split('-')[1]);

          // Show/hide cards based on phase
          document.querySelectorAll('.card-day').forEach(card => {
            const cardPhase = parseInt(card.dataset.phase);
            card.style.display = (cardPhase === phaseNumber) ? '' : 'none';
          });
        } else {
          // Generic tab switching - hide all tab-content, show target
          const allTabContents = document.querySelectorAll('.tab-content');
          allTabContents.forEach(content => {
            content.classList.remove('active');
            content.style.display = 'none';
          });

          // Show target tab content
          const targetContent = document.getElementById(targetId);
          if (targetContent) {
            targetContent.classList.add('active');
            targetContent.style.display = 'block';
          }
        }
      });
    });
  }
};

// ============== CODE COPY ==============
const CodeCopyManager = {
  init() {
    document.querySelectorAll('pre code').forEach((block) => {
      const button = document.createElement('button');
      button.className = 'code-copy-btn';
      button.textContent = 'Copiar';

      const pre = block.parentElement;
      pre.style.position = 'relative';
      pre.appendChild(button);

      button.addEventListener('click', async () => {
        const code = block.textContent;
        try {
          await navigator.clipboard.writeText(code);
          button.textContent = '¡Copiado!';
          button.classList.add('copied');
          setTimeout(() => {
            button.textContent = 'Copiar';
            button.classList.remove('copied');
          }, 2000);
        } catch (err) {
          console.error('Error al copiar:', err);
          button.textContent = 'Error';
        }
      });
    });
  }
};

// ============== SMOOTH SCROLL ==============
const SmoothScroll = {
  init() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }
};

// ============== LAZY LOADING ==============
const LazyLoad = {
  init() {
    const images = document.querySelectorAll('img[data-src], iframe[data-src]');

    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const element = entry.target;
          element.src = element.dataset.src;
          element.removeAttribute('data-src');
          element.classList.add('loaded');
          observer.unobserve(element);
        }
      });
    });

    images.forEach(img => imageObserver.observe(img));
  }
};

// ============== SCROLL ANIMATIONS ==============
const ScrollAnimations = {
  init() {
    const elements = document.querySelectorAll('[data-animate]');

    const animateObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const animation = entry.target.dataset.animate;
          entry.target.classList.add(`animate-${animation}`);
        }
      });
    }, { threshold: 0.1 });

    elements.forEach(el => animateObserver.observe(el));
  }
};

// ============== INITIALIZE APP ==============
document.addEventListener('DOMContentLoaded', () => {
  // Initialize all managers
  ProgressTracker.init();
  ThemeManager.init();
  ModalManager.init();
  AccordionManager.init();
  TabsManager.init();
  CodeCopyManager.init();
  SmoothScroll.init();
  LazyLoad.init();
  ScrollAnimations.init();

  // Update progress displays
  updateProgressDisplays();

  console.log('%c🎮 Curso Roblox Game Development', 'color: #E63946; font-size: 20px; font-weight: bold;');
  console.log('%cPlataforma cargada correctamente', 'color: #06FFA5; font-size: 14px;');
});

// Update all progress displays on page
function updateProgressDisplays() {
  const progress = ProgressTracker.getProgress();
  const percentage = ProgressTracker.getCompletionPercentage();

  // Update progress bars
  document.querySelectorAll('.progress-bar[data-progress="total"]').forEach(bar => {
    bar.style.width = `${percentage}%`;
  });

  // Update progress text
  document.querySelectorAll('[data-progress-text]').forEach(el => {
    el.textContent = `${percentage}%`;
  });

  // Update completed days count
  document.querySelectorAll('[data-completed-days]').forEach(el => {
    el.textContent = progress.completedDays.length;
  });

  // Update phase progress
  for (let i = 1; i <= 5; i++) {
    const phaseProgress = ProgressTracker.getPhaseProgress(i);
    document.querySelectorAll(`.progress-bar[data-progress="phase-${i}"]`).forEach(bar => {
      bar.style.width = `${phaseProgress.percentage}%`;
    });
  }

  // Mark completed days
  document.querySelectorAll('[data-day]').forEach(dayEl => {
    const dayNumber = parseInt(dayEl.dataset.day);
    if (ProgressTracker.isDayCompleted(dayNumber)) {
      dayEl.classList.add('completed');
    }
  });
}

// Export to global scope
window.StorageManager = StorageManager;
window.ProgressTracker = ProgressTracker;
window.ThemeManager = ThemeManager;
window.ModalManager = ModalManager;
window.updateProgressDisplays = updateProgressDisplays;
