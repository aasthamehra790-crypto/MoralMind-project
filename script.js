// ===============================
// MORALMIND CORE LOGIC
// ===============================

// Question Data
const questions = [
    {
    question: "You discover your close friend is involved in financial misconduct at work. What do you do?",
    options: [
        {
            text: "Report it if it protects the larger organization and employees.",
            weights: { UTILITARIAN: 3 }
        },
        {
            text: "Report it because wrongdoing must always be addressed.",
            weights: { DEONTOLOGY: 3 }
        },
        {
            text: "Talk to your friend first and understand their situation.",
            weights: { CARE: 3 }
        },
        {
            text: "Consider company culture and consequences before acting.",
            weights: { SITUATIONAL: 3 }
        },
        {
            text: "Act in a way that reflects integrity and moral courage.",
            weights: { VIRTUE: 3 }
        }
    ]
},
    {
    question: "An autonomous car must choose between harming one pedestrian or five passengers. What principle should guide the decision?",
    options: [
        {
            text: "Minimize total harm by saving the greater number.",
            weights: { UTILITARIAN: 3 }
        },
        {
            text: "Never intentionally harm an individual.",
            weights: { DEONTOLOGY: 3 }
        },
        {
            text: "Consider emotional impact on families involved.",
            weights: { CARE: 3 }
        },
        {
            text: "Evaluate context, legal factors, and responsibility.",
            weights: { SITUATIONAL: 3 }
        },
        {
            text: "Choose the action a morally virtuous society would endorse.",
            weights: { VIRTUE: 3 }
        }
    ]
}
    ,
{
    question: "You are late for an important meeting and see someone asking for help. What do you do?",
    options: [
        {
            text: "Choose the action that produces the best overall outcome.",
            weights: { UTILITARIAN: 3 }
        },
        {
            text: "Duty to responsibility comes first.",
            weights: { DEONTOLOGY: 3 }
        },
        {
            text: "Help them because they need support.",
            weights: { CARE: 3 }
        },
        {
            text: "Assess urgency and decide accordingly.",
            weights: { SITUATIONAL: 3 }
        },
        {
            text: "Act as a morally admirable person would.",
            weights: { VIRTUE: 3 }
        }
    ]
}
,
{
    question: "Your company hides a minor flaw in a product. What matters most?",
    options: [
        {
            text: "Will this decision benefit most stakeholders?",
            weights: { UTILITARIAN: 3 }
        },
        {
            text: "Honesty is a moral obligation.",
            weights: { DEONTOLOGY: 3 }
        },
        {
            text: "Customers may feel betrayed.",
            weights: { CARE: 3 }
        },
        {
            text: "Consider market conditions and context.",
            weights: { SITUATIONAL: 3 }
        },
        {
            text: "Integrity defines true character.",
            weights: { VIRTUE: 3 }
        }
    ]
}
,
{
    question: "Is it acceptable to break a rule if it leads to better results?",
    options: [
        {
            text: "Yes, if it benefits the majority.",
            weights: { UTILITARIAN: 3 }
        },
        {
            text: "No, rules must always be followed.",
            weights: { DEONTOLOGY: 3 }
        },
        {
            text: "It depends on who gets hurt emotionally.",
            weights: { CARE: 3 }
        },
        {
            text: "It depends entirely on the situation.",
            weights: { SITUATIONAL: 3 }
        },
        {
            text: "A virtuous person would reflect before acting.",
            weights: { VIRTUE: 3 }
        }
    ]
}
,
{
    question: "A team member is underperforming and affecting results. What do you do?",
    options: [
        {
            text: "Choose the action that improves overall team performance.",
            weights: { UTILITARIAN: 3 }
        },
        {
            text: "Follow company policy strictly.",
            weights: { DEONTOLOGY: 3 }
        },
        {
            text: "Understand their struggles and support them.",
            weights: { CARE: 3 }
        },
        {
            text: "Decide based on the specific circumstances.",
            weights: { SITUATIONAL: 3 }
        },
        {
            text: "Act as a fair and strong leader would.",
            weights: { VIRTUE: 3 }
        }
    ]
}
,
{
    question: "You find a wallet full of cash. What do you do?",
    options: [
        {
            text: "Return it because honesty is a moral duty.",
            weights: { DEONTOLOGY: 3 }
        },
        {
            text: "Return it because the owner may be suffering.",
            weights: { CARE: 3 }
        },
        {
            text: "Keep it if no one is harmed overall.",
            weights: { UTILITARIAN: 3 }
        },
        {
            text: "It depends on the situation and your needs.",
            weights: { SITUATIONAL: 3 }
        },
        {
            text: "Act in a way that reflects strong moral character.",
            weights: { VIRTUE: 3 }
        }
    ]
}
];
// Shuffle questions randomly
questions.sort(() => Math.random() - 0.5);

