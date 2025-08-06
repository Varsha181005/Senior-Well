/**
 * SeniorWell - Health & Wellness for Seniors
 * Health Tips JavaScript
 */

// DOM elements
const tipTitle = document.getElementById('tip-title');
const tipContent = document.getElementById('tip-content');
const prevTipBtn = document.getElementById('previous-tip');
const nextTipBtn = document.getElementById('next-tip');
const saveTipBtn = document.getElementById('save-tip');
const shareTipBtn = document.getElementById('share-tip');

// Health tips data array
// In a real application, this would come from Firebase
let healthTips = [
  {
    id: 1,
    title: "Stay Hydrated for Better Health",
    content: "Dehydration can lead to confusion, weakness, and increased risk of falls. Aim for 8 glasses of water daily, even if you don't feel thirsty. Set a timer as a reminder and keep water within easy reach throughout the day.",
    category: "nutrition",
    icon: "fa-glass-water"
  },
  {
    id: 2,
    title: "Keep Your Mind Active",
    content: "Mental exercise is as important as physical activity. Try puzzles, reading, or learning a new skill to maintain cognitive function. Just 30 minutes of mental stimulation daily can help keep your brain healthy.",
    category: "wellness",
    icon: "fa-brain"
  },
  {
    id: 3,
    title: "Monitor Your Blood Pressure",
    content: "High blood pressure often has no symptoms but can lead to serious health problems. Check your blood pressure regularly and maintain records to share with your doctor during appointments.",
    category: "heart",
    icon: "fa-heart-pulse"
  },
  {
    id: 4,
    title: "Maintain Good Posture",
    content: "Good posture reduces strain on muscles and joints. When sitting, keep your feet flat on the floor, with your knees at a 90-degree angle and your back supported against the chair.",
    category: "exercise",
    icon: "fa-person"
  },
  {
    id: 5,
    title: "Eat Colorful Foods",
    content: "Fruits and vegetables with vibrant colors contain different antioxidants and nutrients. Try to include at least three different colored foods in each meal for balanced nutrition.",
    category: "nutrition",
    icon: "fa-carrot"
  },
  {
    id: 6,
    title: "Practice Balance Exercises",
    content: "Good balance reduces fall risk. Try standing on one foot while holding onto a sturdy chair for 10 seconds, then switch legs. As you improve, try without holding on to the chair.",
    category: "exercise",
    icon: "fa-dumbbell"
  },
  {
    id: 7,
    title: "Get Enough Vitamin D",
    content: "Vitamin D is crucial for bone health and immune function. Spend 15-20 minutes in morning sunlight or discuss supplements with your doctor, especially during winter months.",
    category: "nutrition",
    icon: "fa-sun"
  },
  {
    id: 8,
    title: "Stay Socially Connected",
    content: "Social interaction is vital for emotional well-being. Schedule regular calls with family and friends, join community groups, or participate in senior center activities to maintain connections.",
    category: "wellness",
    icon: "fa-user-group"
  },
  {
    id: 9,
    title: "Practice Deep Breathing",
    content: "Deep breathing reduces stress and improves lung function. Try inhaling slowly through your nose for a count of 4, holding for 2, and exhaling through your mouth for a count of 6.",
    category: "wellness",
    icon: "fa-wind"
  },
  {
    id: 10,
    title: "Review Your Medications Regularly",
    content: "Keep an updated list of all medications, supplements, and vitamins you take. Review this list with your doctor at least twice a year to prevent harmful interactions.",
    category: "safety",
    icon: "fa-pills"
  }
];

// Current tip index
let currentTipIndex = 0;

// Load health tips from Firestore if available
function loadHealthTipsFromFirebase() {
  // Check if Firebase is initialized and user is authenticated
  if (typeof firebase !== 'undefined' && firebase.apps.length) {
    const db = firebase.firestore();
    
    db.collection('healthTips')
      .orderBy('createdAt', 'desc')
      .limit(20)
      .get()
      .then((querySnapshot) => {
        if (!querySnapshot.empty) {
          const tipsFromFirebase = [];
          
          querySnapshot.forEach((doc) => {
            const tipData = doc.data();
            tipsFromFirebase.push({
              id: doc.id,
              title: tipData.title,
              content: tipData.content,
              category: tipData.category,
              icon: tipData.icon || 'fa-heart' // Default icon
            });
          });
          
          // If we got tips from Firebase, use them instead of the default ones
          if (tipsFromFirebase.length > 0) {
            healthTips = tipsFromFirebase;
            
            // Display the first tip
            displayTip(0);
          }
        }
      })
      .catch((error) => {
        console.error("Error loading health tips: ", error);
      });
  }
}

