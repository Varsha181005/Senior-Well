/**
 * SeniorWell - Health & Wellness for Seniors
 * Articles JavaScript
 */

// DOM Elements
const articlesContainer = document.getElementById('articles-container');
const categoryFilter = document.getElementById('category-filter');
const articleSearch = document.getElementById('article-search');
const searchBtn = document.getElementById('search-btn');

// Sample articles data (in a real app, this would come from Firebase)
const healthArticles = [
  {
    id: 1,
    title: "Understanding Arthritis: Types, Symptoms and Management",
    preview: "Learn about different types of arthritis, common symptoms, and effective management strategies to reduce pain and improve mobility.",
    content: "Arthritis is a common condition that affects millions of seniors worldwide. The two most common types are osteoarthritis and rheumatoid arthritis. Osteoarthritis results from wear and tear on your joints, while rheumatoid arthritis is an autoimmune disorder.\n\nCommon symptoms include joint pain, stiffness, swelling, and decreased range of motion. These symptoms may come and go, and can range from mild to severe.\n\nTo manage arthritis effectively:\n\n1. Stay physically active with low-impact exercises like swimming or walking\n2. Maintain a healthy weight to reduce stress on weight-bearing joints\n3. Use hot and cold therapy to reduce pain and inflammation\n4. Consider physical therapy to improve mobility and strengthen supporting muscles\n5. Discuss medication options with your healthcare provider\n6. Try assistive devices like jar openers or reaching tools\n\nWhile there's no cure for most types of arthritis, these strategies can help you manage symptoms and maintain your quality of life.",
    category: "arthritis",
    image: "https://picsum.photos/id/366/800/500",
    author: "Dr. Sarah Johnson",
    date: "May 5, 2025"
  },
  {
    id: 2,
    title: "Heart-Healthy Eating After 65",
    preview: "Discover the best dietary practices for maintaining a healthy heart in your senior years, including foods to embrace and those to limit.",
    content: "As we age, heart health becomes increasingly important. Fortunately, it's never too late to make dietary changes that benefit your cardiovascular system.\n\nFoods to include regularly:\n\n1. Fatty fish like salmon and mackerel (rich in omega-3 fatty acids)\n2. Berries (packed with antioxidants)\n3. Leafy greens (high in vitamins and minerals)\n4. Whole grains (provide fiber and nutrients)\n5. Nuts and seeds (contain healthy fats)\n6. Legumes (excellent source of plant protein)\n\nFoods to limit:\n\n1. Processed meats like bacon and sausage\n2. Foods high in added sugars\n3. Highly processed snack foods\n4. Foods high in sodium\n5. Full-fat dairy products\n\nPortion control remains important even with healthy foods. Consider using the plate method: fill half your plate with vegetables, a quarter with lean protein, and a quarter with whole grains.\n\nStay hydrated by drinking plenty of water, and limit alcohol consumption to moderate levels (up to one drink per day).\n\nBefore making significant dietary changes, consult with your healthcare provider, especially if you have existing health conditions or take medications that might interact with certain foods.",
    category: "heart",
    image: "https://picsum.photos/id/429/800/500",
    author: "Nutritionist Emma Rodriguez",
    date: "April 28, 2025"
  },
  {
    id: 3,
    title: "Improving Balance to Prevent Falls",
    preview: "Falls are a major health risk for seniors. Learn effective exercises and environmental modifications to improve balance and prevent dangerous falls.",
    content: "Falls represent one of the most significant health risks for seniors, often leading to serious injuries and complications. The good news is that many falls can be prevented with proper balance training and home modifications.\n\nBalance exercises to practice daily:\n\n1. One-leg stands: Hold onto a steady chair and lift one foot off the ground for 10-30 seconds, then switch sides\n2. Heel-to-toe walk: Walk in a straight line, placing your heel directly in front of the toes of your other foot\n3. Tai Chi: Consider joining a class specifically for seniors\n4. Sit-to-stand: Practice standing up from a chair without using your hands\n\nHome modifications to consider:\n\n1. Remove trip hazards like loose rugs and clutter\n2. Install grab bars in bathrooms and near stairs\n3. Ensure adequate lighting throughout your home, especially on staircases\n4. Use non-slip mats in bathtubs and showers\n5. Consider wearing shoes with good support even indoors\n\nAdditional tips:\n- Have your vision and hearing checked regularly\n- Review medications with your doctor, as some can affect balance\n- Use assistive devices like canes or walkers if recommended\n- Stand up slowly after sitting or lying down\n\nCommit to practicing these exercises for at least 15 minutes daily, and you should notice improvements in your balance within a few weeks.",
    category: "exercise",
    image: "https://picsum.photos/id/1060/800/500",
    author: "Physical Therapist Mark Williams",
    date: "April 22, 2025"
  },
  {
    id: 4,
    title: "Managing Diabetes Through Diet and Exercise",
    preview: "Effective diabetes management requires a balanced approach. Discover practical strategies for controlling blood sugar through nutrition and physical activity.",
    content: "Managing diabetes effectively involves understanding how food and exercise affect your blood sugar levels. With proper self-care and regular medical supervision, you can lead a full and active life with diabetes.\n\nDietary recommendations:\n\n1. Focus on consistent carbohydrate intake throughout the day\n2. Choose complex carbohydrates (whole grains, legumes) over simple ones (white bread, sugary drinks)\n3. Include lean protein with each meal to slow glucose absorption\n4. Add healthy fats in moderation\n5. Practice portion control using measuring cups or a food scale\n6. Stay hydrated with water rather than sugary beverages\n\nPhysical activity guidelines:\n\n1. Aim for 150 minutes of moderate-intensity activity weekly\n2. Include both aerobic exercise (walking, swimming) and resistance training\n3. Check blood sugar before, during, and after exercise, especially when starting a new routine\n4. Carry a fast-acting carbohydrate source during exercise in case of low blood sugar\n5. Start slowly and increase intensity gradually\n\nAdditional tips:\n- Monitor blood glucose regularly as directed by your healthcare provider\n- Take medications as prescribed\n- Keep a log of food, activity, and blood sugar readings to identify patterns\n- Learn how stress affects your blood sugar and develop coping strategies\n- Attend regular check-ups with your healthcare team\n\nRemember that diabetes management is highly individual—work with your healthcare team to develop a plan that works for your specific needs.",
    category: "diabetes",
    image: "https://picsum.photos/id/292/800/500",
    author: "Dr. Michael Chen",
    date: "April 15, 2025"
  },
  {
    id: 5,
    title: "Brain Health: Keeping Your Mind Sharp",
    preview: "Cognitive decline isn't inevitable with age. Explore activities and lifestyle choices that can help maintain brain health and cognitive function.",
    content: "Maintaining brain health is just as important as physical health, especially as we age. While some cognitive changes are normal with aging, there are many strategies to keep your mind sharp and potentially reduce the risk of dementia.\n\nMental stimulation:\n\n1. Learn new skills or hobbies—the more challenging, the better\n2. Do puzzles and brain games regularly\n3. Read books, newspapers, and magazines\n4. Take a class or join a discussion group\n5. Learn a new language or musical instrument\n\nPhysical activity benefits the brain by:\n- Increasing blood flow to the brain\n- Reducing inflammation\n- Stimulating growth of new brain cells\n- Reducing stress hormones\n\nAim for at least 30 minutes of moderate exercise most days of the week.\n\nSocial connection is crucial for brain health:\n- Maintain regular contact with friends and family\n- Join clubs or community organizations\n- Volunteer for causes you care about\n- Consider getting a pet for companionship\n\nNutrition for brain health:\n- Follow a Mediterranean-style diet rich in fruits, vegetables, whole grains, and healthy fats\n- Include foods high in antioxidants and omega-3 fatty acids\n- Stay hydrated\n- Limit alcohol consumption\n\nQuality sleep is essential—aim for 7-8 hours nightly and talk to your doctor if you have sleep problems.\n\nFinally, manage chronic conditions like high blood pressure, diabetes, and high cholesterol, as these can impact brain health over time.",
    category: "wellness",
    image: "https://picsum.photos/id/177/800/500",
    author: "Neurologist Dr. Alicia Washington",
    date: "April 8, 2025"
  },
  {
    id: 6,
    title: "Medication Management for Seniors",
    preview: "Taking multiple medications can be challenging. Learn effective strategies to manage your medications safely and avoid potential complications.",
    content: "As we age, many of us find ourselves managing multiple medications for various health conditions. Proper medication management is crucial to ensure effectiveness and avoid potential complications or interactions.\n\nOrganizing your medications:\n\n1. Use a pill organizer with compartments for different times of day and days of the week\n2. Set up a medication schedule and stick to it\n3. Keep a current list of all medications, including over-the-counter drugs and supplements\n4. Use smartphone apps or alarms as reminders\n5. Store medications properly—some need refrigeration, while others should be kept away from moisture\n\nSafety considerations:\n\n1. Never take someone else's medication\n2. Don't stop taking prescribed medication without consulting your doctor\n3. Inform all healthcare providers about all medications you're taking\n4. Ask about potential side effects and interactions\n5. Consider using one pharmacy for all prescriptions\n6. Dispose of expired medications properly\n\nQuestions to ask your healthcare provider or pharmacist:\n- What is this medication for?\n- What are the potential side effects?\n- Should I take it with or without food?\n- What should I do if I miss a dose?\n- Could this interact with my other medications?\n\nConsider scheduling a comprehensive medication review with your pharmacist or doctor at least once a year, or whenever a new medication is added to your regimen.\n\nIf cost is a concern, ask about generic alternatives or patient assistance programs that might help make your medications more affordable.",
    category: "safety",
    image: "https://picsum.photos/id/96/800/500",
    author: "Pharmacist Daniel Lee",
    date: "April 1, 2025"
  },
  {
    id: 7,
    title: "The Importance of Social Connection for Senior Health",
    preview: "Social isolation can negatively impact physical and mental health. Discover the benefits of staying connected and ways to maintain meaningful relationships.",
    content: "Social connection isn't just pleasant—it's essential for health and longevity. Research consistently shows that seniors with strong social ties tend to live longer, healthier lives than those who are isolated.\n\nHealth benefits of social connection include:\n\n1. Lower risks of depression and anxiety\n2. Reduced stress levels\n3. Better cognitive function\n4. Improved immune system function\n5. Lower blood pressure\n6. Reduced risk of developing dementia\n\nBarriers to social connection may include:\n- Loss of friends and family members\n- Retirement from work\n- Limited mobility\n- Hearing loss or other sensory changes\n- Living alone\n- Lack of transportation\n\nStrategies to enhance social connection:\n\n1. Schedule regular calls or video chats with family and friends\n2. Join community organizations, religious groups, or senior centers\n3. Volunteer for causes you care about\n4. Take classes to learn new skills and meet like-minded people\n5. Consider technology tools like social media or video calling apps\n6. Look into senior transportation services if mobility is an issue\n7. Consider moving to a retirement community that offers social activities\n8. Get a pet if appropriate for your lifestyle\n\nEven brief social interactions, like chatting with a cashier or neighbor, can provide psychological benefits. The quality of connections often matters more than quantity—focus on nurturing meaningful relationships with people who support and value you.\n\nIf you're feeling persistently lonely or isolated, consider speaking with a healthcare provider, as they may be able to recommend resources or support groups in your area.",
    category: "wellness",
    image: "https://picsum.photos/id/184/800/500",
    author: "Psychologist Dr. Thomas Greene",
    date: "March 25, 2025"
  },
  {
    id: 8,
    title: "Nutrition Basics for Healthy Aging",
    preview: "Nutritional needs change as we age. Learn about essential nutrients for seniors and practical tips for maintaining a balanced diet on a fixed income.",
    content: "Proper nutrition becomes increasingly important as we age, yet many seniors face challenges including changing nutritional needs, decreased appetite, and sometimes limited budgets.\n\nEssential nutrients for seniors:\n\n1. Protein: Vital for maintaining muscle mass and immune function. Good sources include lean meats, fish, eggs, dairy, beans, and nuts.\n\n2. Calcium and Vitamin D: Crucial for bone health. Sources include fortified milk, yogurt, leafy greens, and fatty fish. Many seniors need supplements, especially those with limited sun exposure.\n\n3. Fiber: Important for digestive health and maintaining healthy blood sugar and cholesterol levels. Found in fruits, vegetables, whole grains, and legumes.\n\n4. B Vitamins: B12 absorption decreases with age. Consider fortified foods or ask your doctor about supplements if you're over 50.\n\n5. Potassium: Helps maintain healthy blood pressure. Good sources include bananas, potatoes, prunes, and oranges.\n\n6. Magnesium: Important for muscle and nerve function. Found in whole grains, nuts, seeds, and leafy greens.\n\n7. Water: Dehydration is common in seniors due to a decreased sense of thirst. Aim for 6-8 glasses daily.\n\nPractical tips for eating well on a fixed income:\n\n1. Plan meals ahead and create shopping lists to avoid impulse purchases\n2. Buy frozen fruits and vegetables, which are nutritious and have a longer shelf life\n3. Purchase generic or store brands rather than name brands\n4. Buy in bulk for non-perishable items when they're on sale\n5. Consider local senior meal programs or food assistance if eligible\n6. Grow herbs or small vegetables if possible\n\nAdditional tips:\n- Eat with others when possible—food tends to be more enjoyable in company\n- Make meals colorful with a variety of fruits and vegetables\n- If appetite is poor, try eating smaller, more frequent meals\n- Use herbs and spices rather than salt to flavor foods\n- Consider a multivitamin specifically formulated for seniors after consulting with your healthcare provider",
    category: "nutrition",
    image: "https://picsum.photos/id/139/800/500",
    author: "Dietitian Jennifer Morris",
    date: "March 18, 2025"
  }
];