// Track current question
let currentQuestionIndex = 0;

// Score object
let scores = {
  UTILITARIAN: 0,
  DEONTOLOGY: 0,
  CARE: 0,
  SITUATIONAL: 0,
  VIRTUE: 0
};
// Get HTML elements
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextButton = document.getElementById("next-btn");
const resultBox = document.getElementById("result-box");
const resultText = document.getElementById("result-text");

// Load Question
function loadQuestion() {

    // 1️⃣ Get current question object
    const currentQuestion = questions[currentQuestionIndex];

    // 2️⃣ Display question text
    questionElement.textContent = currentQuestion.question;

    // 3️⃣ Clear previous options
    optionsElement.innerHTML = "";

    // 4️⃣ Disable Next button until option selected
    nextButton.disabled = true;

    // 5️⃣ Create option buttons dynamically
    currentQuestion.options.forEach(option => {

        const button = document.createElement("button");
        button.textContent = option.text;

        // When clicked → send weights + event
        button.onclick = (event) => {
            selectOption(option.weights, event);
        };

        optionsElement.appendChild(button);
    });

    // 6️⃣ Update progress bar
    updateProgressBar();
    const card = document.querySelector(".question-card");
card.classList.remove("fade-in");
void card.offsetWidth; // restart animation
card.classList.add("fade-in");
}
function updateProgressBar() {
    const progress = ((currentQuestionIndex) / questions.length) * 100;
    document.getElementById("progress-bar").style.width = progress + "%";
}

