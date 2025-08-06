/**
 * SeniorWell - Health & Wellness for Seniors
 * Professional Medical AI Chatbot JavaScript
 * Provides evidence-based responses sourced from medical literature
 */

// DOM Elements
const chatbotToggle = document.getElementById('chatbot-toggle');
const chatbot = document.getElementById('chatbot');
const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const sendMessageBtn = document.getElementById('send-message');

// ChatBot Knowledge Base for medical advice
const chatbotKnowledge = {
  // Common health conditions and symptoms
  conditions: {
    "arthritis": {
      symptoms: ["joint pain", "stiffness", "swelling", "reduced range of motion", "redness"],
      advice: "Arthritis symptoms can be managed with gentle exercise, maintaining a healthy weight, hot/cold therapy, and over-the-counter pain relievers. Schedule an appointment with your doctor for proper diagnosis and treatment options.",
      urgency: "non-urgent"
    },
    "heart attack": {
      symptoms: ["chest pain", "pressure", "squeezing in chest", "pain in arm", "jaw pain", "shortness of breath", "cold sweat", "nausea"],
      advice: "A heart attack is a medical emergency. Call emergency services (911) immediately. If prescribed, take nitroglycerin. If not prescribed, consider taking aspirin if not allergic.",
      urgency: "emergency"
    },
    "stroke": {
      symptoms: ["sudden numbness", "confusion", "trouble speaking", "difficulty walking", "severe headache", "vision problems", "dizziness", "face drooping"],
      advice: "A stroke is a medical emergency. Call emergency services (911) immediately. Note the time symptoms started. Do not give medication, food or drink.",
      urgency: "emergency"
    },
    "diabetes": {
      symptoms: ["increased thirst", "frequent urination", "extreme hunger", "unexplained weight loss", "fatigue", "blurred vision"],
      advice: "If you're experiencing these symptoms and haven't been diagnosed with diabetes, please see your doctor. If you have diabetes and are experiencing these symptoms, your blood sugar may not be well-controlled.",
      urgency: "moderate"
    },
    "hypertension": {
      symptoms: ["headache", "shortness of breath", "nosebleeds", "dizziness", "chest pain", "visual changes"],
      advice: "High blood pressure often doesn't cause symptoms until it's severe. Monitor your blood pressure regularly and take prescribed medications. Limit salt, stay active, and maintain a healthy weight.",
      urgency: "moderate"
    },
    "depression": {
      symptoms: ["persistent sadness", "loss of interest", "sleep changes", "fatigue", "feeling worthless", "difficulty concentrating", "appetite changes"],
      advice: "Depression is treatable. Speak with your healthcare provider about your symptoms. Stay connected with others, engage in activities you enjoy, and maintain physical activity.",
      urgency: "moderate"
    },
    "urinary tract infection": {
      symptoms: ["burning during urination", "frequent urination", "cloudy urine", "strong odor", "pelvic pain", "fever"],
      advice: "See your doctor if you suspect a UTI. Drink plenty of water and avoid alcohol and caffeine. Cranberry juice may help prevent UTIs but isn't a treatment.",
      urgency: "moderate"
    },
    "common cold": {
      symptoms: ["runny nose", "sore throat", "cough", "congestion", "mild headache", "sneezing", "mild body aches"],
      advice: "Rest, stay hydrated, and use over-the-counter medications for symptom relief. See a doctor if symptoms last more than 10 days or are severe.",
      urgency: "non-urgent"
    },
    "flu": {
      symptoms: ["fever", "aching muscles", "chills", "sweats", "headache", "dry cough", "fatigue", "nasal congestion"],
      advice: "Rest, stay hydrated, and take over-the-counter medications for fever and pain. Contact your doctor if symptoms are severe, you're at high risk, or if symptoms don't improve.",
      urgency: "moderate"
    },
    "pneumonia": {
      symptoms: ["chest pain", "cough with phlegm", "fever", "shortness of breath", "fatigue", "nausea", "vomiting"],
      advice: "Pneumonia can be serious for seniors. Contact your doctor promptly if you suspect pneumonia. In the meantime, rest and stay hydrated.",
      urgency: "high"
    }
  },
  
  // First aid information
  firstAid: {
    "cut": "For minor cuts: 1) Wash hands 2) Apply gentle pressure with clean cloth 3) Clean with water and mild soap 4) Apply antibiotic ointment 5) Cover with bandage. Seek medical attention if the cut is deep, bleeding doesn't stop, or signs of infection develop.",
    
    "burn": "For minor burns: 1) Cool the burn with cool (not cold) running water for 10-15 minutes 2) Do not apply ice 3) Apply aloe vera or moisturizer 4) Take over-the-counter pain reliever if needed 5) Cover loosely with sterile gauze. Seek medical attention for severe or large burns.",
    
    "fall": "If you've fallen: 1) Take a moment to assess for injuries 2) If able, roll onto your side, then to a crawling position 3) Crawl to a sturdy chair 4) Place hands on the chair and slowly rise to a kneeling position 5) Put strongest leg forward and push up using the chair for support. Seek medical attention if you have severe pain, can't bear weight, or hit your head.",
    
    "nosebleed": "For a nosebleed: 1) Sit upright and lean slightly forward 2) Pinch the soft part of your nose shut for 10-15 minutes 3) Apply cold compress to bridge of nose 4) After bleeding stops, don't bend over, strain, or lift anything heavy for a few hours. Seek medical attention if bleeding doesn't stop after 20 minutes or is severe.",
    
    "sprain": "For a sprain, remember RICE: 1) Rest the injured area 2) Ice for 20 minutes several times a day 3) Compress with elastic bandage 4) Elevate above heart level when possible. Take over-the-counter pain relievers if needed. See a doctor if there's severe pain, inability to bear weight, or significant swelling.",
    
    "choking": "If someone is choking and can't speak, cough or breathe: 1) Stand behind them 2) Place your arms around their waist 3) Make a fist with one hand and place it just above their navel 4) Grasp your fist with the other hand and pull sharply inward and upward 5) Repeat until the object is expelled. Call emergency services if the person becomes unconscious.",
    
    "heart attack": "If you suspect a heart attack: 1) Call emergency services (911) immediately 2) Chew and swallow an aspirin if not allergic 3) Take nitroglycerin if prescribed 4) Begin CPR if the person is unconscious and not breathing normally 5) If an automated external defibrillator (AED) is available, use it following the instructions.",
    
    "stroke": "If you suspect a stroke, remember FAST: F - Face drooping, A - Arm weakness, S - Speech difficulty, T - Time to call emergency services (911). Note the time symptoms began. Do not give them anything to eat or drink.",
    
    "diabetic emergency": "For low blood sugar (hypoglycemia): If the person is conscious, give them 15-20 grams of fast-acting carbohydrates (juice, hard candy, glucose tablets). Wait 15 minutes and check blood sugar. If still low, repeat. If the person is unconscious, call emergency services (911). Do not give an unconscious person food or drink.",
    
    "allergic reaction": "For severe allergic reaction (anaphylaxis): 1) Call emergency services (911) 2) Use an epinephrine auto-injector (EpiPen) if available 3) Have the person lie still on their back 4) If they are vomiting or bleeding from the mouth, turn them on their side 5) If there's no improvement after 5 minutes, give a second dose of epinephrine if available."
  },
  
  // Wellness advice
  wellness: {
    "sleep": "Good sleep is essential for seniors. Aim for 7-8 hours each night. Establish a regular sleep schedule, avoid caffeine and alcohol before bedtime, keep your bedroom cool and dark, and limit screen time before bed. If you have persistent sleep problems, talk to your doctor.",
    
    "nutrition": "A balanced diet for seniors should include plenty of fruits and vegetables, whole grains, lean proteins, and healthy fats. Limit processed foods, sodium, and added sugars. Stay hydrated by drinking water throughout the day, even if you don't feel thirsty.",
    
    "exercise": "Regular exercise is important for seniors. Aim for at least 150 minutes of moderate activity weekly, plus muscle-strengthening activities twice a week. Good options include walking, swimming, tai chi, and chair yoga. Always consult your doctor before starting a new exercise program.",
    
    "stress": "Managing stress is crucial for overall health. Try relaxation techniques like deep breathing, meditation, or gentle yoga. Stay socially connected, engage in activities you enjoy, and maintain a positive outlook. If stress becomes overwhelming, talk to your healthcare provider.",
    
    "medication": "Take medications exactly as prescribed. Use pill organizers if needed. Keep an updated list of all medications, including over-the-counter drugs and supplements. Report any side effects to your doctor. Never share prescriptions or skip doses without medical advice.",
    
    "falls prevention": "Prevent falls by removing trip hazards at home, using non-slip mats, installing grab bars in bathrooms, keeping commonly used items within easy reach, wearing supportive footwear, and maintaining strength and balance through regular exercise.",
    
    "brain health": "Keep your brain active with puzzles, reading, learning new skills, and staying socially engaged. Physical exercise, good nutrition, quality sleep, and managing chronic conditions also contribute to brain health.",
    
    "hydration": "Dehydration is common in seniors. Drink water throughout the day, even if you don't feel thirsty. Limit alcohol and caffeine. Eat fruits and vegetables with high water content. Watch for signs of dehydration like dry mouth, fatigue, and dark urine."
  }
};

