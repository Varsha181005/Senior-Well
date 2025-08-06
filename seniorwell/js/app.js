/**
 * SeniorWell - Health & Wellness for Seniors
 * Main Application JavaScript
 * 
 * This file handles authentication, user session management, and UI updates
 * related to user authentication state.
 */

// Firebase Configuration
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// For demo purposes, enable offline persistence and local storage
// This allows the app to work even when Firebase is not configured
const DEMO_MODE = true;

// Local storage keys
const STORAGE_USER_KEY = 'seniorwell_user';
const STORAGE_USERS_KEY = 'seniorwell_users';

// Initialize Firebase or set up mock functionality
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const storage = firebase.storage();
const auth = firebase.auth();

// Setup demo/local functionality
if (DEMO_MODE) {
  // Initialize local users array if it doesn't exist
  if (!localStorage.getItem(STORAGE_USERS_KEY)) {
    localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify([]));
  }

  // Check for existing logged in user
  initLocalUserSession();
}

// DOM elements
const loginBtn = document.getElementById('login-btn');
const signupBtn = document.getElementById('signup-btn');
const loginModal = document.getElementById('login-modal');
const signupModal = document.getElementById('signup-modal');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const showLoginBtn = document.getElementById('show-login');
const showSignupBtn = document.getElementById('show-signup');
const closeBtns = document.querySelectorAll('.close-modal');
const mobileMenuBtn = document.querySelector('.mobile-menu');
const navMenu = document.querySelector('nav ul');
const forgotPasswordBtn = document.getElementById('forgot-password');

// Current user state
let currentUser = null;

// Function to get current user - accessible to other modules
function getCurrentUser() {
  return currentUser;
}

// Check authentication state on page load
auth.onAuthStateChanged(user => {
  if (user) {
    currentUser = user;
    updateUIForLoggedInUser(user);
    // Save user session to localStorage
    saveUserToLocalStorage(user);
    
    // Dispatch event that user is logged in (for other modules to react)
    document.dispatchEvent(new CustomEvent('userLoggedIn', {
      detail: { uid: user.uid, email: user.email }
    }));
  } else if (!DEMO_MODE) {
    // Only clear user if not in demo mode (in demo mode we manage our own state)
    currentUser = null;
    updateUIForLoggedOutUser();
    
    // Dispatch event that user is logged out (for other modules to react)
    document.dispatchEvent(new CustomEvent('userLoggedOut'));
  }
});

// Initialize local user session (for demo mode)
function initLocalUserSession() {
  const savedUser = localStorage.getItem(STORAGE_USER_KEY);
  
  if (savedUser) {
    try {
      currentUser = JSON.parse(savedUser);
      updateUIForLoggedInUser(currentUser);
      
      // Dispatch event that user is logged in (for other modules to react)
      document.dispatchEvent(new CustomEvent('userLoggedIn', {
        detail: { uid: currentUser.uid, email: currentUser.email, displayName: currentUser.displayName }
      }));
      
      showNotification('Welcome back, ' + (currentUser.displayName || currentUser.email) + '!', 'success');
    } catch (e) {
      console.error('Error parsing saved user:', e);
      localStorage.removeItem(STORAGE_USER_KEY);
    }
  }
}

// Handle local login for demo mode
function handleLocalLogin(email, password, submitBtn, originalBtnText) {
  // Get existing users
  const users = JSON.parse(localStorage.getItem(STORAGE_USERS_KEY) || '[]');
  
  // Look for matching user
  const matchedUser = users.find(user => user.email === email && user.password === password);
  
  if (matchedUser) {
    // Remove password from user object before saving to session
    const { password, ...userWithoutPassword } = matchedUser;
    
    // Set current user
    currentUser = {
      ...userWithoutPassword,
      isLocal: true
    };
    
    // Save to session
    saveUserToLocalStorage(currentUser);
    
    // Update UI
    updateUIForLoggedInUser(currentUser);
    
    // Close modal and reset form
    loginModal.classList.remove('show');
    loginForm.reset();
    
    // Show success notification
    showNotification('Logged in successfully!', 'success');
    
    // Dispatch event that user is logged in (for other modules to react)
    document.dispatchEvent(new CustomEvent('userLoggedIn', {
      detail: { uid: currentUser.uid, email: currentUser.email }
    }));
  } else {
    // Show error
    showNotification('Invalid email or password. Please try again.', 'error');
  }
  
  // Reset button state
  submitBtn.disabled = false;
  submitBtn.textContent = originalBtnText;
}