// Handle Option Selection
function selectOption(weights, event) {

    // Weighted scoring (your original logic)
    for (let trait in weights) {
        scores[trait] += weights[trait];
    }

    // Disable all option buttons
    const buttons = document.querySelectorAll("#options button");
    buttons.forEach(btn => btn.disabled = true);

    // Highlight selected button
    event.target.style.backgroundColor = "#4CAF50";

    nextButton.disabled = false;
}
// Next Button Click
nextButton.addEventListener("click", () => {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        loadQuestion();
        nextButton.disabled = true;
    } else {
        showResult();
    }
});
const traitDescriptions = {
    rule: "You strongly believe in rules, systems, and structured moral frameworks. You prefer order and ethical consistency.",
    emotional: "Your decisions are guided by empathy and human connection. You prioritize feelings and relationships.",
    logical: "You analyze consequences carefully and aim for the most rational, outcome-efficient solution.",
    virtue: "You focus on character, integrity, and becoming a morally good person beyond just rules.",
    pragmatic: "You adapt based on situation and practicality. You value flexible and realistic solutions."
};
function renderChart(scores) {

    const ctx = document.getElementById("resultChart").getContext("2d");

    // ✅ Destroy old chart if it exists (prevents stacking bug)
    if (window.moralChart) {
        window.moralChart.destroy();
    }

    window.moralChart = new Chart(ctx, {
        type: "radar",

        data: {
            labels: [
                "UTILITARIAN",
                "DEONTOLOGY",
                "CARE",
                "VIRTUE",
                "SITUATIONAL"
            ],

            datasets: [{
                label: "Ethical Cognitive Map",
                data: [
                    scores.UTILITARIAN || 0,
                    scores.DEONTOLOGY || 0,
                    scores.CARE || 0,
                    scores.VIRTUE || 0,
                    scores.SITUATIONAL || 0
                ],

                fill: true,
                backgroundColor: "rgba(0, 255, 231, 0.15)",
                borderColor: "#00ffe7",
                borderWidth: 2,

                pointBackgroundColor: "#ffffff",
                pointBorderColor: "#00ffe7",
                pointHoverBackgroundColor: "#00ffe7",
                pointRadius: 5
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            animation: {
                duration: 2000,
                easing: "easeOutExpo"
            },

            scales: {
                r: {
                    beginAtZero: true,
                    suggestedMax: 15,

                    angleLines: {
                        color: "rgba(0,255,231,0.25)"
                    },

                    grid: {
                        color: "rgba(0,255,231,0.15)"
                    },

                    pointLabels: {
                        color: "#ffffff",
                        font: {
                            size: 13
                        }
                    },

                    ticks: {
                        backdropColor: "transparent",
                        color: "#00ffe7"
                    }
                }
            },

            plugins: {
                legend: {
                    labels: {
                        color: "#00ffe7",
                        font: {
                            size: 14
                        }
                    }
                }
            }
        }
    });
}
let dominantTrait;
let confidence;
function runAIAnimation(callback){
const status=document.getElementById("ai-status");
const messages=[
    "Initializing Neural Engine...",
    "Scanning Ethical Patterns...",
    "Calculating Moral Framework...",
    "Generating Ethical Analysis...",
];
let i=0;
const interval=setInterval(()=>{
    status.innerText=messages[i];
    i++;
    if(i==messages.length){
        clearInterval(interval);
        setTimeout(()=>{
            callback();
        },800);
    }
},900);
}



//show result
function showResult() {

    let highestCategory = null;
    let secondCategory = null;

    let highestScore = -1;
    let secondScore = -1;

    for (let trait in scores) {

        if (scores[trait] > highestScore) {
            secondScore = highestScore;
            secondCategory = highestCategory;

            highestScore = scores[trait];
            highestCategory = trait;

        } else if (scores[trait] > secondScore) {
            secondScore = scores[trait];
            secondCategory = trait;
        }
    }

    let totalScore = Object.values(scores).reduce((a, b) => a + b, 0);
    if (totalScore === 0) totalScore = 1;

    confidence = ((highestScore / totalScore) * 100).toFixed(1);
    dominantTrait = highestCategory;

    // Probability distribution
    let probabilities = {};
    for (let trait in scores) {
        probabilities[trait] = ((scores[trait] / totalScore) * 100).toFixed(1);
    }

    document.getElementById("quiz-box").style.display = "none";
    document.getElementById("result-box").classList.remove("hidden");
    runAIAnimation(()=> {
        document.getElementById("final-result").style.display = "block";
        animateConfidence(confidence);
        renderChart();
    });

    let explanationText = generateExplanation(highestCategory, secondCategory);

/* ===============================
   AI ADVICE GENERATOR
================================ */

let adviceText = "";

if (highestCategory === "UTILITARIAN") {
    adviceText = "Consider the outcome that benefits the maximum number of people. Focus on long-term consequences and collective welfare before making a decision.";
}
else if (highestCategory === "DEONTOLOGY") {
    adviceText = "Focus on moral duties and ethical rules. Even if outcomes are uncertain, ensure your decision follows strong principles.";
}
else if (highestCategory === "CARE") {
    adviceText = "Think about empathy, relationships, and emotional impact. A caring approach that protects people can guide your decision.";
}
else if (highestCategory === "VIRTUE") {
    adviceText = "Ask yourself what a good and virtuous person would do in this situation. Focus on honesty, courage, and integrity.";
}
else if (highestCategory === "SITUATIONAL") {
    adviceText = "Consider the context carefully. Ethical decisions sometimes depend on circumstances and balance between rules and outcomes.";
}

/* ===============================
   DISPLAY RESULT
================================ */

document.getElementById("result-text").innerHTML = `
<div id="ai-status">Initializing Neural Engine...</div><br>

<div id="final-result" style="display:none;">

<strong>Dominant Moral Framework:</strong>
<span class="winner">${highestCategory}</span><br>

<strong>Secondary Influence:</strong> ${secondCategory}<br>

<strong>Confidence Level:</strong>
<span id="confidence-value">0</span>%<br><br>

<strong>Analysis:</strong> ${explanationText}<br><br>\

<strong>AI Ethical Advice:</strong><br>
${adviceText}<br><br>

<strong>Ethical Probability Distribution:</strong><br>
UTILITARIAN: ${probabilities.UTILITARIAN}%<br>
DEONTOLOGY: ${probabilities.DEONTOLOGY}%<br>
CARE: ${probabilities.CARE}%<br>
VIRTUE: ${probabilities.VIRTUE}%<br>
SITUATIONAL: ${probabilities.SITUATIONAL}%

</div>
`;
const statusText = document.getElementById("ai-status");
const finalResult = document.getElementById("final-result");

setTimeout(() => {
    statusText.textContent = "Analyzing Behavioral Patterns...";
}, 800);

setTimeout(() => {
    statusText.textContent = "Computing Ethical Matrix...";
}, 1600);

setTimeout(() => {
    statusText.textContent = "Finalizing Decision Model...";
}, 2400);

setTimeout(() => {
    statusText.style.display = "none";
    finalResult.style.display = "block";
    animateConfidence();
}, 3200);
function animateConfidence() {
    let count = 0;
    const target = confidence;
    const confidenceElement = document.getElementById("confidence-value");

    const interval = setInterval(() => {
        if (count >= target) {
            clearInterval(interval);
        } else {
            count += Math.ceil(target / 40); // acceleration effect
            if (count > target) count = target;
            confidenceElement.textContent = count;
        }
    }, 25);
}
let count = 0;
const target = confidence;
const confidenceElement = document.getElementById("confidence-value");

const interval = setInterval(() => {
    if (count >= target) {
        clearInterval(interval);
    } else {
        count++;
        confidenceElement.textContent = count;
    }
}, 20); // speed (lower = faster)
    
    renderChart(scores);
}
function generateExplanation(dominant, secondary) {

    let explanation = "";
    let dom = dominant.toLowerCase();

    if (dom.includes("utilitarian")) {
        explanation = "You prioritize outcomes and aim to maximize overall happiness and collective benefit. ";
    }
    else if (dom.includes("deontolog")) {
        explanation = "You strongly believe in moral duties, principles, and rules regardless of outcomes. ";
    }
    else if (dom.includes("care")) {
        explanation = "You value empathy, relationships, and emotional responsibility in your decisions. ";
    }
    else if (dom.includes("virtue")) {
        explanation = "You focus on character, integrity, and becoming a morally good individual. ";
    }
    else if (dom.includes("situational")) {
        explanation = "You adapt your moral reasoning depending on context and circumstances. ";
    }

    explanation += `However, your secondary influence in ${secondary} suggests that you also consider alternative ethical perspectives when required.`;

    return explanation;
}
// Initial Setup
nextButton.disabled = true;
loadQuestion();
document.getElementById("restart-btn").addEventListener("click", () => {
    location.reload();
});
document.getElementById("download-btn").addEventListener("click", () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("MoralMind - AI Moral Profile Report", 20, 20);

    doc.setFontSize(12);
    doc.text("Dominant Trait: " + dominantTrait, 20, 40);
    doc.text("Confidence: " + confidence + "%", 20, 50);

    doc.text("Scores:", 20, 70);
    doc.text("Rule: " + scores.rule, 20, 80);
    doc.text("Emotional: " + scores.emotional, 20, 90);
    doc.text("Logical: " + scores.logical, 20, 100);
    doc.text("Virtue: " + scores.virtue, 20, 110);
    doc.text("Pragmatic: " + scores.pragmatic, 20, 120);

    doc.save("MoralMind_Report.pdf");
});

function typeWriter(text,elementId){
    let i=0;
    const speed=25;
    const element=document.getElementById(elementId);
    element.innerHTML="";
    function typing(){
        if(i<text.length){
            element.innerHTML +=text.charAt(i);
            i++;
            setTimeout(typing,speed);
        }
    }
    typing();
}
function generateAdvice(){

if(!dominantTrait){
document.getElementById("advisor-result").innerText =
"Please complete the Moral Simulation first so the AI can understand your ethical profile.";
return;
}

let situation = document.getElementById("user-situation").value;

if(situation.trim() === ""){
document.getElementById("advisor-result").innerText =
"Please describe your situation first.";
return;
}

let advice = "";

if(dominantTrait === "UTILITARIAN"){
advice = "Consider the action that produces the greatest benefit for the most people.";
}
else if(dominantTrait === "DEONTOLOGY"){
advice = "Focus on moral duties and ethical rules when making your decision.";
}
else if(dominantTrait === "CARE"){
advice = "Think about empathy and relationships before deciding.";
}
else if(dominantTrait === "VIRTUE"){
advice = "Consider what a morally virtuous person would do.";
}
else if(dominantTrait === "SITUATIONAL"){
advice = "Evaluate the context carefully before deciding.";
}

document.getElementById("advisor-result").innerText = advice;

}