// Chatbot state
let chatbotState = {
  minimized: false,
  conversationHistory: [],
  currentQuery: {
    topic: null,
    symptoms: [],
    stage: 'initial'
  }
};

// Initialize the chatbot
function initChatbot() {
  // Check if chat history exists in localStorage
  const savedHistory = localStorage.getItem('chatHistory');
  if (savedHistory) {
    try {
      const parsedHistory = JSON.parse(savedHistory);
      
      // Validate the history format before using it
      if (Array.isArray(parsedHistory) && parsedHistory.length > 0) {
        // Only load recent messages (last 10)
        const recentMessages = parsedHistory.slice(-10);
        
        // Add messages to the chat
        recentMessages.forEach(msg => {
          addMessageToChat(msg.sender, msg.text);
        });
        
        // Update conversation history
        chatbotState.conversationHistory = recentMessages;
      } else {
        // If invalid format, start with welcome message
        sendBotMessage("Hello! I'm your health assistant. How can I help you today?");
      }
    } catch (e) {
      console.error('Error parsing chat history:', e);
      // If error occurs, start with welcome message
      sendBotMessage("Hello! I'm your health assistant. How can I help you today?");
    }
  } else {
    // If no history, start with welcome message
    sendBotMessage("Hello! I'm your health assistant. How can I help you today?");
  }
  
  // Scroll to bottom of chat
  scrollToBottom();
}