// Function to load articles from Firestore
function loadArticlesFromFirebase() {
  // Check if Firebase is initialized
  if (typeof firebase !== 'undefined' && firebase.apps.length) {
    const db = firebase.firestore();
    
    db.collection('articles')
      .orderBy('date', 'desc')
      .get()
      .then((querySnapshot) => {
        if (!querySnapshot.empty) {
          const articlesFromFirebase = [];
          
          querySnapshot.forEach((doc) => {
            const articleData = doc.data();
            articlesFromFirebase.push({
              id: doc.id,
              title: articleData.title,
              preview: articleData.preview,
              content: articleData.content,
              category: articleData.category,
              image: articleData.image,
              author: articleData.author,
              date: articleData.date
            });
          });
          
          // If we got articles from Firebase, display them
          if (articlesFromFirebase.length > 0) {
            displayArticles(articlesFromFirebase);
            return;
          }
        }
        
        // If no articles from Firebase, display sample articles
        displayArticles(healthArticles);
      })
      .catch((error) => {
        console.error("Error loading articles: ", error);
        // Fallback to sample articles
        displayArticles(healthArticles);
      });
  } else {
    // If Firebase isn't available, use sample articles
    displayArticles(healthArticles);
  }
}

// Function to display articles
function displayArticles(articles, category = 'all') {
  // Clear the container
  articlesContainer.innerHTML = '';
  
  // Filter articles by category if needed
  const filteredArticles = category === 'all' 
    ? articles 
    : articles.filter(article => article.category === category);
  
  // Check if there are articles to display
  if (filteredArticles.length === 0) {
    articlesContainer.innerHTML = `
      <div class="no-results">
        <p>No articles found in this category. Please try another category or check back later.</p>
      </div>
    `;
    return;
  }
  
  // Create and append article cards
  filteredArticles.forEach(article => {
    const articleCard = document.createElement('div');
    articleCard.className = 'article-card';
    articleCard.setAttribute('data-id', article.id);
    
    // Format the article date
    const formattedDate = formatDate(article.date);
    
    // Create article HTML
    articleCard.innerHTML = `
      <img src="${article.image}" alt="${article.title}" class="article-img">
      <div class="article-content">
        <span class="article-category">${capitalizeFirstLetter(article.category)}</span>
        <div class="article-meta">
          <span>${article.author}</span>
          <span>${formattedDate}</span>
        </div>
        <h3 class="article-title">${article.title}</h3>
        <p class="article-preview">${article.preview}</p>
        <a href="#" class="article-link" data-id="${article.id}">Read More <i class="fas fa-arrow-right"></i></a>
      </div>
    `;
    
    articlesContainer.appendChild(articleCard);
    
    // Add click event to the "Read More" link
    const readMoreLink = articleCard.querySelector('.article-link');
    readMoreLink.addEventListener('click', function(e) {
      e.preventDefault();
      const articleId = this.getAttribute('data-id');
      openArticleModal(articleId, articles);
    });
  });
}

