/**
 * SeniorWell - Health & Wellness for Seniors
 * Enhanced Login Handler
 * 
 * This file provides a comprehensive login system with enhanced features:
 * - Remember me functionality
 * - Password visibility toggle
 * - Enhanced security and validation
 * - Improved user feedback
 */

// Demo credentials - hardcoded for simplicity and reliability
const DEMO_EMAIL = 'test@seniorwell.com';
const DEMO_PASSWORD = 'welcome2023';

// Local storage keys
const USER_SESSION_KEY = 'seniorwell_user_session';
const REMEMBER_ME_KEY = 'seniorwell_remember_me';

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  console.log('Simplified login handler initialized');
  
  // Set up login form submission
  setupLoginForm();
  
  // Set up logout button
  setupLogoutButton();
  
  // Check if user is already logged in from session storage
  checkExistingLogin();
});

// Setup the logout button functionality
function setupLogoutButton() {
  // Find the button that might be the logout button
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    console.log('Found existing logout button');
    logoutBtn.addEventListener('click', handleLogout);
  }
}

// Set up login form submission handler with enhanced features
function setupLoginForm() {
  const loginForm = document.getElementById('login-form');
  if (!loginForm) {
    console.error('Login form not found');
    return;
  }
  
  // Make sure to add the login button event handler if needed
  const loginBtn = document.getElementById('login-btn');
  if (loginBtn) {
    loginBtn.addEventListener('click', function(e) {
      e.preventDefault();
      const loginModal = document.getElementById('login-modal');
      if (loginModal) {
        loginModal.classList.add('show');
        // Focus on email input when modal opens for better UX
        setTimeout(() => {
          const emailInput = document.getElementById('login-email');
          if (emailInput) emailInput.focus();
        }, 100);
      }
    });
  }
  
  // Setup password visibility toggle
  const togglePasswordBtn = document.getElementById('toggle-password');
  const passwordInput = document.getElementById('login-password');
  
  if (togglePasswordBtn && passwordInput) {
    togglePasswordBtn.addEventListener('click', function() {
      const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
      passwordInput.setAttribute('type', type);
      
      // Toggle eye icon
      const icon = togglePasswordBtn.querySelector('i');
      if (icon) {
        if (type === 'password') {
          icon.classList.remove('fa-eye-slash');
          icon.classList.add('fa-eye');
        } else {
          icon.classList.remove('fa-eye');
          icon.classList.add('fa-eye-slash');
        }
      }
    });
  }
  
  // Check for remembered credentials
  const rememberMeCheckbox = document.getElementById('remember-me');
  const emailInput = document.getElementById('login-email');
  
  if (rememberMeCheckbox && emailInput) {
    // Check if we have remembered credentials
    const rememberedUser = localStorage.getItem(REMEMBER_ME_KEY);
    if (rememberedUser) {
      try {
        const userData = JSON.parse(rememberedUser);
        emailInput.value = userData.email || '';
        rememberMeCheckbox.checked = true;
        
        // Show a helpful message
        showLoginMessage('Welcome back! Your email has been filled in.');
      } catch (e) {
        console.error('Error parsing remembered user:', e);
        localStorage.removeItem(REMEMBER_ME_KEY);
      }
    }
  }
  
  // Set up the login form submission event
  loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    if (!emailInput || !passwordInput) {
      showLoginError('Form inputs not found');
      return;
    }
    
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    
    // Basic validation
    if (!email) {
      showLoginError('Please enter your email address');
      emailInput.focus();
      return;
    }
    
    if (!password) {
      showLoginError('Please enter your password');
      passwordInput.focus();
      return;
    }
    
    // Email format validation
    if (!isValidEmail(email)) {
      showLoginError('Please enter a valid email address');
      emailInput.focus();
      return;
    }
    
    // Show loading state
    const submitBtn = document.getElementById('login-submit');
    if (submitBtn) {
      submitBtn.innerHTML = 'Logging in...';
      submitBtn.disabled = true;
      submitBtn.classList.add('login-loading');
    }
    
    // Clear any previous errors and messages
    clearLoginErrors();
    clearLoginMessages();
    
    // Add a small delay to simulate processing and give feedback to the user
    setTimeout(() => {
      // Check credentials and handle login
      if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
        // Handle remember me
        const rememberMe = document.getElementById('remember-me');
        if (rememberMe && rememberMe.checked) {
          // Save email to localStorage (don't save password for security)
          localStorage.setItem(REMEMBER_ME_KEY, JSON.stringify({
            email: email,
            timestamp: new Date().toISOString()
          }));
        } else {
          // Clear any previously remembered credentials
          localStorage.removeItem(REMEMBER_ME_KEY);
        }
        
        // Create user session
        const userSession = {
          uid: 'demo123',
          email: DEMO_EMAIL,
          displayName: 'Demo User',
          loggedIn: true,
          lastLogin: new Date().toISOString()
        };
        
        // Save to localStorage
        localStorage.setItem(USER_SESSION_KEY, JSON.stringify(userSession));
        
        // Add login success animation to the button
        if (submitBtn) {
          submitBtn.classList.remove('login-loading');
          submitBtn.classList.add('login-success');
          submitBtn.innerHTML = '<i class="fas fa-check"></i> Success!';
        }
        
        // Update UI with a small delay to show the success animation
        setTimeout(() => {
          // Update UI first
          updateUIForLoggedInUser(userSession);
          
          // Close the modal
          const loginModal = document.getElementById('login-modal');
          if (loginModal) {
            loginModal.classList.remove('show');
          }
          
          // Reset form
          loginForm.reset();
          
          // Show success notification
          showNotification(`Welcome back, ${userSession.displayName}!`, 'success');
          
          // Dispatch login event for other components
          document.dispatchEvent(new CustomEvent('userLoggedIn', {
            detail: userSession
          }));
          
          // Show both the upload section and account section
          const uploadSection = document.getElementById('upload');
          const accountSection = document.getElementById('user-account');
          
          if (uploadSection) {
            uploadSection.style.display = 'block';
            uploadSection.classList.remove('auth-required');
          }
          
          if (accountSection) {
            accountSection.style.display = 'block';
          }
          
          // Automatically navigate to upload section first
          setTimeout(() => {
            window.location.hash = 'upload';
          }, 300);
        }, 800); // Delay UI update to show success animation
      } else {
        console.log('Login failed - credentials did not match');
        showLoginError('Invalid email or password. Please use the demo credentials shown below.');
        
        // Reset button
        if (submitBtn) {
          submitBtn.innerHTML = 'Login';
          submitBtn.disabled = false;
          submitBtn.classList.remove('login-loading');
        }
        
        // Focus password field for retry
        if (passwordInput) {
          passwordInput.value = '';
          passwordInput.focus();
        }
      }
    }, 600); // Slight delay for better UX feedback
  });
  
  // Add close button functionality for the login modal
  const closeButtons = document.querySelectorAll('.close-modal');
  closeButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      const loginModal = document.getElementById('login-modal');
      if (loginModal) {
        loginModal.classList.remove('show');
      }
    });
  });
}