// Toggle chatbot visibility
function toggleChatbot() {
  chatbotState.minimized = !chatbotState.minimized;
  
  if (chatbotState.minimized) {
    chatbot.classList.add('minimized');
    chatbotToggle.innerHTML = '<i class="fas fa-plus"></i>';
  } else {
    chatbot.classList.remove('minimized');
    chatbotToggle.innerHTML = '<i class="fas fa-minus"></i>';
    
    // When maximizing, scroll to bottom of chat
    scrollToBottom();
    
    // Focus on input field
    userInput.focus();
  }
}

// Add a message to the chat
function addMessageToChat(sender, text) {
  const messageElement = document.createElement('div');
  messageElement.className = `message ${sender}`;
  
  // If it's an emergency message, add an alert class
  if (sender === 'bot' && (text.includes('emergency') || text.includes('911'))) {
    messageElement.classList.add('emergency');
  }
  
  // Create message content
  messageElement.innerHTML = `<p>${text}</p>`;
  
  // Add timestamp for bot messages
  if (sender === 'bot') {
    const timestamp = document.createElement('span');
    timestamp.className = 'timestamp';
    timestamp.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    messageElement.appendChild(timestamp);
  }
  
  // Add to DOM
  chatMessages.appendChild(messageElement);
  
  // Add to conversation history
  chatbotState.conversationHistory.push({
    sender: sender,
    text: text,
    timestamp: new Date().toISOString()
  });
  
  // Save to localStorage (keep last 50 messages)
  if (chatbotState.conversationHistory.length > 50) {
    chatbotState.conversationHistory = chatbotState.conversationHistory.slice(-50);
  }
  localStorage.setItem('chatHistory', JSON.stringify(chatbotState.conversationHistory));
  
  // Scroll to bottom
  scrollToBottom();
}