// Function to create and open an article modal
function openArticleModal(articleId, articles) {
  // Find the article by ID
  const article = articles.find(a => a.id == articleId);
  
  if (!article) {
    console.error('Article not found');
    return;
  }
  
  // Format the date
  const formattedDate = formatDate(article.date);
  
  // Create modal element
  const modal = document.createElement('div');
  modal.className = 'modal article-modal';
  modal.innerHTML = `
    <div class="modal-content article-modal-content">
      <span class="close-modal">&times;</span>
      <div class="article-header">
        <img src="${article.image}" alt="${article.title}" class="article-full-img">
        <div class="article-header-content">
          <span class="article-category">${capitalizeFirstLetter(article.category)}</span>
          <h2>${article.title}</h2>
          <div class="article-meta">
            <span><i class="fas fa-user"></i> ${article.author}</span>
            <span><i class="fas fa-calendar"></i> ${formattedDate}</span>
          </div>
        </div>
      </div>
      <div class="article-full-content">
        ${formatArticleContent(article.content)}
      </div>
      <div class="article-actions">
        <button class="btn-secondary share-article"><i class="fas fa-share-alt"></i> Share</button>
        <button class="btn-secondary save-article"><i class="fas fa-bookmark"></i> Save</button>
      </div>
    </div>
  `;
  
  // Add modal to the DOM
  document.body.appendChild(modal);
  
  // Show the modal (with slight delay to allow for animation)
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
  
  // Share article functionality
  const shareBtn = modal.querySelector('.share-article');
  shareBtn.addEventListener('click', () => {
    const shareText = `${article.title} - ${article.preview}`;
    const shareUrl = window.location.href;
    
    if (navigator.share) {
      // Use Web Share API if available
      navigator.share({
        title: article.title,
        text: article.preview,
        url: shareUrl,
      })
      .then(() => console.log('Shared successfully'))
      .catch(error => console.error('Error sharing:', error));
    } else {
      // Fallback to clipboard copying
      const tempInput = document.createElement('textarea');
      tempInput.value = `${shareText}\n\nRead more at: ${shareUrl}`;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
      
      // Show notification if the function exists
      if (typeof showNotification === 'function') {
        showNotification('Article link copied to clipboard!', 'success');
      } else {
        alert('Article link copied to clipboard!');
      }
    }
  });
  
  // Save article functionality
  const saveBtn = modal.querySelector('.save-article');
  saveBtn.setAttribute('data-article-id', article.id);
  
  // Check if article is already saved (if UserData module is available)
  if (typeof UserData !== 'undefined' && typeof UserData.isArticleSaved === 'function') {
    if (UserData.isArticleSaved(article.id)) {
      saveBtn.innerHTML = '<i class="fas fa-check"></i> Saved';
      saveBtn.classList.add('saved');
    }
  }
  
  saveBtn.addEventListener('click', () => {
    // Check if user is logged in using the getCurrentUser function from app.js
    const currentUser = typeof getCurrentUser === 'function' ? getCurrentUser() : null;
    
    if (currentUser) {
      // Use UserData module if available
      if (typeof UserData !== 'undefined' && typeof UserData.saveArticle === 'function') {
        // If article is already saved, unsave it
        if (saveBtn.classList.contains('saved')) {
          UserData.unsaveArticle(article.id).then(success => {
            if (success) {
              saveBtn.innerHTML = '<i class="fas fa-bookmark"></i> Save';
              saveBtn.classList.remove('saved');
              showNotification('Article removed from your reading list', 'success');
            }
          });
        } else {
          // Save the article
          UserData.saveArticle(article).then(success => {
            if (success) {
              saveBtn.innerHTML = '<i class="fas fa-check"></i> Saved';
              saveBtn.classList.add('saved');
              showNotification('Article saved to your reading list!', 'success');
            }
          });
        }
      } else {
        // Fallback to Firebase directly if UserData module is not available
        const db = firebase.firestore();
        
        db.collection('users').doc(currentUser.uid)
          .collection('savedArticles').add({
            articleId: article.id,
            title: article.title,
            preview: article.preview,
            category: article.category,
            savedAt: firebase.firestore.FieldValue.serverTimestamp()
          })
          .then(() => {
            showNotification('Article saved to your reading list!', 'success');
            saveBtn.innerHTML = '<i class="fas fa-check"></i> Saved';
            saveBtn.classList.add('saved');
          })
          .catch(error => {
            console.error('Error saving article:', error);
            showNotification('Could not save article. Please try again.', 'error');
          });
      }
    } else {
      // Show login modal if user is not logged in
      const loginModal = document.getElementById('login-modal');
      if (loginModal) {
        modal.classList.remove('show');
        // Remove article modal after animation
        setTimeout(() => {
          modal.remove();
          loginModal.classList.add('show');
        }, 300);
        
        showNotification('Please log in to save articles', 'info');
      }
    }
  });
  
  // Add CSS for the article modal
  const modalStyles = document.createElement('style');
  modalStyles.textContent = `
    .article-modal-content {
      max-width: 800px;
      max-height: 90vh;
      overflow-y: auto;
      padding: 0;
    }
    
    .article-header {
      position: relative;
    }
    
    .article-full-img {
      width: 100%;
      height: 300px;
      object-fit: cover;
    }
    
    .article-header-content {
      padding: 1.5rem;
      background-color: #fff;
    }
    
    .article-full-content {
      padding: 0 1.5rem 1.5rem;
      line-height: 1.8;
    }
    
    .article-full-content p {
      margin-bottom: 1rem;
    }
    
    .article-actions {
      display: flex;
      justify-content: space-between;
      padding: 1rem 1.5rem;
      border-top: 1px solid #e5e5e5;
    }
    
    .article-actions button {
      flex: 1;
      margin: 0 0.5rem;
    }
    
    @media (max-width: 768px) {
      .article-full-img {
        height: 200px;
      }
    }
  `;
  
  document.head.appendChild(modalStyles);
}