// Handle local signup for demo mode
function handleLocalSignup(name, email, password, submitBtn, originalBtnText) {
  // Get existing users
  const users = JSON.parse(localStorage.getItem(STORAGE_USERS_KEY) || '[]');
  
  // Check if email already exists
  if (users.some(user => user.email === email)) {
    showNotification('An account with this email already exists. Please use a different email or login instead.', 'error');
    submitBtn.disabled = false;
    submitBtn.textContent = originalBtnText;
    return;
  }
  
  // Create new user
  const newUser = {
    uid: generateLocalId(),
    name: name,
    email: email,
    password: password, // In a real app, we would NEVER store passwords like this
    displayName: name,
    createdAt: new Date().toISOString(),
    preferences: {
      notifications: true,
      newsletter: true
    }
  };
  
  // Add to users array
  users.push(newUser);
  localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
  
  // Set as current user (without password)
  const { password: pwd, ...userWithoutPassword } = newUser;
  currentUser = {
    ...userWithoutPassword,
    isLocal: true
  };
  
  // Save to session
  saveUserToLocalStorage(currentUser);
  
  // Update UI
  updateUIForLoggedInUser(currentUser);
  
  // Close modal and reset form
  signupModal.classList.remove('show');
  signupForm.reset();
  
  // Show success notification
  showNotification('Account created successfully!', 'success');
  
  // Reset button state
  submitBtn.disabled = false;
  submitBtn.textContent = originalBtnText;
}

// Save user to localStorage
function saveUserToLocalStorage(user) {
  if (!user) return;
  
  // Create a simplified user object without sensitive data
  const userToSave = {
    uid: user.uid || generateLocalId(),
    email: user.email,
    displayName: user.displayName || null,
    photoURL: user.photoURL || null,
    isLocal: DEMO_MODE,
    loggedIn: true
  };
  
  localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(userToSave));
  
  // Set currentUser to ensure it's available throughout the app
  currentUser = userToSave;
}

// Generate a local ID
function generateLocalId() {
  return 'local_' + Math.random().toString(36).substring(2, 15);
}

// UI update functions
function updateUIForLoggedInUser(user) {
  // Update login button to hide it when user is logged in
  if (loginBtn) {
    loginBtn.style.display = 'none';
  }
  
  // Update account link to be visible
  const accountLink = document.getElementById('account-link');
  if (accountLink) {
    accountLink.style.display = 'block';
  }
  
  // Change signup button to logout button
  if (signupBtn) {
    signupBtn.textContent = 'Logout';
    signupBtn.classList.remove('btn-primary');
    signupBtn.id = 'logout-btn';
  }
  
  // Get user data from Firestore if not in demo mode
  if (!DEMO_MODE && user.uid) {
    db.collection('users').doc(user.uid).get()
      .then(doc => {
        if (doc.exists) {
          // You can use the user data here
          console.log('User data:', doc.data());
        }
      })
      .catch(error => {
        console.error('Error getting user document:', error);
      });
  }
    
  // Enable features that require authentication
  const uploadSection = document.getElementById('upload');
  if (uploadSection) {
    uploadSection.classList.remove('auth-required');
  }
  
  // Load user's uploaded scans if we're on the uploads page
  const uploadsContainer = document.querySelector('.uploads-container');
  if (uploadsContainer) {
    loadUserUploads(user.uid);
  }
  
  // Update user account section if it exists
  const accountSection = document.getElementById('user-account');
  if (accountSection) {
    accountSection.style.display = 'block';
    // Load user data into account section
    UserData.loadUserData(user.uid, accountSection);
  }
  
  // Fill in the account settings form with user data
  const accountNameInput = document.getElementById('account-name');
  const accountEmailInput = document.getElementById('account-email');
  
  if (accountNameInput) {
    accountNameInput.value = user.displayName || '';
  }
  
  if (accountEmailInput) {
    accountEmailInput.value = user.email || '';
  }
}

function updateUIForLoggedOutUser() {
  // Show login button
  if (loginBtn) {
    loginBtn.style.display = 'block';
    loginBtn.textContent = 'Login';
    loginBtn.href = '#';
  }
  
  // Hide account link
  const accountLink = document.getElementById('account-link');
  if (accountLink) {
    accountLink.style.display = 'none';
  }
  
  // Reset signup button
  if (signupBtn) {
    signupBtn.textContent = 'Sign Up';
    signupBtn.classList.add('btn-primary');
    signupBtn.id = 'signup-btn';
  }
  
  // Add auth-required class to sections that need authentication
  const uploadSection = document.getElementById('upload');
  if (uploadSection) {
    uploadSection.classList.add('auth-required');
  }
  
  // Hide user's uploaded scans
  const uploadsContainer = document.querySelector('.uploads-container');
  if (uploadsContainer) {
    const noUploadsMessage = document.getElementById('no-uploads-message');
    if (noUploadsMessage) {
      noUploadsMessage.style.display = 'block';
    }
    // Clear any existing uploads
    uploadsContainer.querySelectorAll('.upload-item').forEach(item => {
      item.remove();
    });
  }
  
  // Reset any saved article buttons
  document.querySelectorAll('.save-article').forEach(button => {
    button.innerHTML = '<i class="fas fa-bookmark"></i> Save';
    button.classList.remove('saved');
    button.disabled = false;
  });
  
  // Update user account section if it exists
  const accountSection = document.getElementById('user-account');
  if (accountSection) {
    accountSection.style.display = 'none';
  }
}