// Helper function to scroll chat to bottom
function scrollToBottom() {
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Send a message as the bot
function sendBotMessage(text) {
  addMessageToChat('bot', text);
}

// Send a message as the user
function sendUserMessage() {
  const message = userInput.value.trim();
  
  if (message === '') return;
  
  // Add to chat
  addMessageToChat('user', message);
  
  // Clear input
  userInput.value = '';
  
  // Process message and generate response
  processUserMessage(message);
}

// Process user message and generate appropriate response
function processUserMessage(message) {
  // Convert to lowercase for easier matching
  const lowerMessage = message.toLowerCase();
  
  // Add slight delay to simulate thinking
  setTimeout(() => {
    // Check if it's an emergency situation first
    if (checkForEmergency(lowerMessage)) {
      return;
    }
    
    // Continue with conversation flow based on current state
    if (chatbotState.currentQuery.stage === 'asking_symptoms') {
      // User is providing symptoms
      processSymptoms(lowerMessage);
    } else if (lowerMessage.includes('first aid') || lowerMessage.includes('emergency') || lowerMessage.includes('hurt') || lowerMessage.includes('injured')) {
      // User is asking about first aid
      handleFirstAidQuery(lowerMessage);
    } else if (checkForMedicalCondition(lowerMessage)) {
      // Check for advanced medical condition information from medical literature
      handleMedicalConditionQuery(lowerMessage);
    } else if (checkForMedicalProcedure(lowerMessage)) {
      // User is asking about a medical procedure
      handleMedicalProcedureQuery(lowerMessage);
    } else if (checkForMedication(lowerMessage)) {
      // User is asking about medications
      handleMedicationQuery(lowerMessage);
    } else if (isHealthConditionQuery(lowerMessage)) {
      // User is asking about a health condition (fallback to original knowledge)
      handleHealthConditionQuery(lowerMessage);
    } else if (checkForPreventiveHealth(lowerMessage)) {
      // User is asking about preventive health guidelines
      handlePreventiveHealthQuery(lowerMessage);
    } else if (isWellnessQuery(lowerMessage)) {
      // User is asking about wellness topics
      handleWellnessQuery(lowerMessage);
    } else if (lowerMessage.includes('symptom') || lowerMessage.includes('feeling')) {
      // User wants to discuss symptoms
      startSymptomDiscussion();
    } else if (lowerMessage.includes('thank')) {
      // User is saying thanks
      sendBotMessage("You're welcome! Is there anything else I can help you with today?");
    } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi ') || lowerMessage === 'hi') {
      // Greeting
      sendBotMessage("Hello! I'm your professional medical assistant. I provide evidence-based information from medical literature. How can I assist with your health questions today?");
    } else if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye')) {
      // Farewell
      sendBotMessage("Goodbye! Take care and stay healthy. Feel free to come back if you have any health questions.");
    } else {
      // General fallback response
      sendBotMessage("I'm not sure I understood your query. I can provide professional information on medical conditions, procedures, medications, preventive care, or wellness topics based on medical literature. Could you please rephrase your question?");
    }
  }, 600);
}