// Function to format article content (converting newlines to paragraphs)
function formatArticleContent(content) {
  // Split content by double newlines to create paragraphs
  const paragraphs = content.split('\n\n');
  
  // Process each paragraph
  const formattedContent = paragraphs.map(paragraph => {
    // Check if paragraph is a list item (starts with number and period)
    if (/^\d+\.\s/.test(paragraph)) {
      // This looks like a numbered list item
      return `<p>${paragraph}</p>`;
    }
    
    // Check if paragraph contains single newlines (for lists)
    if (paragraph.includes('\n')) {
      const lines = paragraph.split('\n');
      
      // Check if these are list items (start with - or *)
      if (lines.every(line => line.trim().startsWith('-') || line.trim().startsWith('*'))) {
        // Convert to unordered list
        const listItems = lines.map(line => `<li>${line.trim().substring(1).trim()}</li>`).join('');
        return `<ul>${listItems}</ul>`;
      } else if (lines.every(line => /^\d+\.\s/.test(line.trim()))) {
        // Convert to ordered list
        const listItems = lines.map(line => `<li>${line.trim().substring(line.indexOf('.')+1).trim()}</li>`).join('');
        return `<ol>${listItems}</ol>`;
      } else {
        // Just convert each line to its own paragraph
        return lines.map(line => `<p>${line}</p>`).join('');
      }
    }
    
    // Regular paragraph
    return `<p>${paragraph}</p>`;
  });
  
  return formattedContent.join('');
}

