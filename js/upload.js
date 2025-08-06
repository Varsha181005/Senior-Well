/**
 * SeniorWell - Health & Wellness for Seniors
 * Medical Scan Upload JavaScript
 */

// DOM Elements
const dropzone = document.getElementById('upload-dropzone');
const uploadBtn = document.getElementById('upload-btn');
const fileInput = document.getElementById('file-input');
const uploadsContainer = document.querySelector('.uploads-container');
const noUploadsMessage = document.getElementById('no-uploads-message');

// Supported file types for medical scans
const supportedFileTypes = [
  'image/jpeg', 
  'image/jpg', 
  'image/png', 
  'image/gif', 
  'application/dicom', 
  'application/pdf'
];

// Initialize upload functionality
function initializeUpload() {
  // Check if we have the required elements
  if (!dropzone || !uploadBtn || !fileInput) {
    return;
  }
  
  // Setup event listeners for drag and drop
  setupDragAndDrop();
  
  // Setup click to upload
  setupClickUpload();
  
  // Load existing uploads if user is logged in
  loadUserUploads();
}

// Set up drag and drop functionality
function setupDragAndDrop() {
  // Prevent default drag behaviors
  ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
    dropzone.addEventListener(eventName, preventDefaults, false);
    document.body.addEventListener(eventName, preventDefaults, false);
  });
  
  // Highlight drop zone when dragging over it
  ['dragenter', 'dragover'].forEach(eventName => {
    dropzone.addEventListener(eventName, highlight, false);
  });
  
  // Remove highlight when dragging leaves
  ['dragleave', 'drop'].forEach(eventName => {
    dropzone.addEventListener(eventName, unhighlight, false);
  });
  
  // Handle dropped files
  dropzone.addEventListener('drop', handleDrop, false);
}

// Set up click to upload functionality
function setupClickUpload() {
  uploadBtn.addEventListener('click', () => {
    fileInput.click();
  });
  
  fileInput.addEventListener('change', () => {
    if (fileInput.files.length) {
      handleFiles(fileInput.files);
    }
  });
}

// Load user's previous uploads
function loadUserUploads() {
  // Clear existing uploads
  if (uploadsContainer) {
    uploadsContainer.innerHTML = '';
  }
  
  // First check if we can use the UserData module
  if (typeof UserData !== 'undefined' && typeof UserData.getUploadedScans === 'function') {
    const scans = UserData.getUploadedScans();
    
    if (scans && scans.length > 0) {
      // Hide no uploads message
      if (noUploadsMessage) {
        noUploadsMessage.style.display = 'none';
      }
      
      // Display each upload
      scans.forEach(scan => {
        createUploadItem(scan.id, scan);
      });
      
      return;
    }
  }
  
  // Fallback to original method if UserData module is not available or has no scans
  const currentUser = typeof getCurrentUser === 'function' ? getCurrentUser() : 
                     (typeof firebase !== 'undefined' ? firebase.auth().currentUser : null);
  
  if (currentUser) {
    const userId = currentUser.uid;
    const db = firebase.firestore();
    
    // Hide no uploads message while loading
    if (noUploadsMessage) {
      noUploadsMessage.style.display = 'none';
    }
    
    // Add loading indicator
    if (uploadsContainer) {
      uploadsContainer.innerHTML = '<div class="loading-uploads">Loading your uploads...</div>';
    }
    
    // Get user's uploads from Firestore
    db.collection('users').doc(userId)
      .collection('scans')
      .orderBy('uploadedAt', 'desc')
      .get()
      .then((querySnapshot) => {
        // Clear loading message
        if (uploadsContainer) {
          uploadsContainer.innerHTML = '';
        }
        
        if (querySnapshot.empty) {
          // Show no uploads message if none found
          if (noUploadsMessage) {
            noUploadsMessage.style.display = 'block';
          }
          return;
        }
        
        // Display each upload
        querySnapshot.forEach((doc) => {
          const scanData = doc.data();
          createUploadItem(doc.id, scanData);
        });
      })
      .catch((error) => {
        console.error("Error loading uploads: ", error);
        
        // Show error message
        if (uploadsContainer) {
          uploadsContainer.innerHTML = '<div class="upload-error">Could not load your uploads. Please try again later.</div>';
        }
      });
  } else {
    // User not logged in, show message
    if (noUploadsMessage) {
      noUploadsMessage.innerText = 'Please log in to view your uploaded scans.';
      noUploadsMessage.style.display = 'block';
    }
  }
}

// Prevent default behavior for drag/drop events
function preventDefaults(e) {
  e.preventDefault();
  e.stopPropagation();
}

