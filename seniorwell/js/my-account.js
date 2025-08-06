/**
 * SeniorWell - Health & Wellness for Seniors
 * My Account JavaScript
 */

// Initialize the my account functionality
function initMyAccount() {
  const accountSection = document.getElementById('user-account');
  if (!accountSection) return;
  
  // Setup tab switching
  setupAccountTabs();
  
  // Listen for login/logout events
  document.addEventListener('userLoggedIn', (e) => {
    updateAccountUI(e.detail);
  });
  
  document.addEventListener('userLoggedOut', () => {
    // Hide account section when logged out
    accountSection.style.display = 'none';
  });
  
  // Listen for saved articles updates
  document.addEventListener('savedArticlesUpdated', (e) => {
    updateSavedArticlesCount(e.detail.savedArticles ? e.detail.savedArticles.length : 0);
  });
  
  // Listen for uploaded scans updates
  document.addEventListener('uploadedScansUpdated', (e) => {
    updateUploadedScansCount(e.detail.uploadedScans ? e.detail.uploadedScans.length : 0);
  });
  
  // Check if user is already logged in
  const currentUser = typeof getCurrentUser === 'function' ? getCurrentUser() : null;
  if (currentUser) {
    updateAccountUI(currentUser);
  } else {
    accountSection.style.display = 'none';
  }
}

// Update account UI with user data
function updateAccountUI(user) {
  const accountSection = document.getElementById('user-account');
  if (!accountSection) return;
  
  // Show account section
  accountSection.style.display = 'block';
  
  // Update user info
  const userNameElement = accountSection.querySelector('.user-name');
  const userEmailElement = accountSection.querySelector('.user-email');
  const userProfileImage = accountSection.querySelector('.user-profile-image');
  
  if (userNameElement) {
    userNameElement.textContent = user.displayName || 'User';
  }
  
  if (userEmailElement) {
    userEmailElement.textContent = user.email || '';
  }
  
  if (userProfileImage) {
    userProfileImage.src = user.photoURL || 'assets/icons/user-default.png';
  }
  
  // Update counts
  updateSavedArticlesCount(0);
  updateUploadedScansCount(0);
  
  // If UserData is available, get counts from there
  if (typeof UserData !== 'undefined') {
    if (typeof UserData.getSavedArticles === 'function') {
      const savedArticles = UserData.getSavedArticles();
      updateSavedArticlesCount(savedArticles ? savedArticles.length : 0);
    }
    
    if (typeof UserData.getUploadedScans === 'function') {
      const uploadedScans = UserData.getUploadedScans();
      updateUploadedScansCount(uploadedScans ? uploadedScans.length : 0);
    }
  }
}

// Update saved articles count
function updateSavedArticlesCount(count) {
  const savedArticlesCount = document.querySelector('.saved-articles-count');
  if (savedArticlesCount) {
    savedArticlesCount.textContent = count;
  }
}

// Update uploaded scans count
function updateUploadedScansCount(count) {
  const uploadedScansCount = document.querySelector('.uploaded-scans-count');
  if (uploadedScansCount) {
    uploadedScansCount.textContent = count;
  }
}

// Handle account settings form submission
function handleAccountSettingsSubmit(event) {
  event.preventDefault();
  
  const form = event.target;
  const nameInput = form.querySelector('#account-name');
  const emailInput = form.querySelector('#account-email');
  
  if (!nameInput || !emailInput) return;
  
  const newName = nameInput.value.trim();
  const newEmail = emailInput.value.trim();
  
  // Get current user
  const currentUser = typeof getCurrentUser === 'function' ? getCurrentUser() : null;
  if (!currentUser) {
    showNotification('You must be logged in to update your account', 'error');
    return;
  }
  
  // Show loading state
  const submitBtn = form.querySelector('button[type="submit"]');
  const originalBtnText = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = 'Saving...';
  
  // Update user profile in Firebase
  if (typeof firebase !== 'undefined' && firebase.auth().currentUser) {
    const user = firebase.auth().currentUser;
    
    // Update display name
    user.updateProfile({
      displayName: newName
    }).then(() => {
      // Update email if it changed
      if (newEmail !== user.email) {
        return user.updateEmail(newEmail);
      }
      return Promise.resolve();
    }).then(() => {
      // Update successful
      currentUser.displayName = newName;
      currentUser.email = newEmail;
      
      // If we have a local storage version, update that too
      if (typeof saveUserToLocalStorage === 'function') {
        saveUserToLocalStorage(currentUser);
      }
      
      // Show success message
      showNotification('Account updated successfully', 'success');
      
      // Update UI
      updateAccountUI(currentUser);
      
      // Reset button state
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
    }).catch((error) => {
      console.error('Error updating account:', error);
      showNotification(`Failed to update account: ${error.message}`, 'error');
      
      // Reset button state
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
    });
  } else {
    // Handle local user update (demo mode)
    currentUser.displayName = newName;
    currentUser.email = newEmail;
    
    // If we have a local storage version, update that too
    if (typeof saveUserToLocalStorage === 'function') {
      saveUserToLocalStorage(currentUser);
    }
    
    // Show success message
    showNotification('Account updated successfully', 'success');
    
    // Update UI
    updateAccountUI(currentUser);
    
    // Reset button state
    submitBtn.disabled = false;
    submitBtn.textContent = originalBtnText;
  }
}

// Setup tab switching functionality
function setupAccountTabs() {
  const tabButtons = document.querySelectorAll('.account-tab');
  const tabPanels = document.querySelectorAll('.tab-panel');
  
  if (!tabButtons.length || !tabPanels.length) return;
  
  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const tabId = button.getAttribute('data-tab');
      const targetPanel = document.getElementById(`${tabId}-panel`);
      
      if (!targetPanel) return;
      
      // Update active button
      tabButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      
      // Update active panel
      tabPanels.forEach(panel => panel.classList.remove('active'));
      targetPanel.classList.add('active');
    });
  });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  initMyAccount();
  
  // Add event listener for account settings form
  const accountSettingsForm = document.getElementById('account-settings-form');
  if (accountSettingsForm) {
    accountSettingsForm.addEventListener('submit', handleAccountSettingsSubmit);
  }
  
  // Set up event handler for the Account menu item
  const accountMenuItem = document.getElementById('account-link');
  if (accountMenuItem) {
    accountMenuItem.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Check if user is logged in
      const currentUser = typeof getCurrentUser === 'function' ? getCurrentUser() : null;
      
      if (currentUser) {
        // User is logged in, show account section
        const accountSection = document.getElementById('user-account');
        if (accountSection) {
          // Scroll to account section
          window.scrollTo({
            top: accountSection.offsetTop - 80,
            behavior: 'smooth'
          });
        }
      } else {
        // User is not logged in, show login modal
        const loginModal = document.getElementById('login-modal');
        if (loginModal) {
          loginModal.classList.add('show');
          showNotification('Please log in to view your account', 'info');
        }
      }
    });
  }
});