// Check if message indicates an emergency situation
function checkForEmergency(message) {
  const emergencyKeywords = [
    'can\'t breathe', 'trouble breathing', 'chest pain', 'severe bleeding',
    'unconscious', 'passed out', 'stroke', 'heart attack', 'poisoning',
    'overdose', 'suicide', 'seizure', 'severe allergic reaction'
  ];
  
  for (const keyword of emergencyKeywords) {
    if (message.includes(keyword)) {
      sendBotMessage(`<strong>EMERGENCY ALERT:</strong> The symptoms you've described may indicate a serious medical emergency. Please call emergency services (911) immediately. Do not wait for further advice online.`);
      return true;
    }
  }
  
  return false;
}

// Start a discussion about symptoms
function startSymptomDiscussion() {
  chatbotState.currentQuery = {
    topic: 'symptoms',
    symptoms: [],
    stage: 'asking_symptoms'
  };
  
  sendBotMessage("I can help you understand what might be causing your symptoms. Please describe what you're experiencing in as much detail as possible.");
}

// Process symptoms provided by the user
function processSymptoms(message) {
  // Extract possible symptoms from the message
  const reportedSymptoms = extractSymptoms(message);
  
  if (reportedSymptoms.length > 0) {
    // Add to current symptoms
    chatbotState.currentQuery.symptoms = [...chatbotState.currentQuery.symptoms, ...reportedSymptoms];
    
    // Try to match symptoms to conditions
    const possibleConditions = matchSymptomsToConditions(chatbotState.currentQuery.symptoms);
    
    if (possibleConditions.length > 0) {
      // Return information about the most likely condition
      const topCondition = possibleConditions[0];
      
      // Check urgency for appropriate response
      if (chatbotKnowledge.conditions[topCondition].urgency === 'emergency') {
        sendBotMessage(`<strong>URGENT:</strong> The symptoms you've described could be consistent with ${topCondition}, which requires immediate medical attention. ${chatbotKnowledge.conditions[topCondition].advice}`);
      } else {
        sendBotMessage(`Based on the symptoms you've described, one possibility is ${topCondition}. ${chatbotKnowledge.conditions[topCondition].advice}`);
        
        // If there are multiple possible matches, mention them
        if (possibleConditions.length > 1) {
          sendBotMessage(`Other possibilities might include ${possibleConditions.slice(1, 3).join(', ')}. Remember, only a healthcare professional can properly diagnose your condition.`);
        }
      }
      
      // Ask if they want more information
      sendBotMessage("Would you like to know about self-care measures, or do you have other symptoms to mention?");
    } else {
      // Not enough symptoms to make a match
      sendBotMessage("I need a bit more information to help you. Could you tell me about any other symptoms you're experiencing? For example, do you have any pain, fever, or changes in your normal functioning?");
    }
  } else {
    // No recognizable symptoms in the message
    sendBotMessage("I'm having trouble identifying specific symptoms from your description. Could you please list your main symptoms one by one? For example: headache, fever, cough, etc.");
  }
  
  // Reset state if we've provided a substantial response
  if (reportedSymptoms.length > 2) {
    chatbotState.currentQuery.stage = 'initial';
  }
}

// Extract symptoms from user message
function extractSymptoms(message) {
  const allKnownSymptoms = [];
  
  // Gather all symptoms from our knowledge base
  Object.values(chatbotKnowledge.conditions).forEach(condition => {
    allKnownSymptoms.push(...condition.symptoms);
  });
  
  // Remove duplicates
  const uniqueSymptoms = [...new Set(allKnownSymptoms)];
  
  // Find symptoms mentioned in the message
  return uniqueSymptoms.filter(symptom => message.includes(symptom));
}

// Match reported symptoms to possible conditions
function matchSymptomsToConditions(reportedSymptoms) {
  const conditionMatches = [];
  
  // Calculate match score for each condition
  for (const [condition, data] of Object.entries(chatbotKnowledge.conditions)) {
    let matchCount = 0;
    let matchScore = 0;
    
    // Count how many symptoms match
    for (const symptom of reportedSymptoms) {
      if (data.symptoms.includes(symptom)) {
        matchCount++;
        matchScore += 1;
      }
    }
    
    // Calculate percentage of condition's symptoms that were reported
    const coverageScore = matchCount / data.symptoms.length;
    
    // Only consider it a match if there's a meaningful overlap
    if (matchCount >= 2 || coverageScore > 0.25) {
      conditionMatches.push({
        condition: condition,
        score: matchScore + coverageScore // Combined score
      });
    }
  }
  
  // Sort by score (highest first)
  conditionMatches.sort((a, b) => b.score - a.score);
  
  // Return just the condition names
  return conditionMatches.map(match => match.condition);
}