// Authentication event listeners
loginForm.addEventListener('submit', e => {
  e.preventDefault();
  
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;
  
  // Validate inputs
  if (!email || !password) {
    showNotification('Please enter both email and password', 'error');
    return;
  }
  
  // Clear any previous error messages
  const errorContainer = loginForm.querySelector('.login-error-container');
  if (errorContainer) {
    errorContainer.innerHTML = '';
  }
  
  // Show loading state
  const submitBtn = loginForm.querySelector('button[type="submit"]');
  const originalBtnText = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = 'Logging in...';
  
  // Always use local auth in DEMO_MODE first
  if (DEMO_MODE) {
    // Get existing users
    const users = JSON.parse(localStorage.getItem(STORAGE_USERS_KEY) || '[]');
    
    // Look for matching user
    const matchedUser = users.find(user => user.email === email && user.password === password);
    
    if (matchedUser) {
      // Remove password from user object before saving to session
      const { password, ...userWithoutPassword } = matchedUser;
      
      // Set current user
      currentUser = {
        ...userWithoutPassword,
        isLocal: true,
        loggedIn: true
      };
      
      // Save to session
      saveUserToLocalStorage(currentUser);
      
      // Update UI
      updateUIForLoggedInUser(currentUser);
      
      // Close modal and reset form
      loginModal.classList.remove('show');
      loginForm.reset();
      
      // Show success notification
      showNotification('Logged in successfully!', 'success');
      
      // Dispatch event that user is logged in (for other modules to react)
      document.dispatchEvent(new CustomEvent('userLoggedIn', {
        detail: { uid: currentUser.uid, email: currentUser.email, displayName: currentUser.displayName }
      }));
      
      // Reset button state
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
      
      return;
    } else {
      // Show error in the error container
      if (errorContainer) {
        errorContainer.innerHTML = '<div class="login-error">Invalid email or password. Please try again.</div>';
      }
      
      // Reset button state
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
      
      return;
    }
  }
  
  // If not in demo mode or demo mode login failed, try Firebase auth
  auth.signInWithEmailAndPassword(email, password)
    .then((userCredential) => {
      // Login successful
      loginModal.classList.remove('show');
      loginForm.reset();
      
      // Show success message
      showNotification('Logged in successfully!', 'success');
    })
    .catch((error) => {
      // Handle errors
      console.error('Login error:', error);
      
      // Show error in the error container
      if (errorContainer) {
        errorContainer.innerHTML = `<div class="login-error">Login failed: ${error.message}</div>`;
      } else {
        showNotification(`Login failed: ${error.message}`, 'error');
      }
      
      // Reset button state
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
    });
});

