// --------------------
// TOPIC DATA
// --------------------
const topics = {
  1: { title: "Smart Study Planner", desc: "AI analyzes study patterns, deadlines, and focus levels to create a personalized, adaptive study schedule." },
  2: { title: "To-Do Priority Suggester", desc: "Machine learning ranks tasks by urgency and importance to help users focus on what truly matters." },
  3: { title: "Disease Risk Predictor", desc: "AI predicts potential health risks using symptoms, lifestyle data, and historical medical patterns." },
  4: { title: "Student Performance Predictor", desc: "ML models forecast academic performance based on attendance, assessments, and learning behavior." },
  5: { title: "Spam Detector", desc: "NLP models classify messages as spam or genuine by analyzing language patterns and sender behavior." },
  6: { title: "Traffic Sign / Road Object Recognizer", desc: "Computer vision detects traffic signs and road objects in real time to improve driving safety." },
  7: { title: "Garbage Type Detector", desc: "AI identifies waste categories from images to enable smart waste segregation and recycling." },
  8: { title: "Budget Expense Analyzer", desc: "AI tracks spending habits, categorizes expenses, and provides smart financial insights." },
  9: { title: "Lost-and-Found Item Matcher", desc: "ML matches lost items with found reports using text similarity and image recognition." },
  10: { title: "Product Defect Highlighter", desc: "Computer vision highlights manufacturing defects automatically using image inspection models." },
  11: { title: "Used-Car Price Predictor", desc: "ML predicts fair market prices of used cars based on condition, mileage, and historical data." },
  12: { title: "Movie Recommendation System", desc: "AI suggests movies by learning user preferences, ratings, and viewing behavior." },
  13: { title: "Book / Course Recommender", desc: "Personalized recommendations for books or courses using learning goals and interests." },
  14: { title: "Exam Revision Quiz Bot", desc: "AI generates adaptive quizzes to help students revise smarter and faster." },
  15: { title: "Suspicious Login Detector", desc: "AI detects unusual login patterns to prevent unauthorized access and cyber threats." },
  16: { title: "Step-Count Calorie Estimator", desc: "ML estimates calorie burn using step count, activity level, and user profile data." },
  17: { title: "Eco-Friendly Travel Suggester", desc: "AI recommends sustainable travel options based on distance, cost, and carbon footprint." },
  18: { title: "Grammar & Autocorrect Tool", desc: "NLP corrects grammar and suggests writing improvements in real time." },
  19: { title: "Personalized Vocabulary Trainer", desc: "AI builds vocabulary plans tailored to a user’s language level and learning pace." },
  20: { title: "Sleep Schedule Suggester", desc: "AI recommends healthy sleep routines using lifestyle and circadian rhythm analysis." },
  21: { title: "Voice-To-Notes Dictation App", desc: "AI/ML converts speech to text, auto-summarizes content, and saves searchable notes." },
  22: { title: "Meeting Summary Generator", desc: "AI transforms meeting audio into concise summaries with key points and action items." },
  23: { title: "Fake News Headline Detector", desc: "NLP models analyze headlines to identify misleading or fake news content." }
};

// --------------------
// CREATE NUMBER GRID
// --------------------
const grid = document.getElementById("cardGrid");

for (let i = 1; i <= 23; i++) {
  const card = document.createElement("div");
  card.className = "card";
  card.innerText = i;
  card.onclick = () => openFlashcard(i);
  grid.appendChild(card);
}

// --------------------
// FLASHCARD LOGIC
// --------------------
function openFlashcard(num) {
  const topic = topics[num];
  if (!topic) return;

  document.getElementById("fcTitle").innerText = topic.title;
  document.getElementById("fcDesc").innerText = `"${topic.desc}"`;
  document.getElementById("flashcard").style.display = "block";
}

function closeFlashcard() {
  document.getElementById("flashcard").style.display = "none";
}