// Check if message is asking about a health condition
function isHealthConditionQuery(message) {
  for (const condition in chatbotKnowledge.conditions) {
    if (message.includes(condition)) {
      return true;
    }
  }
  return false;
}

// Handle query about health condition
function handleHealthConditionQuery(message) {
  for (const [condition, data] of Object.entries(chatbotKnowledge.conditions)) {
    if (message.includes(condition)) {
      // Format symptoms as a list
      const symptomsList = data.symptoms.join(', ');
      
      // Construct response based on urgency
      if (data.urgency === 'emergency') {
        sendBotMessage(`<strong>IMPORTANT:</strong> ${condition.charAt(0).toUpperCase() + condition.slice(1)} is a serious medical condition that requires immediate attention. Common symptoms include ${symptomsList}. ${data.advice}`);
      } else {
        sendBotMessage(`${condition.charAt(0).toUpperCase() + condition.slice(1)} is a condition characterized by symptoms such as ${symptomsList}. ${data.advice}`);
      }
      
      sendBotMessage("Is there anything specific about this condition you'd like to know more about?");
      return;
    }
  }
  
  // Fallback if no exact match found
  sendBotMessage("I don't have specific information about that health condition. Would you like me to help with another health topic or first aid advice?");
}

// Check if message is asking about first aid
function handleFirstAidQuery(message) {
  for (const [situation, advice] of Object.entries(chatbotKnowledge.firstAid)) {
    if (message.includes(situation)) {
      sendBotMessage(`<strong>First Aid for ${situation.charAt(0).toUpperCase() + situation.slice(1)}:</strong> ${advice}`);
      sendBotMessage("Remember, this is general first aid advice. In serious situations, always seek professional medical help.");
      return;
    }
  }
  
  // Fallback if no exact match found
  sendBotMessage("I can provide first aid information for common situations like cuts, burns, sprains, falls, and more. Could you specify what type of first aid advice you need?");
}

// Check if message is asking about wellness
function isWellnessQuery(message) {
  for (const topic in chatbotKnowledge.wellness) {
    if (message.includes(topic)) {
      return true;
    }
  }
  return false;
}

// Handle wellness query
function handleWellnessQuery(message) {
  for (const [topic, advice] of Object.entries(chatbotKnowledge.wellness)) {
    if (message.includes(topic)) {
      sendBotMessage(`<strong>${topic.charAt(0).toUpperCase() + topic.slice(1)} Tips:</strong> ${advice}`);
      sendBotMessage("Would you like advice on another wellness topic?");
      return;
    }
  }
  
  // Fallback if no exact match found
  sendBotMessage("I can provide wellness advice on topics like sleep, nutrition, exercise, stress management, and more. What specific area are you interested in?");
}

// Check if query is about a medical condition from literature
function checkForMedicalCondition(message) {
  if (!window.medicalLiterature || !window.medicalLiterature.conditions) return false;
  
  for (const condition in window.medicalLiterature.conditions) {
    if (message.includes(condition)) {
      return true;
    }
  }
  return false;
}

