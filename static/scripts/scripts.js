// Enhanced JavaScript for Grade Calculator

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  console.log('Grade Calculator Initialized! 🎓');
  
  // Initialize features
  initDarkMode();
  initLiveCalculation();
  initInputValidation();
  initAnimations();
});

// Dark Mode Management
function initDarkMode() {
  const darkModeToggle = document.getElementById('darkModeToggle');
  if (!darkModeToggle) return;

  const html = document.documentElement;
  const currentTheme = localStorage.getItem('theme') || 'light';
  
  if (currentTheme === 'dark') {
    html.classList.add('dark');
  }

  darkModeToggle.addEventListener('click', () => {
    html.classList.toggle('dark');
    const theme = html.classList.contains('dark') ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
    
    // Add toggle animation
    darkModeToggle.style.transform = 'rotate(360deg)';
    setTimeout(() => {
      darkModeToggle.style.transform = 'rotate(0deg)';
    }, 300);
  });
}

// Live Grade Calculation
function initLiveCalculation() {
  const form = document.getElementById('gradeForm');
  if (!form) return;

  const inputs = form.querySelectorAll('input[type="number"]');
  
  inputs.forEach(input => {
    input.addEventListener('input', calculateLiveGrade);
    
    // Add focus effect
    input.addEventListener('focus', function() {
      this.parentElement.parentElement.style.transform = 'scale(1.02)';
    });
    
    input.addEventListener('blur', function() {
      this.parentElement.parentElement.style.transform = 'scale(1)';
    });
  });
}

function calculateLiveGrade() {
  const form = document.getElementById('gradeForm');
  if (!form) return;

  const science = parseFloat(form.science.value) || 0;
  const maths = parseFloat(form.maths.value) || 0;
  const english = parseFloat(form.english.value) || 0;
  const hindi = parseFloat(form.hindi.value) || 0;
  const marathi = parseFloat(form.marathi.value) || 0;

  // Calculate average
  const total = science + maths + english + hindi + marathi;
  const average = total / 5;

  // Update live preview
  const livePercentage = document.getElementById('livePercentage');
  const liveGrade = document.getElementById('liveGrade');
  const liveStatus = document.getElementById('liveStatus');
  const progressBar = document.getElementById('progressBar');

  if (livePercentage) {
    livePercentage.textContent = average.toFixed(2) + '%';
    livePercentage.style.transform = 'scale(1.1)';
    setTimeout(() => {
      livePercentage.style.transform = 'scale(1)';
    }, 200);
  }

  if (liveGrade) {
    const grade = getGradeLetter(average);
    liveGrade.textContent = grade;
    liveGrade.style.transform = 'scale(1.1)';
    setTimeout(() => {
      liveGrade.style.transform = 'scale(1)';
    }, 200);
  }

  if (liveStatus) {
    const status = average >= 40 ? 'Pass ✅' : 'Fail ❌';
    liveStatus.textContent = status;
    liveStatus.style.color = average >= 40 ? '#10b981' : '#ef4444';
    liveStatus.style.transform = 'scale(1.1)';
    setTimeout(() => {
      liveStatus.style.transform = 'scale(1)';
    }, 200);
  }

  if (progressBar) {
    progressBar.style.width = average + '%';
  }
}

function getGradeLetter(percentage) {
  if (percentage >= 90) return 'A+';
  if (percentage >= 80) return 'A';
  if (percentage >= 70) return 'B+';
  if (percentage >= 60) return 'B';
  if (percentage >= 50) return 'C+';
  if (percentage >= 40) return 'C';
  if (percentage >= 30) return 'D';
  return 'F';
}

// Input Validation
function initInputValidation() {
  const inputs = document.querySelectorAll('input[type="number"]');
  
  inputs.forEach(input => {
    input.addEventListener('input', function() {
      let value = parseFloat(this.value);
      
      // Ensure value is within range
      if (value < 0) {
        this.value = 0;
      } else if (value > 100) {
        this.value = 100;
      }
      
      // Visual feedback
      if (value >= 90) {
        this.style.borderColor = '#10b981'; // Green
      } else if (value >= 75) {
        this.style.borderColor = '#3b82f6'; // Blue
      } else if (value >= 60) {
        this.style.borderColor = '#f59e0b'; // Orange
      } else if (value >= 40) {
        this.style.borderColor = '#f97316'; // Deep Orange
      } else if (value > 0) {
        this.style.borderColor = '#ef4444'; // Red
      } else {
        this.style.borderColor = '#d1d5db'; // Default gray
      }
    });
  });
}

// Animations
function initAnimations() {
  // Intersection Observer for scroll animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, {
    threshold: 0.1
  });

  // Observe elements with animation class
  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
  });
}

// Form submission with loading state
const form = document.getElementById('gradeForm');
if (form) {
  form.addEventListener('submit', function(e) {
    const submitButton = this.querySelector('button[type="submit"]');
    if (submitButton) {
      submitButton.classList.add('loading');
      submitButton.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Calculating...';
    }
  });
}

// Smooth scroll to top
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// Add floating "Back to Top" button
window.addEventListener('scroll', () => {
  const scrollButton = document.getElementById('scrollToTop');
  if (scrollButton) {
    if (window.scrollY > 300) {
      scrollButton.style.display = 'block';
    } else {
      scrollButton.style.display = 'none';
    }
  }
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
  // Ctrl/Cmd + K to focus first input
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    const firstInput = document.querySelector('input[type="number"]');
    if (firstInput) firstInput.focus();
  }
  
  // Ctrl/Cmd + Enter to submit form
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    const form = document.getElementById('gradeForm');
    if (form) form.submit();
  }
});

// Add ripple effect to buttons
document.querySelectorAll('button, .btn-primary, .btn-secondary').forEach(button => {
  button.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    this.appendChild(ripple);
    
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    
    setTimeout(() => ripple.remove(), 600);
  });
});

// Toast notification system
function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `fixed bottom-4 right-4 px-6 py-4 rounded-lg shadow-lg text-white z-50 transform transition-all duration-300 ${
    type === 'success' ? 'bg-green-600' : 
    type === 'error' ? 'bg-red-600' : 
    type === 'warning' ? 'bg-yellow-600' : 
    'bg-blue-600'
  }`;
  toast.textContent = message;
  toast.style.transform = 'translateX(400px)';
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.transform = 'translateX(0)';
  }, 100);
  
  setTimeout(() => {
    toast.style.transform = 'translateX(400px)';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Export functions for global use
window.scrollToTop = scrollToTop;
window.showToast = showToast;

console.log('✨ All features loaded successfully!');

