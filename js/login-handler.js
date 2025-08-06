/**
 * SeniorWell - Health & Wellness for Seniors
 * Login Handler JavaScript
 */

// This script will create a demo user if none exists in localStorage
document.addEventListener('DOMContentLoaded', function() {
  // Constants for localStorage
  const STORAGE_USERS_KEY = 'seniorwell_users';
  
  // Initialize local users array if it doesn't exist
  if (!localStorage.getItem(STORAGE_USERS_KEY)) {
    // Create demo user for easy testing
    const demoUser = {
      uid: 'demo_user_1',
      name: 'Demo User',
      email: 'test@seniorwell.com',
      password: 'welcome2023', // In a real app, we would NEVER store passwords like this
      displayName: 'Demo User',
      createdAt: new Date().toISOString(),
      preferences: {
        notifications: true,
        newsletter: true
      }
    };
    
    localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify([demoUser]));
    console.log('Created demo user for testing');
  }
});