// Handle professional medical condition query
function handleMedicalConditionQuery(message) {
  for (const [condition, data] of Object.entries(window.medicalLiterature.conditions)) {
    if (message.includes(condition)) {
      // Build a professional response with information from medical literature
      let response = `<strong>${condition.charAt(0).toUpperCase() + condition.slice(1)}</strong><br><br>`;
      
      if (data.definition) {
        response += `<strong>Definition:</strong> ${data.definition}<br><br>`;
      }
      
      if (data.types) {
        response += `<strong>Types:</strong> ${data.types}<br><br>`;
      }
      
      if (data.symptoms && Array.isArray(data.symptoms)) {
        response += `<strong>Common Symptoms:</strong> ${data.symptoms.join(', ')}<br><br>`;
      }
      
      if (data.diagnosis) {
        response += `<strong>Diagnosis:</strong> ${data.diagnosis}<br><br>`;
      }
      
      if (data.treatment) {
        response += `<strong>Treatment:</strong> ${data.treatment}<br><br>`;
      }
      
      if (data.prevention) {
        response += `<strong>Prevention:</strong> ${data.prevention}<br><br>`;
      }
      
      if (data.complications) {
        response += `<strong>Complications:</strong> ${data.complications}<br><br>`;
      }
      
      if (data.source) {
        response += `<div class="medical-citation">Source: ${data.source}</div>`;
      }
      
      // Send the professional medical response
      sendBotMessage(response);
      
      // Add disclaimer
      sendBotMessage("This information is provided for educational purposes only. Please consult a healthcare professional for medical advice tailored to your specific situation.");
      
      return;
    }
  }
  
  // Fallback if condition not found in literature
  sendBotMessage("I don't have detailed information about that specific condition in my medical literature database. Would you like information on another health topic?");
}

// Check if query is about a medical procedure
function checkForMedicalProcedure(message) {
  if (!window.medicalLiterature || !window.medicalLiterature.procedures) return false;
  
  for (const procedure in window.medicalLiterature.procedures) {
    if (message.includes(procedure)) {
      return true;
    }
  }
  return false;
}

// Handle medical procedure query
function handleMedicalProcedureQuery(message) {
  for (const [procedure, data] of Object.entries(window.medicalLiterature.procedures)) {
    if (message.includes(procedure)) {
      // Build a professional response
      let response = `<strong>${procedure.charAt(0).toUpperCase() + procedure.slice(1)}</strong><br><br>`;
      
      if (data.description) {
        response += `<strong>Description:</strong> ${data.description}<br><br>`;
      }
      
      if (data.purpose) {
        response += `<strong>Purpose:</strong> ${data.purpose}<br><br>`;
      }
      
      if (data.preparation) {
        response += `<strong>Preparation:</strong> ${data.preparation}<br><br>`;
      }
      
      if (data.risks) {
        response += `<strong>Risks:</strong> ${data.risks}<br><br>`;
      }
      
      if (data.source) {
        response += `<div class="medical-citation">Source: ${data.source}</div>`;
      }
      
      sendBotMessage(response);
      return;
    }
  }
  
  // Fallback
  sendBotMessage("I don't have specific information about that medical procedure in my database. Would you like information on common procedures like colonoscopy, MRI, or echocardiogram?");
}

// Check if query is about medications
function checkForMedication(message) {
  if (!window.medicalLiterature || !window.medicalLiterature.medications) return false;
  
  for (const medication in window.medicalLiterature.medications) {
    if (message.includes(medication)) {
      return true;
    }
  }
  
  // Also check for general medication queries
  const medicationKeywords = ['medication', 'medicine', 'drug', 'prescription', 'pill'];
  return medicationKeywords.some(keyword => message.includes(keyword));
}

// Handle medication query
function handleMedicationQuery(message) {
  // Check for specific medication class
  for (const [medication, data] of Object.entries(window.medicalLiterature.medications)) {
    if (message.includes(medication)) {
      let response = `<strong>${medication.charAt(0).toUpperCase() + medication.slice(1)}</strong><br><br>`;
      
      if (data.types) {
        response += `<strong>Types:</strong> ${data.types}<br><br>`;
      }
      
      if (data.mechanism) {
        response += `<strong>Mechanism:</strong> ${data.mechanism}<br><br>`;
      }
      
      if (data.sideEffects) {
        response += `<strong>Side Effects:</strong> ${data.sideEffects}<br><br>`;
      }
      
      if (data.source) {
        response += `<div class="medical-citation">Source: ${data.source}</div>`;
      }
      
      sendBotMessage(response);
      sendBotMessage("Always take medications exactly as prescribed by your healthcare provider. Never adjust dosages or stop taking a medication without consulting your doctor first.");
      return;
    }
  }
  
  // General medication information fallback
  sendBotMessage("Medications should be taken as prescribed by your healthcare provider. It's important to understand their purpose, proper usage, potential side effects, and interactions. I can provide information on medication classes like antihypertensives, statins, or antidiabetics. Which would you like to learn about?");
}