// Function to format the date
function formatDate(dateString) {
  // If it's already in a readable format, return as is
  if (dateString.includes(' ')) {
    return dateString;
  }
  
  // Otherwise, assume ISO format and convert
  const date = new Date(dateString);
  
  // Check if date is valid
  if (isNaN(date.getTime())) {
    return dateString;
  }
  
  // Format options
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
}

// Capitalize the first letter of a string
function capitalizeFirstLetter(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

// Filter articles by category
function filterArticlesByCategory() {
  const selectedCategory = categoryFilter.value;
  displayArticles(healthArticles, selectedCategory);
}

// Search articles
function searchArticles() {
  const searchTerm = articleSearch.value.toLowerCase().trim();
  
  if (searchTerm === '') {
    // If search is empty, reset to all articles
    const selectedCategory = categoryFilter.value;
    displayArticles(healthArticles, selectedCategory);
    return;
  }
  
  // Search in title and content
  const searchResults = healthArticles.filter(article => {
    return article.title.toLowerCase().includes(searchTerm) || 
           article.content.toLowerCase().includes(searchTerm) ||
           article.preview.toLowerCase().includes(searchTerm);
  });
  
  displayArticles(searchResults);
}

// Initialize articles section
document.addEventListener('DOMContentLoaded', () => {
  // Load articles
  loadArticlesFromFirebase();
  
  // Add event listeners for filtering and search
  if (categoryFilter) {
    categoryFilter.addEventListener('change', filterArticlesByCategory);
  }
  
  if (searchBtn) {
    searchBtn.addEventListener('click', searchArticles);
  }
  
  if (articleSearch) {
    articleSearch.addEventListener('keyup', function(event) {
      if (event.key === 'Enter') {
        searchArticles();
      }
    });
  }
});