// Add highlight class to dropzone
function highlight() {
  dropzone.classList.add('active');
}

// Remove highlight class from dropzone
function unhighlight() {
  dropzone.classList.remove('active');
}

// Handle dropped files
function handleDrop(e) {
  const dt = e.dataTransfer;
  const files = dt.files;
  handleFiles(files);
}

// Process the dropped or selected files
function handleFiles(files) {
  // Check if user is logged in using getCurrentUser from app.js if available
  const currentUser = typeof getCurrentUser === 'function' ? getCurrentUser() : 
                     (typeof firebase !== 'undefined' ? firebase.auth().currentUser : null);
  
  if (!currentUser) {
    // Show login modal
    const loginModal = document.getElementById('login-modal');
    if (loginModal) {
      loginModal.classList.add('show');
    }
    
    // Show notification
    if (typeof showNotification === 'function') {
      showNotification('Please log in to upload medical scans', 'info');
    } else {
      alert('Please log in to upload medical scans');
    }
    return;
  }
  
  // Convert FileList to array for easier handling
  const filesArray = Array.from(files);
  
  // Check file types and size
  const validFiles = filesArray.filter(file => {
    // Check file type
    const isValidType = supportedFileTypes.includes(file.type) || file.name.endsWith('.dcm');
    
    // Check file size (limit to 10MB)
    const isValidSize = file.size <= 10 * 1024 * 1024;
    
    if (!isValidType) {
      showNotification(`"${file.name}" is not a supported file type.`, 'error');
    } else if (!isValidSize) {
      showNotification(`"${file.name}" exceeds the 10MB size limit.`, 'error');
    }
    
    return isValidType && isValidSize;
  });
  
  // Upload each valid file
  validFiles.forEach(uploadFile);
}

// Upload a file to Firebase Storage
function uploadFile(file) {
  // Get user ID from getCurrentUser function if available
  const currentUser = typeof getCurrentUser === 'function' ? getCurrentUser() : firebase.auth().currentUser;
  const userId = currentUser.uid;
  
  // Create upload progress element
  const progressElement = createProgressElement(file);
  
  // Check if we can use UserData module
  if (typeof UserData !== 'undefined' && typeof UserData.saveUploadedScan === 'function') {
    // For local storage in UserData, we don't need to upload to Firebase Storage
    // But we'll create a scan object with the file for the UserData module to handle
    const scanData = {
      name: file.name,
      type: file.type,
      size: file.size,
      file: file, // Pass the actual file object
      uploadedAt: new Date().toISOString()
    };
    
    // Show progress animation
    let progress = 0;
    const progressInterval = setInterval(() => {
      progress += 5;
      updateProgressElement(progressElement, progress);
      if (progress >= 100) {
        clearInterval(progressInterval);
        updateProgressElement(progressElement, 100, 'success');
        
        // Save the scan metadata
        UserData.saveUploadedScan(scanData).then(success => {
          if (success) {
            // Show notification
            showNotification(`"${file.name}" uploaded successfully.`, 'success');
            
            // Remove progress element after delay
            setTimeout(() => {
              if (progressElement && progressElement.parentNode) {
                progressElement.remove();
              }
            }, 1000);
          } else {
            updateProgressElement(progressElement, 0, 'error');
            showNotification(`Failed to save "${file.name}". Please try again.`, 'error');
          }
        });
      }
    }, 100);
    
    return;
  }
  
  // Fallback to Firebase Storage if UserData is not available
  // Create a storage reference
  const storage = firebase.storage();
  const storageRef = storage.ref();
  const fileRef = storageRef.child(`users/${userId}/scans/${Date.now()}_${file.name}`);
  
  // Start upload
  const uploadTask = fileRef.put(file);
  
  // Monitor upload progress
  uploadTask.on('state_changed', 
    // Progress function
    (snapshot) => {
      const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
      updateProgressElement(progressElement, progress);
    },
    // Error function
    (error) => {
      console.error("Upload failed:", error);
      
      // Update progress element to show error
      updateProgressElement(progressElement, 0, 'error');
      
      if (typeof showNotification === 'function') {
        showNotification(`Failed to upload "${file.name}". Please try again.`, 'error');
      }
    },
    // Complete function
    () => {
      // Get download URL
      uploadTask.snapshot.ref.getDownloadURL().then((downloadURL) => {
        // Update progress element to show success
        updateProgressElement(progressElement, 100, 'success');
        
        // Get file metadata
        const metadata = {
          name: file.name,
          type: file.type,
          size: file.size,
          url: downloadURL,
          uploadedAt: firebase.firestore.FieldValue.serverTimestamp()
        };
        
        // Store metadata in Firestore
        saveFileMetadata(userId, metadata, progressElement);
      });
    }
  );
}