// Check if query is about preventive health
function checkForPreventiveHealth(message) {
  if (!window.medicalLiterature || !window.medicalLiterature.preventiveHealth) return false;
  
  const preventiveKeywords = ['preventive', 'prevention', 'screening', 'vaccine', 'vaccination', 'checkup', 'check-up'];
  return preventiveKeywords.some(keyword => message.includes(keyword));
}

// Handle preventive health query
function handlePreventiveHealthQuery(message) {
  // Check for specific preventive topic
  if (message.includes('vaccine') || message.includes('vaccination') || message.includes('immunization')) {
    const data = window.medicalLiterature.preventiveHealth.vaccinations;
    let response = `<strong>Recommended Vaccinations for Seniors</strong><br><br>`;
    
    if (data.recommendations) {
      response += `${data.recommendations}<br><br>`;
    }
    
    if (data.importance) {
      response += `<strong>Importance:</strong> ${data.importance}<br><br>`;
    }
    
    if (data.source) {
      response += `<div class="medical-citation">Source: ${data.source}</div>`;
    }
    
    sendBotMessage(response);
    return;
  }
  
  if (message.includes('screening') || message.includes('test') || message.includes('checkup') || message.includes('check-up')) {
    const data = window.medicalLiterature.preventiveHealth.screening;
    let response = `<strong>Recommended Health Screenings for Seniors</strong><br><br>`;
    
    if (data.cardiovascular) {
      response += `<strong>Cardiovascular Screenings:</strong> ${data.cardiovascular}<br><br>`;
    }
    
    if (data.cancer) {
      response += `<strong>Cancer Screenings:</strong> ${data.cancer}<br><br>`;
    }
    
    if (data.bone) {
      response += `<strong>Bone Health Screenings:</strong> ${data.bone}<br><br>`;
    }
    
    if (data.source) {
      response += `<div class="medical-citation">Source: ${data.source}</div>`;
    }
    
    sendBotMessage(response);
    return;
  }
  
  // General preventive health information
  sendBotMessage("Preventive healthcare is crucial for seniors. This includes regular health screenings, appropriate vaccinations, and lifestyle modifications to prevent diseases before they occur. I can provide information on recommended screenings or vaccinations for seniors. Which would you like to learn about?");
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
  // Initialize chatbot
  initChatbot();
  
  // Chatbot toggle button
  if (chatbotToggle) {
    chatbotToggle.addEventListener('click', toggleChatbot);
  }
  
  // Send message button
  if (sendMessageBtn) {
    sendMessageBtn.addEventListener('click', sendUserMessage);
  }
  
  // Input field (send on Enter key)
  if (userInput) {
    userInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        sendUserMessage();
      }
    });
  }
  
  // Add styles for emergency messages and medical citations
  const style = document.createElement('style');
  style.textContent = `
    .message.bot.emergency {
      background-color: #ffebee;
      border-left: 3px solid #f44336;
    }
    
    .message.bot.emergency p {
      color: #d32f2f;
    }
    
    .message .timestamp {
      display: block;
      font-size: 0.7rem;
      color: #9b9b9b;
      text-align: right;
      margin-top: 4px;
    }
    
    .medical-citation {
      font-style: italic;
      font-size: 0.8rem;
      color: #4a6da7;
      margin-top: 8px;
      border-top: 1px solid #e0e0e0;
      padding-top: 5px;
      text-align: right;
    }
    
    .message strong {
      color: #2c3e50;
    }
    
    .message br {
      display: block;
      margin: 5px 0;
      content: "";
    }
  `;
  document.head.appendChild(style);
});
