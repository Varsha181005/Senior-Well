/**
 * SeniorWell - Health & Wellness for Seniors
 * User Data Management JavaScript
 */

// Initialize module
const UserData = (function() {
  // Constants for localStorage
  const STORAGE_SAVED_ARTICLES_KEY = 'seniorwell_saved_articles';
  const STORAGE_UPLOADED_SCANS_KEY = 'seniorwell_uploaded_scans';
  
  // In-memory storage
  let savedArticles = [];
  let uploadedScans = [];
  let currentUserId = null;
  
  // Initialize the module
  function init() {
    // Check if user is logged in
    document.addEventListener('userLoggedIn', function(e) {
      currentUserId = e.detail.uid;
      loadUserData();
    });
    
    document.addEventListener('userLoggedOut', function() {
      // Clear user data on logout
      currentUserId = null;
      savedArticles = [];
      uploadedScans = [];
      updateSavedArticlesUI();
      updateUploadedScansUI();
    });
    
    // Initial load if user is already logged in
    if (typeof getCurrentUser === 'function') {
      const user = getCurrentUser();
      if (user) {
        currentUserId = user.uid;
        loadUserData();
      }
    }
  }
  
  // Load user data from localStorage or Firebase
  function loadUserData() {
    if (!currentUserId) return;
    
    // Try to load from Firebase first
    if (typeof firebase !== 'undefined' && firebase.apps.length) {
      const db = firebase.firestore();
      
      // Load saved articles
      db.collection('users').doc(currentUserId)
        .collection('savedArticles')
        .get()
        .then(snapshot => {
          if (!snapshot.empty) {
            savedArticles = snapshot.docs.map(doc => ({
              id: doc.id,
              ...doc.data()
            }));
            updateSavedArticlesUI();
          } else {
            // If no articles in Firebase, try localStorage
            loadSavedArticlesFromLocalStorage();
          }
        })
        .catch(error => {
          console.error('Error loading saved articles:', error);
          loadSavedArticlesFromLocalStorage();
        });
      
      // Load uploaded scans
      db.collection('users').doc(currentUserId)
        .collection('uploadedScans')
        .get()
        .then(snapshot => {
          if (!snapshot.empty) {
            uploadedScans = snapshot.docs.map(doc => ({
              id: doc.id,
              ...doc.data()
            }));
            updateUploadedScansUI();
          } else {
            // If no scans in Firebase, try localStorage
            loadUploadedScansFromLocalStorage();
          }
        })
        .catch(error => {
          console.error('Error loading uploaded scans:', error);
          loadUploadedScansFromLocalStorage();
        });
    } else {
      // If Firebase isn't available, use localStorage
      loadSavedArticlesFromLocalStorage();
      loadUploadedScansFromLocalStorage();
    }
  }
  
  // Load saved articles from localStorage
  function loadSavedArticlesFromLocalStorage() {
    const storageKey = `${STORAGE_SAVED_ARTICLES_KEY}_${currentUserId}`;
    const savedArticlesJson = localStorage.getItem(storageKey);
    
    if (savedArticlesJson) {
      try {
        savedArticles = JSON.parse(savedArticlesJson);
        updateSavedArticlesUI();
      } catch (error) {
        console.error('Error parsing saved articles:', error);
        savedArticles = [];
      }
    } else {
      savedArticles = [];
    }
  }
  
  // Load uploaded scans from localStorage
  function loadUploadedScansFromLocalStorage() {
    const storageKey = `${STORAGE_UPLOADED_SCANS_KEY}_${currentUserId}`;
    const uploadedScansJson = localStorage.getItem(storageKey);
    
    if (uploadedScansJson) {
      try {
        uploadedScans = JSON.parse(uploadedScansJson);
        updateUploadedScansUI();
      } catch (error) {
        console.error('Error parsing uploaded scans:', error);
        uploadedScans = [];
      }
    } else {
      uploadedScans = [];
    }
  }
  
  // Save articles to storage
  function saveArticle(article) {
    if (!currentUserId) {
      showLoginPrompt();
      return false;
    }
    
    // Check if article is already saved
    if (isArticleSaved(article.id)) {
      return true;
    }
    
    const articleData = {
      articleId: article.id,
      title: article.title,
      preview: article.preview,
      category: article.category,
      image: article.image,
      savedAt: new Date().toISOString()
    };
    
    // Try to save to Firebase first
    if (typeof firebase !== 'undefined' && firebase.apps.length) {
      const db = firebase.firestore();
      
      return db.collection('users').doc(currentUserId)
        .collection('savedArticles')
        .add(articleData)
        .then(docRef => {
          // Add the article to local array with the document ID
          savedArticles.push({
            id: docRef.id,
            ...articleData
          });
          updateSavedArticlesUI();
          saveSavedArticlesToLocalStorage();
          return true;
        })
        .catch(error => {
          console.error('Error saving article to Firebase:', error);
          // Fallback to localStorage only
          savedArticles.push({
            id: 'local_' + Date.now(),
            ...articleData
          });
          updateSavedArticlesUI();
          saveSavedArticlesToLocalStorage();
          return true;
        });
    } else {
      // If Firebase isn't available, use localStorage
      savedArticles.push({
        id: 'local_' + Date.now(),
        ...articleData
      });
      updateSavedArticlesUI();
      saveSavedArticlesToLocalStorage();
      return true;
    }
  }
  
  // Remove saved article
  function unsaveArticle(articleId) {
    if (!currentUserId) return false;
    
    // Find the saved article by its article ID
    const savedArticle = savedArticles.find(article => article.articleId == articleId);
    if (!savedArticle) return false;
    
    // Try to remove from Firebase first
    if (typeof firebase !== 'undefined' && firebase.apps.length) {
      const db = firebase.firestore();
      
      return db.collection('users').doc(currentUserId)
        .collection('savedArticles')
        .doc(savedArticle.id)
        .delete()
        .then(() => {
          // Remove from local array
          savedArticles = savedArticles.filter(article => article.articleId != articleId);
          updateSavedArticlesUI();
          saveSavedArticlesToLocalStorage();
          return true;
        })
        .catch(error => {
          console.error('Error removing article from Firebase:', error);
          // Fallback to local removal only
          savedArticles = savedArticles.filter(article => article.articleId != articleId);
          updateSavedArticlesUI();
          saveSavedArticlesToLocalStorage();
          return true;
        });
    } else {
      // If Firebase isn't available, use localStorage
      savedArticles = savedArticles.filter(article => article.articleId != articleId);
      updateSavedArticlesUI();
      saveSavedArticlesToLocalStorage();
      return true;
    }
  }
  
  // Save articles to localStorage
  function saveSavedArticlesToLocalStorage() {
    if (!currentUserId) return;
    
    const storageKey = `${STORAGE_SAVED_ARTICLES_KEY}_${currentUserId}`;
    localStorage.setItem(storageKey, JSON.stringify(savedArticles));
  }
  
  // Check if an article is saved
  function isArticleSaved(articleId) {
    return savedArticles.some(article => article.articleId == articleId);
  }
  
  // Save uploaded scan
  function saveUploadedScan(scan) {
    if (!currentUserId) {
      showLoginPrompt();
      return false;
    }
    
    const scanData = {
      ...scan,
      uploadedAt: new Date().toISOString()
    };
    
    // Try to save to Firebase first
    if (typeof firebase !== 'undefined' && firebase.apps.length) {
      const db = firebase.firestore();
      const storage = firebase.storage();
      
      // If the scan has a file, upload to Firebase Storage
      if (scan.file) {
        const fileRef = storage.ref().child(`users/${currentUserId}/scans/${Date.now()}_${scan.name}`);
        
        return fileRef.put(scan.file)
          .then(snapshot => snapshot.ref.getDownloadURL())
          .then(downloadURL => {
            const scanWithUrl = {
              ...scanData,
              url: downloadURL,
              file: null // Don't store the file object
            };
            
            return db.collection('users').doc(currentUserId)
              .collection('uploadedScans')
              .add(scanWithUrl)
              .then(docRef => {
                // Add the scan to local array with the document ID
                uploadedScans.push({
                  id: docRef.id,
                  ...scanWithUrl
                });
                updateUploadedScansUI();
                saveUploadedScansToLocalStorage();
                return true;
              });
          })
          .catch(error => {
            console.error('Error uploading scan to Firebase:', error);
            // Fallback to localStorage only (with object URL)
            const scanWithObjectUrl = {
              ...scanData,
              objectUrl: URL.createObjectURL(scan.file),
              file: null // Don't store the file object
            };
            uploadedScans.push({
              id: 'local_' + Date.now(),
              ...scanWithObjectUrl
            });
            updateUploadedScansUI();
            saveUploadedScansToLocalStorage();
            return true;
          });
      } else {
        // If no file, just save the metadata
        return db.collection('users').doc(currentUserId)
          .collection('uploadedScans')
          .add(scanData)
          .then(docRef => {
            // Add the scan to local array with the document ID
            uploadedScans.push({
              id: docRef.id,
              ...scanData
            });
            updateUploadedScansUI();
            saveUploadedScansToLocalStorage();
            return true;
          })
          .catch(error => {
            console.error('Error saving scan to Firebase:', error);
            // Fallback to localStorage only
            uploadedScans.push({
              id: 'local_' + Date.now(),
              ...scanData
            });
            updateUploadedScansUI();
            saveUploadedScansToLocalStorage();
            return true;
          });
      }
    } else {
      // If Firebase isn't available, use localStorage
      // Create an object URL for the file if available
      const scanToSave = {...scanData};
      
      if (scan.file) {
        scanToSave.objectUrl = URL.createObjectURL(scan.file);
        scanToSave.file = null; // Don't store the file object
      }
      
      uploadedScans.push({
        id: 'local_' + Date.now(),
        ...scanToSave
      });
      updateUploadedScansUI();
      saveUploadedScansToLocalStorage();
      return true;
    }
  }
  
  // Remove uploaded scan
  function deleteUploadedScan(scanId) {
    if (!currentUserId) return false;
    
    // Find the scan by ID
    const scan = uploadedScans.find(s => s.id === scanId);
    if (!scan) return false;
    
    // Try to remove from Firebase first
    if (typeof firebase !== 'undefined' && firebase.apps.length) {
      const db = firebase.firestore();
      const storage = firebase.storage();
      
      // If the scan has a URL from Firebase Storage, delete that too
      const deletePromises = [
        db.collection('users').doc(currentUserId)
          .collection('uploadedScans')
          .doc(scanId)
          .delete()
      ];
      
      if (scan.url && scan.url.includes('firebasestorage')) {
        deletePromises.push(
          storage.refFromURL(scan.url).delete()
            .catch(error => console.error('Error deleting file from storage:', error))
        );
      }
      
      return Promise.all(deletePromises)
        .then(() => {
          // Remove from local array
          uploadedScans = uploadedScans.filter(s => s.id !== scanId);
          updateUploadedScansUI();
          saveUploadedScansToLocalStorage();
          return true;
        })
        .catch(error => {
          console.error('Error removing scan from Firebase:', error);
          // Fallback to local removal only
          uploadedScans = uploadedScans.filter(s => s.id !== scanId);
          updateUploadedScansUI();
          saveUploadedScansToLocalStorage();
          return true;
        });
    } else {
      // If Firebase isn't available, use localStorage
      // Revoke object URL if it exists
      if (scan.objectUrl) {
        URL.revokeObjectURL(scan.objectUrl);
      }
      
      uploadedScans = uploadedScans.filter(s => s.id !== scanId);
      updateUploadedScansUI();
      saveUploadedScansToLocalStorage();
      return true;
    }
  }
  
  // Save uploaded scans to localStorage
  function saveUploadedScansToLocalStorage() {
    if (!currentUserId) return;
    
    const storageKey = `${STORAGE_UPLOADED_SCANS_KEY}_${currentUserId}`;
    localStorage.setItem(storageKey, JSON.stringify(uploadedScans));
  }
  
  // Show login prompt when user tries to save without being logged in
  function showLoginPrompt() {
    const loginModal = document.getElementById('login-modal');
    if (loginModal) {
      loginModal.classList.add('show');
      
      if (typeof showNotification === 'function') {
        showNotification('Please log in to save articles or upload scans', 'info');
      } else {
        alert('Please log in to save articles or upload scans');
      }
    }
  }
  
  // Update UI to reflect saved articles
  function updateSavedArticlesUI() {
    // Update article save buttons if they exist
    document.querySelectorAll('.save-article').forEach(button => {
      const articleId = button.getAttribute('data-article-id');
      if (articleId && isArticleSaved(articleId)) {
        button.innerHTML = '<i class="fas fa-check"></i> Saved';
        button.classList.add('saved');
      } else {
        button.innerHTML = '<i class="fas fa-bookmark"></i> Save';
        button.classList.remove('saved');
      }
    });
    
    // Update saved articles list if it exists
    const savedArticlesList = document.getElementById('saved-articles-list');
    if (savedArticlesList) {
      if (savedArticles.length === 0) {
        savedArticlesList.innerHTML = '<p class="no-items-message">You haven\'t saved any articles yet.</p>';
      } else {
        savedArticlesList.innerHTML = '';
        
        savedArticles.forEach(article => {
          const articleItem = document.createElement('div');
          articleItem.className = 'saved-article-item';
          articleItem.innerHTML = `
            <h4>${article.title}</h4>
            <p>${article.preview}</p>
            <div class="saved-article-actions">
              <button class="btn-text view-saved-article" data-article-id="${article.articleId}">
                <i class="fas fa-eye"></i> View
              </button>
              <button class="btn-text remove-saved-article" data-article-id="${article.articleId}">
                <i class="fas fa-trash"></i> Remove
              </button>
            </div>
          `;
          
          savedArticlesList.appendChild(articleItem);
        });
        
        // Add event listeners to buttons
        savedArticlesList.querySelectorAll('.view-saved-article').forEach(button => {
          button.addEventListener('click', function() {
            const articleId = this.getAttribute('data-article-id');
            // This will need to call the openArticleModal function from articles.js
            if (typeof openArticleModal === 'function') {
              openArticleModal(articleId, healthArticles || []);
            }
          });
        });
        
        savedArticlesList.querySelectorAll('.remove-saved-article').forEach(button => {
          button.addEventListener('click', function() {
            const articleId = this.getAttribute('data-article-id');
            unsaveArticle(articleId);
          });
        });
      }
    }
    
    // Dispatch event for other components to react
    document.dispatchEvent(new CustomEvent('savedArticlesUpdated', {
      detail: { savedArticles }
    }));
  }
  
  // Update UI to reflect uploaded scans
  function updateUploadedScansUI() {
    const uploadsContainer = document.querySelector('.uploads-container');
    if (!uploadsContainer) return;
    
    const noUploadsMessage = document.getElementById('no-uploads-message');
    
    if (uploadedScans.length === 0) {
      if (noUploadsMessage) {
        noUploadsMessage.style.display = 'block';
      }
      
      // Remove any existing upload items
      uploadsContainer.querySelectorAll('.upload-item').forEach(item => {
        item.remove();
      });
    } else {
      if (noUploadsMessage) {
        noUploadsMessage.style.display = 'none';
      }
      
      // Remove any existing upload items
      uploadsContainer.querySelectorAll('.upload-item').forEach(item => {
        item.remove();
      });
      
      // Add uploaded scans
      uploadedScans.forEach(scan => {
        const uploadItem = document.createElement('div');
        uploadItem.className = 'upload-item';
        uploadItem.setAttribute('data-id', scan.id);
        
        // Create thumbnail image source
        let thumbnailSrc = 'assets/icons/file-icon.svg'; // Default icon
        
        if (scan.type && scan.type.startsWith('image/')) {
          // If it's an image and we have a URL or object URL
          if (scan.url) {
            thumbnailSrc = scan.url;
          } else if (scan.objectUrl) {
            thumbnailSrc = scan.objectUrl;
          }
        } else if (scan.type === 'application/pdf') {
          thumbnailSrc = 'assets/icons/pdf-icon.svg';
        } else if (scan.type === 'application/dicom') {
          thumbnailSrc = 'assets/icons/dicom-icon.svg';
        }
        
        // Format date
        const uploadDate = new Date(scan.uploadedAt);
        const formattedDate = uploadDate.toLocaleDateString();
        
        uploadItem.innerHTML = `
          <div class="upload-thumbnail">
            <img src="${thumbnailSrc}" alt="${scan.name}" class="thumbnail-img">
          </div>
          <div class="upload-info">
            <h4>${scan.name}</h4>
            <div class="upload-meta">
              <span><i class="fas fa-calendar-alt"></i> ${formattedDate}</span>
              <span><i class="fas fa-file"></i> ${formatFileSize(scan.size)}</span>
            </div>
          </div>
          <div class="upload-actions">
            <button class="view-upload" title="View"><i class="fas fa-eye"></i></button>
            <button class="delete-upload" title="Delete"><i class="fas fa-trash"></i></button>
          </div>
        `;
        
        uploadsContainer.appendChild(uploadItem);
        
        // Add event listeners
        uploadItem.querySelector('.view-upload').addEventListener('click', function() {
          viewUploadedScan(scan);
        });
        
        uploadItem.querySelector('.delete-upload').addEventListener('click', function() {
          deleteUploadedScan(scan.id);
        });
      });
    }
    
    // Dispatch event for other components to react
    document.dispatchEvent(new CustomEvent('uploadedScansUpdated', {
      detail: { uploadedScans }
    }));
  }
  
  // View uploaded scan
  function viewUploadedScan(scan) {
    // Determine what to do based on scan type
    if (scan.type && scan.type.startsWith('image/')) {
      // For images, open in a modal
      openImageModal(scan);
    } else if (scan.url || scan.objectUrl) {
      // For other files with a URL, open in a new tab
      window.open(scan.url || scan.objectUrl, '_blank');
    } else {
      // No URL available
      if (typeof showNotification === 'function') {
        showNotification('Cannot view this file', 'error');
      } else {
        alert('Cannot view this file');
      }
    }
  }
  
  // Open image modal for viewing scans
  function openImageModal(scan) {
    // Create modal element
    const modal = document.createElement('div');
    modal.className = 'modal image-modal';
    modal.innerHTML = `
      <div class="modal-content image-modal-content">
        <span class="close-modal">&times;</span>
        <h3>${scan.name}</h3>
        <div class="image-container">
          <img src="${scan.url || scan.objectUrl}" alt="${scan.name}" class="full-image">
        </div>
      </div>
    `;
    
    // Add modal to the DOM
    document.body.appendChild(modal);
    
    // Show the modal
    setTimeout(() => {
      modal.classList.add('show');
    }, 10);
    
    // Close button functionality
    const closeBtn = modal.querySelector('.close-modal');
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('show');
      // Remove from DOM after animation
      setTimeout(() => {
        modal.remove();
      }, 300);
    });
    
    // Close when clicking outside the modal content
    modal.addEventListener('click', e => {
      if (e.target === modal) {
        modal.classList.remove('show');
        // Remove from DOM after animation
        setTimeout(() => {
          modal.remove();
        }, 300);
      }
    });
  }
  
  // Helper function to format file size
  function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }
  
  // Public API
  return {
    init,
    saveArticle,
    unsaveArticle,
    isArticleSaved,
    saveUploadedScan,
    deleteUploadedScan,
    getSavedArticles: () => savedArticles,
    getUploadedScans: () => uploadedScans
  };
})();

// Initialize the module
document.addEventListener('DOMContentLoaded', UserData.init);