// Create progress element for upload
function createProgressElement(file) {
  const progressElement = document.createElement('div');
  progressElement.className = 'upload-progress';
  progressElement.innerHTML = `
    <div class="upload-progress-info">
      <div class="upload-file-name">${file.name}</div>
      <div class="upload-file-size">${formatFileSize(file.size)}</div>
    </div>
    <div class="upload-progress-bar-container">
      <div class="upload-progress-bar" style="width: 0%"></div>
    </div>
    <div class="upload-progress-status">Uploading: 0%</div>
  `;
  
  // Add to uploads container
  if (uploadsContainer) {
    // Hide no uploads message
    if (noUploadsMessage) {
      noUploadsMessage.style.display = 'none';
    }
    
    uploadsContainer.prepend(progressElement);
  }
  
  return progressElement;
}

// Update progress element during upload
function updateProgressElement(element, progress, status = 'uploading') {
  const progressBar = element.querySelector('.upload-progress-bar');
  const progressStatus = element.querySelector('.upload-progress-status');
  
  if (progressBar) {
    progressBar.style.width = `${progress}%`;
  }
  
  if (progressStatus) {
    if (status === 'uploading') {
      progressStatus.textContent = `Uploading: ${Math.round(progress)}%`;
    } else if (status === 'success') {
      progressStatus.textContent = 'Upload complete';
      element.classList.add('upload-complete');
    } else if (status === 'error') {
      progressStatus.textContent = 'Upload failed';
      element.classList.add('upload-error');
    }
  }
}

// Save file metadata to Firestore
function saveFileMetadata(userId, metadata, progressElement) {
  const db = firebase.firestore();
  
  db.collection('users').doc(userId)
    .collection('scans')
    .add(metadata)
    .then((docRef) => {
      // Show success notification
      if (typeof showNotification === 'function') {
        showNotification(`"${metadata.name}" uploaded successfully.`, 'success');
      }
      
      // Replace progress element with upload item
      if (progressElement && uploadsContainer) {
        // Add a small delay for better user experience
        setTimeout(() => {
          const index = Array.from(uploadsContainer.children).indexOf(progressElement);
          progressElement.remove();
          
          // Insert the new upload item at the same position
          createUploadItem(docRef.id, metadata, index);
        }, 1000);
      }
    })
    .catch((error) => {
      console.error("Error saving to Firestore:", error);
      
      if (typeof showNotification === 'function') {
        showNotification(`Upload completed but could not save metadata. Please try again.`, 'error');
      }
    });
}

// Create an upload item in the uploads list
function createUploadItem(id, data, index = 0) {
  // Create upload item element
  const uploadItem = document.createElement('div');
  uploadItem.className = 'upload-item';
  uploadItem.setAttribute('data-id', id);
  
  // Format date
  const uploadDate = data.uploadedAt ? new Date(data.uploadedAt.toDate()) : new Date();
  const formattedDate = uploadDate.toLocaleDateString() + ' ' + uploadDate.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
  
  // Set file icon based on type
  let fileIcon = 'fa-file-medical';
  if (data.type === 'image/jpeg' || data.type === 'image/jpg' || data.type === 'image/png' || data.type === 'image/gif') {
    fileIcon = 'fa-file-image';
  } else if (data.type === 'application/pdf') {
    fileIcon = 'fa-file-pdf';
  }
  
  // Create HTML content
  uploadItem.innerHTML = `
    <div class="upload-item-icon">
      <i class="fas ${fileIcon}"></i>
    </div>
    <div class="upload-item-info">
      <div class="upload-item-name">${data.name}</div>
      <div class="upload-item-meta">
        <span>${formatFileSize(data.size)}</span>
        <span>${formattedDate}</span>
      </div>
    </div>
    <div class="upload-item-actions">
      <button class="view-btn" title="View"><i class="fas fa-eye"></i></button>
      <button class="download-btn" title="Download"><i class="fas fa-download"></i></button>
      <button class="delete-btn" title="Delete"><i class="fas fa-trash"></i></button>
    </div>
  `;
  
  // Add to uploads container at specified index
  if (uploadsContainer) {
    if (index === 0 || !uploadsContainer.children.length) {
      uploadsContainer.prepend(uploadItem);
    } else if (index >= uploadsContainer.children.length) {
      uploadsContainer.appendChild(uploadItem);
    } else {
      uploadsContainer.insertBefore(uploadItem, uploadsContainer.children[index]);
    }
    
    // Hide no uploads message
    if (noUploadsMessage) {
      noUploadsMessage.style.display = 'none';
    }
  }
  
  // Add event listeners for actions
  const viewBtn = uploadItem.querySelector('.view-btn');
  const downloadBtn = uploadItem.querySelector('.download-btn');
  const deleteBtn = uploadItem.querySelector('.delete-btn');
  
  if (viewBtn) {
    viewBtn.addEventListener('click', () => viewUpload(id, data));
  }
  
  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => downloadUpload(data));
  }
  
  if (deleteBtn) {
    deleteBtn.addEventListener('click', () => deleteUpload(id, data, uploadItem));
  }
}