// Helper: Check if email is valid format
function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}

// Show login message for information feedback
function showLoginMessage(message) {
  const container = document.querySelector('.login-message-container');
  if (!container) return;
  
  const messageDiv = document.createElement('div');
  messageDiv.className = 'login-message';
  messageDiv.textContent = message;
  
  container.innerHTML = '';
  container.appendChild(messageDiv);
}

// Clear login messages
function clearLoginMessages() {
  const container = document.querySelector('.login-message-container');
  if (container) {
    container.innerHTML = '';
  }
}

// Check if user is already logged in from session storage
function checkExistingLogin() {
  console.log('Checking for existing login');
  
  const userJson = localStorage.getItem(USER_SESSION_KEY);
  if (!userJson) {
    console.log('No existing user session found');
    updateUIForLoggedOutUser();
    return;
  }
  
  try {
    const user = JSON.parse(userJson);
    if (user && user.loggedIn) {
      console.log('Found existing user session:', user);
      updateUIForLoggedInUser(user);
      
      // Dispatch login event for other components
      document.dispatchEvent(new CustomEvent('userLoggedIn', {
        detail: user
      }));
    } else {
      console.log('User session exists but not logged in');
      updateUIForLoggedOutUser();
    }
  } catch (error) {
    console.error('Error parsing user session:', error);
    updateUIForLoggedOutUser();
  }
}

// Handle logout action
function handleLogout(e) {
  if (e) e.preventDefault();
  console.log('Logout initiated');
  
  // Clear user session
  localStorage.removeItem(USER_SESSION_KEY);
  
  // Update UI
  updateUIForLoggedOutUser();
  
  // Dispatch logout event
  document.dispatchEvent(new CustomEvent('userLoggedOut'));
  
  // Show notification
  showNotification('Logged out successfully', 'success');
}

// Update UI for logged in user - optimized for speed
function updateUIForLoggedInUser(user) {
  // Batch DOM operations for better performance
  // All UI updates in a single operation
  requestAnimationFrame(() => {
    // Update login button (hide it)
    const loginBtn = document.getElementById('login-btn');
    if (loginBtn) loginBtn.style.display = 'none';
    
    // Show account link
    const accountLink = document.getElementById('account-link');
    if (accountLink) {
      accountLink.style.display = 'block';
      accountLink.classList.add('authenticated');
    }
    
    // Update signup button to logout
    const signupBtn = document.getElementById('signup-btn');
    if (signupBtn) {
      signupBtn.textContent = 'Logout';
      signupBtn.id = 'logout-btn';
      signupBtn.classList.remove('btn-primary');
      
      // Add logout handler
      signupBtn.addEventListener('click', handleLogout);
    }
    
    // Show user account section immediately
    const accountSection = document.getElementById('user-account');
    if (accountSection) accountSection.style.display = 'block';
    
    // Enable upload features immediately
    const uploadSection = document.getElementById('upload');
    if (uploadSection) uploadSection.classList.remove('auth-required');
    
    // Update account section with user info if needed
    updateAccountSectionWithUserInfo(user);
  });
}