// Display a tip at the given index
function displayTip(index) {
  const tip = healthTips[index];
  
  // Update the tip icon if it exists
  const tipIcon = document.querySelector('.tip-icon i');
  if (tipIcon) {
    tipIcon.className = '';
    tipIcon.classList.add('fas', tip.icon || 'fa-heart');
  }
  
  // Update tip content with animation
  fadeOut(tipTitle, () => {
    tipTitle.textContent = tip.title;
    fadeIn(tipTitle);
  });
  
  fadeOut(tipContent, () => {
    tipContent.textContent = tip.content;
    fadeIn(tipContent);
  });
  
  // Update button states based on position in array
  prevTipBtn.disabled = index === 0;
  nextTipBtn.disabled = index === healthTips.length - 1;
  
  // Save current index
  currentTipIndex = index;
  
  // Store last viewed tip in localStorage for returning visitors
  localStorage.setItem('lastViewedTipIndex', index);
}

// Show previous tip
function showPreviousTip() {
  if (currentTipIndex > 0) {
    displayTip(currentTipIndex - 1);
  }
}

// Show next tip
function showNextTip() {
  if (currentTipIndex < healthTips.length - 1) {
    displayTip(currentTipIndex + 1);
  }
}

// Save tip to user favorites
function saveTip() {
  // Check if user is logged in
  const auth = firebase.auth();
  
  if (auth.currentUser) {
    const db = firebase.firestore();
    const currentTip = healthTips[currentTipIndex];
    
    db.collection('users').doc(auth.currentUser.uid)
      .collection('savedTips').add({
        tipId: currentTip.id,
        title: currentTip.title,
        content: currentTip.content,
        category: currentTip.category,
        savedAt: firebase.firestore.FieldValue.serverTimestamp()
      })
      .then(() => {
        showNotification('Tip saved to your favorites!', 'success');
        
        // Change the save button appearance temporarily
        saveTipBtn.innerHTML = '<i class="fas fa-check"></i>';
        setTimeout(() => {
          saveTipBtn.innerHTML = '<i class="fas fa-bookmark"></i>';
        }, 2000);
      })
      .catch(error => {
        console.error('Error saving tip:', error);
        showNotification('Could not save tip. Please try again.', 'error');
      });
  } else {
    // Show login modal if user is not logged in
    const loginModal = document.getElementById('login-modal');
    if (loginModal) {
      loginModal.classList.add('show');
      showNotification('Please log in to save tips', 'info');
    }
  }
}

// Share tip function
function shareTip() {
  const currentTip = healthTips[currentTipIndex];
  const shareText = `${currentTip.title} - ${currentTip.content}`;
  const shareUrl = window.location.href;
  
  if (navigator.share) {
    // Use Web Share API if available
    navigator.share({
      title: 'SeniorWell Health Tip',
      text: shareText,
      url: shareUrl,
    })
    .then(() => console.log('Shared successfully'))
    .catch(error => console.error('Error sharing:', error));
  } else {
    // Fallback to clipboard copying
    const tempInput = document.createElement('textarea');
    tempInput.value = `${shareText}\n\nCheck out more health tips at: ${shareUrl}`;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    
    showNotification('Tip copied to clipboard! You can now paste it anywhere.', 'success');
  }
}

// Helper functions for animations
function fadeOut(element, callback) {
  element.style.opacity = '1';
  
  (function fade() {
    if ((element.style.opacity -= 0.1) < 0) {
      element.style.display = 'none';
      if (typeof callback === 'function') callback();
    } else {
      requestAnimationFrame(fade);
    }
  })();
}

function fadeIn(element, display) {
  element.style.opacity = '0';
  element.style.display = display || 'block';
  
  (function fade() {
    let val = parseFloat(element.style.opacity);
    if (!((val += 0.1) > 1)) {
      element.style.opacity = val;
      requestAnimationFrame(fade);
    }
  })();
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
  // Try to load tips from Firebase first
  loadHealthTipsFromFirebase();
  
  // If Firebase doesn't load, use the default tips
  setTimeout(() => {
    if (tipTitle.textContent === 'Loading today\'s health tip...') {
      // Check if there's a last viewed tip saved
      const lastViewedIndex = localStorage.getItem('lastViewedTipIndex');
      
      // Generate a "random" tip based on the day of the year if no last viewed tip
      if (lastViewedIndex === null) {
        const now = new Date();
        const dayOfYear = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
        currentTipIndex = dayOfYear % healthTips.length;
      } else {
        currentTipIndex = parseInt(lastViewedIndex, 10);
        
        // Ensure the index is valid if our tip array has changed
        if (currentTipIndex >= healthTips.length) {
          currentTipIndex = 0;
        }
      }
      
      displayTip(currentTipIndex);
    }
  }, 1000);
  
  // Button click handlers
  if (prevTipBtn) prevTipBtn.addEventListener('click', showPreviousTip);
  if (nextTipBtn) nextTipBtn.addEventListener('click', showNextTip);
  if (saveTipBtn) saveTipBtn.addEventListener('click', saveTip);
  if (shareTipBtn) shareTipBtn.addEventListener('click', shareTip);
});

// Function to get a notification if not defined in app.js
function showNotification(message, type) {
  // Check if the function is already defined in app.js
  if (typeof window.showNotification === 'function') {
    window.showNotification(message, type);
    return;
  }
  
  // Simple alert fallback if notification function isn't available
  alert(message);
}