// View upload (display in a modal)
function viewUpload(id, data) {
  // Create modal element
  const modal = document.createElement('div');
  modal.className = 'modal upload-modal';
  
  // Determine content based on file type
  let contentHTML;
  
  if (data.type.startsWith('image/')) {
    // Display image directly
    contentHTML = `
      <img src="${data.url}" alt="${data.name}" class="upload-preview-img">
    `;
  } else if (data.type === 'application/pdf') {
    // Embed PDF viewer
    contentHTML = `
      <iframe src="${data.url}" class="upload-preview-iframe" title="${data.name}"></iframe>
    `;
  } else {
    // For other file types (like DICOM), provide download option
    contentHTML = `
      <div class="upload-preview-fallback">
        <i class="fas fa-file-medical fa-4x"></i>
        <p>Preview not available for ${data.type} files.</p>
        <a href="${data.url}" download="${data.name}" class="btn-primary">Download File</a>
      </div>
    `;
  }
  
  // Add modal content
  modal.innerHTML = `
    <div class="modal-content upload-modal-content">
      <span class="close-modal">&times;</span>
      <h2>${data.name}</h2>
      <div class="upload-preview">
        ${contentHTML}
      </div>
      <div class="upload-details">
        <p><strong>File Type:</strong> ${data.type}</p>
        <p><strong>Size:</strong> ${formatFileSize(data.size)}</p>
        <p><strong>Uploaded:</strong> ${data.uploadedAt ? new Date(data.uploadedAt.toDate()).toLocaleString() : 'Unknown'}</p>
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

// Download upload
function downloadUpload(data) {
  // Create a temporary anchor element
  const downloadLink = document.createElement('a');
  downloadLink.href = data.url;
  downloadLink.download = data.name;
  
  // Append to document, click, and remove
  document.body.appendChild(downloadLink);
  downloadLink.click();
  document.body.removeChild(downloadLink);
}

// Delete upload
function deleteUpload(id, data, element) {
  // Ask for confirmation
  if (!confirm(`Are you sure you want to delete "${data.name}"? This cannot be undone.`)) {
    return;
  }
  
  // First try to use UserData module if available
  if (typeof UserData !== 'undefined' && typeof UserData.deleteUploadedScan === 'function') {
    UserData.deleteUploadedScan(id).then(success => {
      if (success) {
        // Remove element from DOM
        if (element) {
          element.remove();
        }
        
        // Show notification
        showNotification(`"${data.name}" deleted successfully.`, 'success');
        
        // If no more uploads, show message
        if (uploadsContainer && !uploadsContainer.querySelector('.upload-item')) {
          if (noUploadsMessage) {
            noUploadsMessage.style.display = 'block';
          }
        }
      } else {
        showNotification(`Error deleting "${data.name}". Please try again.`, 'error');
      }
    });
    return;
  }
  
  // Fallback to Firebase directly if UserData is not available
  // Get user ID
  const currentUser = typeof getCurrentUser === 'function' ? getCurrentUser() : firebase.auth().currentUser;
  const userId = currentUser.uid;
  
  // Reference to Firestore document
  const db = firebase.firestore();
  const docRef = db.collection('users').doc(userId).collection('scans').doc(id);
  
  // Reference to storage file (if URL exists)
  let deletePromises = [docRef.delete()];
  
  if (data.url) {
    const storage = firebase.storage();
    const fileRef = storage.refFromURL(data.url);
    deletePromises.push(fileRef.delete());
  }
  
  // Delete from Storage and Firestore
  Promise.all(deletePromises)
    .then(() => {
      // Remove element from DOM
      if (element) {
        element.remove();
      }
      
      // Show notification
      showNotification(`"${data.name}" deleted successfully.`, 'success');
      
      // If no more uploads, show message
      if (uploadsContainer && !uploadsContainer.querySelector('.upload-item')) {
        if (noUploadsMessage) {
          noUploadsMessage.style.display = 'block';
        }
      }
    })
    .catch(error => {
      console.error("Error deleting upload:", error);
      showNotification(`Error deleting "${data.name}". Please try again.`, 'error');
    });
}

// Format file size in KB, MB, etc.
function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeUpload);

// Listen for login/logout events to refresh uploads
document.addEventListener('userLoggedIn', () => {
  // Delay slightly to ensure UserData has loaded
  setTimeout(loadUserUploads, 500);
});

document.addEventListener('userLoggedOut', () => {
  // Clear uploads when user logs out
  if (uploadsContainer) {
    uploadsContainer.innerHTML = '';
  }
  
  if (noUploadsMessage) {
    noUploadsMessage.innerText = 'Please log in to view your uploaded scans.';
    noUploadsMessage.style.display = 'block';
  }
});

// Listen for uploaded scans updates
document.addEventListener('uploadedScansUpdated', (e) => {
  if (e.detail && e.detail.uploadedScans) {
    // Only refresh UI if we're on the uploads page
    if (uploadsContainer) {
      loadUserUploads();
    }
  }
});

// Add styles for upload elements
const uploadStyles = document.createElement('style');
uploadStyles.textContent = `
  .upload-progress {
    background-color: #f9f9f9;
    border-radius: 8px;
    padding: 15px;
    margin-bottom: 15px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.05);
  }
  
  .upload-progress-info {
    display: flex;
    justify-content: space-between;
    margin-bottom: 10px;
  }
  
  .upload-file-name {
    font-weight: 600;
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  
  .upload-file-size {
    color: #9b9b9b;
    margin-left: 15px;
  }
  
  .upload-progress-bar-container {
    height: 6px;
    background-color: #e5e5e5;
    border-radius: 3px;
    overflow: hidden;
    margin-bottom: 5px;
  }
  
  .upload-progress-bar {
    height: 100%;
    background-color: #2c6baf;
    transition: width 0.3s ease;
  }
  
  .upload-progress-status {
    font-size: 0.8rem;
    color: #9b9b9b;
    text-align: right;
  }
  
  .upload-complete .upload-progress-bar {
    background-color: #4CAF50;
  }
  
  .upload-error .upload-progress-bar {
    background-color: #F44336;
  }
  
  .upload-item {
    display: flex;
    align-items: center;
    background-color: #ffffff;
    border-radius: 8px;
    padding: 15px;
    margin-bottom: 10px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.05);
    transition: transform 0.2s ease;
  }
  
  .upload-item:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  }
  
  .upload-item-icon {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background-color: #edf3fa;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #2c6baf;
    font-size: 1.2rem;
    margin-right: 15px;
  }
  
  .upload-item-info {
    flex: 1;
    overflow: hidden;
  }
  
  .upload-item-name {
    font-weight: 600;
    margin-bottom: 5px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  
  .upload-item-meta {
    display: flex;
    color: #9b9b9b;
    font-size: 0.8rem;
  }
  
  .upload-item-meta span {
    margin-right: 15px;
  }
  
  .upload-item-actions {
    display: flex;
    gap: 10px;
  }
  
  .upload-item-actions button {
    background: none;
    border: none;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #9b9b9b;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  
  .upload-item-actions button:hover {
    background-color: #edf3fa;
    color: #2c6baf;
  }
  
  .upload-item-actions .delete-btn:hover {
    background-color: #ffebee;
    color: #F44336;
  }
  
  .upload-modal-content {
    max-width: 800px;
    max-height: 90vh;
    overflow-y: auto;
  }
  
  .upload-preview {
    max-height: 60vh;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 20px;
  }
  
  .upload-preview-img {
    max-width: 100%;
    max-height: 50vh;
    object-fit: contain;
  }
  
  .upload-preview-iframe {
    width: 100%;
    height: 50vh;
    border: 1px solid #e5e5e5;
  }
  
  .upload-preview-fallback {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 30px;
    color: #9b9b9b;
  }
  
  .upload-preview-fallback i {
    margin-bottom: 15px;
    color: #2c6baf;
  }
  
  .upload-preview-fallback a {
    margin-top: 15px;
  }
  
  .upload-details {
    border-top: 1px solid #e5e5e5;
    padding-top: 15px;
  }
  
  .upload-details p {
    margin-bottom: 5px;
  }
  
  .loading-uploads {
    text-align: center;
    padding: 20px;
    color: #9b9b9b;
  }
  
  .upload-error {
    text-align: center;
    padding: 20px;
    color: #F44336;
  }
`;

document.head.appendChild(uploadStyles);