// Update UI for logged out user
function updateUIForLoggedOutUser() {
  console.log('Updating UI for logged out user');
  
  // Show login button
  const loginBtn = document.getElementById('login-btn');
  if (loginBtn) {
    loginBtn.style.display = 'block';
  }
  
  // Hide account link
  const accountLink = document.getElementById('account-link');
  if (accountLink) {
    accountLink.style.display = 'none';
    accountLink.classList.remove('authenticated');
  }
  
  // Update logout button back to signup
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.textContent = 'Sign Up';
    logoutBtn.id = 'signup-btn';
    logoutBtn.classList.add('btn-primary');
    
    // Remove logout handler and add signup handler
    logoutBtn.removeEventListener('click', handleLogout);
  }
  
  // Hide user account section
  const accountSection = document.getElementById('user-account');
  if (accountSection) {
    accountSection.style.display = 'none';
  }
  
  // Add auth-required class to sections that need authentication
  const uploadSection = document.getElementById('upload');
  if (uploadSection) {
    uploadSection.classList.add('auth-required');
  }
  
  // Reset saved article buttons
  document.querySelectorAll('.save-article').forEach(button => {
    button.innerHTML = '<i class="fas fa-bookmark"></i> Save';
    button.classList.remove('saved');
  });
}

// Optimized account section update for instant performance
function updateAccountSectionWithUserInfo(user) {
  // Use a more direct approach for faster updates
  const accountSection = document.getElementById('user-account');
  if (!accountSection) return;
  
  // Create a document fragment for batch DOM updates
  const fragment = document.createDocumentFragment();
  
  // Pre-compute values to avoid repeated access
  const displayName = user.displayName || user.email;
  const emailValue = user.email || '';
  
  // Update all account-related elements at once
  requestAnimationFrame(() => {
    // Update user name and email in header
    const userNameElement = accountSection.querySelector('.user-name');
    if (userNameElement) userNameElement.textContent = displayName;
    
    const userEmailElement = accountSection.querySelector('.user-email');
    if (userEmailElement) userEmailElement.textContent = emailValue;
    
    // Update account settings form fields
    const accountNameInput = document.getElementById('account-name');
    if (accountNameInput) accountNameInput.value = user.displayName || '';
    
    const accountEmailInput = document.getElementById('account-email');
    if (accountEmailInput) accountEmailInput.value = emailValue;
    
    // Immediately show relevant panels for uploading
    const uploadScanPanel = document.getElementById('uploaded-scans-panel');
    if (uploadScanPanel) {
      const tabButton = document.querySelector('[data-tab="uploaded-scans"]');
      if (tabButton) tabButton.click(); // Auto-select the upload scans tab
    }
  });
}

// Show login form error
function showLoginError(message) {
  console.log('Showing login error:', message);
  
  const errorContainer = document.querySelector('.login-error-container');
  if (!errorContainer) {
    console.error('Error container not found');
    return;
  }
  
  const errorDiv = document.createElement('div');
  errorDiv.className = 'login-error';
  errorDiv.textContent = message;
  
  errorContainer.innerHTML = '';
  errorContainer.appendChild(errorDiv);
}

// Show login form error
function showLoginError(message) {
  const errorContainer = document.querySelector('.login-error-container');
  if (!errorContainer) return;
  
  const errorDiv = document.createElement('div');
  errorDiv.className = 'login-error';
  errorDiv.textContent = message;
  
  errorContainer.innerHTML = '';
  errorContainer.appendChild(errorDiv);
}

// Clear login form errors
function clearLoginErrors() {
  const errorContainer = document.querySelector('.login-error-container');
  if (errorContainer) {
    errorContainer.innerHTML = '';
  }
}

// Show notification function (fallback if the main one is not available)
function showNotification(message, type = 'info') {
  // Check if main showNotification function exists
  if (window.showNotification) {
    window.showNotification(message, type);
    return;
  }
  
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.innerHTML = `
    <div class="notification-content">
      <p>${message}</p>
    </div>
    <button class="notification-close">&times;</button>
  `;
  
  // Add to DOM
  document.body.appendChild(notification);
  
  // Add show class after a small delay (for animation)
  setTimeout(() => {
    notification.classList.add('show');
  }, 10);
  
  // Remove notification after 5 seconds
  setTimeout(() => {
    notification.classList.remove('show');
    // Remove from DOM after animation
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 5000);
  
  // Add close button functionality
  notification.querySelector('.notification-close').addEventListener('click', () => {
    notification.classList.remove('show');
    // Remove from DOM after animation
    setTimeout(() => {
      notification.remove();
    }, 300);
  });
}