signupForm.addEventListener('submit', e => {
  e.preventDefault();
  
  const name = document.getElementById('signup-name').value;
  const email = document.getElementById('signup-email').value;
  const password = document.getElementById('signup-password').value;
  const confirmPassword = document.getElementById('signup-confirm-password').value;
  
  // Validate passwords match
  if (password !== confirmPassword) {
    showNotification('Passwords do not match', 'error');
    return;
  }
  
  // Show loading state
  const submitBtn = signupForm.querySelector('button[type="submit"]');
  const originalBtnText = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = 'Creating account...';
  
  // Try Firebase auth first, fallback to local auth if in demo mode
  auth.createUserWithEmailAndPassword(email, password)
    .then((userCredential) => {
      // Signup successful
      const user = userCredential.user;
      
      // Add user to Firestore database
      return db.collection('users').doc(user.uid).set({
        name: name,
        email: email,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        preferences: {
          notifications: true,
          newsletter: true
        }
      });
    })
    .then(() => {
      signupModal.classList.remove('show');
      signupForm.reset();
      
      // Show success message
      showNotification('Account created successfully!', 'success');
    })
    .catch((error) => {
      // If in demo mode, handle local signup
      if (DEMO_MODE) {
        handleLocalSignup(name, email, password, submitBtn, originalBtnText);
      } else {
        // Handle errors
        console.error('Signup error:', error);
        showNotification(`Signup failed: ${error.message}`, 'error');
        
        // Reset button state
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
    });
});

// Handle forgot password
forgotPasswordBtn.addEventListener('click', e => {
  e.preventDefault();
  
  const email = document.getElementById('login-email').value;
  
  if (!email) {
    showNotification('Please enter your email address', 'error');
    return;
  }
  
  auth.sendPasswordResetEmail(email)
    .then(() => {
      showNotification(`Password reset email sent to ${email}`, 'success');
    })
    .catch((error) => {
      console.error('Password reset error:', error);
      showNotification(`Password reset failed: ${error.message}`, 'error');
    });
});

// Logout functionality
document.body.addEventListener('click', e => {
  if (e.target.id === 'logout-btn') {
    e.preventDefault();
    
    if (DEMO_MODE && currentUser && currentUser.isLocal) {
      // Handle local logout
      localStorage.removeItem(STORAGE_USER_KEY);
      currentUser = null;
      updateUIForLoggedOutUser();
      showNotification('Logged out successfully', 'success');
      
      // Dispatch event that user is logged out (for other modules to react)
      document.dispatchEvent(new CustomEvent('userLoggedOut'));
    } else {
      // Firebase logout
      auth.signOut()
        .then(() => {
          localStorage.removeItem(STORAGE_USER_KEY);
          currentUser = null;
          showNotification('Logged out successfully', 'success');
        })
        .catch((error) => {
          console.error('Logout error:', error);
        });
    }
  }
});

// Add event listener to the Get Started button
document.addEventListener('DOMContentLoaded', () => {
  const getStartedBtn = document.querySelector('.hero .btn-primary');
  if (getStartedBtn) {
    getStartedBtn.addEventListener('click', (e) => {
      e.preventDefault();
      
      const currentUser = typeof getCurrentUser === 'function' ? getCurrentUser() : 
                 (typeof firebase !== 'undefined' ? firebase.auth().currentUser : null);

      if (currentUser) {
        const healthTipsSection = document.getElementById('health-tips');
        if (healthTipsSection) {
          window.scrollTo({
            top: healthTipsSection.offsetTop - 80,
            behavior: 'smooth'
          });
        }
      } else {
        // Otherwise, show the signup modal
        signupModal.classList.add('show');
      }
    });
  }
});

// Modal event listeners
loginBtn.addEventListener('click', e => {
  if (e.target.textContent === 'Login') {
    e.preventDefault();
    loginModal.classList.add('show');
  }
});

signupBtn.addEventListener('click', e => {
  if (e.target.textContent === 'Sign Up') {
    e.preventDefault();
    signupModal.classList.add('show');
  }
});

showLoginBtn.addEventListener('click', e => {
  e.preventDefault();
  signupModal.classList.remove('show');
  loginModal.classList.add('show');
});

showSignupBtn.addEventListener('click', e => {
  e.preventDefault();
  loginModal.classList.remove('show');
  signupModal.classList.add('show');
});

closeBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    loginModal.classList.remove('show');
    signupModal.classList.remove('show');
  });
});

// Close modal when clicking outside of it
window.addEventListener('click', e => {
  if (e.target === loginModal || e.target === signupModal) {
    loginModal.classList.remove('show');
    signupModal.classList.remove('show');
  }
});

// Mobile menu functionality
mobileMenuBtn.addEventListener('click', () => {
  navMenu.classList.toggle('show');
});

// Close mobile menu when a menu item is clicked
navMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('show');
  });
});

// Notification function
function showNotification(message, type = 'info') {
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

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    // Skip if the href is just "#" or it's a button with other functionality
    if (this.getAttribute('href') === '#' || 
        this.id === 'login-btn' || 
        this.id === 'signup-btn' || 
        this.id === 'logout-btn') {
      return;
    }
    
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80, // Account for fixed header
        behavior: 'smooth'
      });
    }
  });
});

// Add CSS for notifications (since we're adding them dynamically)
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
  .notification {
    position: fixed;
    top: 20px;
    right: 20px;
    background-color: white;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    max-width: 350px;
    transform: translateX(400px);
    opacity: 0;
    transition: all 0.3s ease;
    z-index: 1000;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 16px;
  }
  
  .notification.show {
    transform: translateX(0);
    opacity: 1;
  }
  
  .notification.success {
    border-left: 4px solid #4CAF50;
  }
  
  .notification.error {
    border-left: 4px solid #F44336;
  }
  
  .notification.info {
    border-left: 4px solid #2196F3;
  }
  
  .notification-content {
    flex: 1;
  }
  
  .notification-close {
    background: none;
    border: none;
    font-size: 18px;
    cursor: pointer;
    color: #888;
    padding: 0 5px;
  }
  
  .notification p {
    margin: 0;
  }
`;

document.head.appendChild(notificationStyles);
