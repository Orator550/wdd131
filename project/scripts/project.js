
// =========================================
// T.Q. CONTENT IDEA GENERATOR
// =========================================

// CONTENT IDEAS

const contentIdeas = [
    {
        category: "STUDENT LIFE",
        title: "A Day in My Life",
        description: "Record small moments from your daily routine, studies or creative journey."
    },
    {
        category: "TECHNOLOGY",
        title: "My Favourite Digital Tools",
        description: "Show your audience the apps, websites or devices that make your work easier."
    },
    {
        category: "PERSONAL BRANDING",
        title: "Get to Know Me",
        description: "Introduce yourself, your interests and what inspired you to start creating."
    },
    {
        category: "EDUCATIONAL",
        title: "Teach Something Simple",
        description: "Share a useful tip or explain something you recently learned."
    },
    {
        category: "BEHIND THE SCENES",
        title: "How I Create My Content",
        description: "Take your audience behind the scenes of your creative process."
    },
    {
        category: "LIFESTYLE",
        title: "My Current Favourites",
        description: "Share your favourite apps, books, study tools or everyday essentials."
    },
    {
        category: "MOTIVATION",
        title: "A Lesson I Have Learned",
        description: "Share an experience or lesson that could inspire someone else."
    }
];

// =========================================
// SELECT HTML ELEMENTS
// =========================================

const generateButton = document.querySelector("#generate-idea");
const ideaCategory = document.querySelector("#idea-category");
const ideaTitle = document.querySelector("#idea-title");
const ideaDescription = document.querySelector("#idea-description");

// TRACK THE PREVIOUS IDEA

let previousIdea = -1;

// =========================================
// GENERATE A RANDOM CONTENT IDEA
// =========================================

if (
    generateButton &&
    ideaCategory &&
    ideaTitle &&
    ideaDescription
) {

    generateButton.addEventListener("click", function () {

        let randomIndex;

        // Avoid displaying the same idea twice in a row
        do {
            randomIndex = Math.floor(
                Math.random() * contentIdeas.length
            );
        } while (
            randomIndex === previousIdea &&
            contentIdeas.length > 1
        );

        // Remember the selected idea
        previousIdea = randomIndex;

        // Get the selected idea
        const selectedIdea = contentIdeas[randomIndex];

        // Display the selected content idea
        ideaCategory.textContent = selectedIdea.category;
        ideaTitle.textContent = selectedIdea.title;
        ideaDescription.textContent = selectedIdea.description;

    });

}

/* =========================
   CONTENT PLANNER FORM
   ========================= */

const creatorForm = document.querySelector("#creator-form");
const planResult = document.querySelector("#plan-result");

// Retrieve previously saved plans from localStorage
let creatorPlans = JSON.parse(localStorage.getItem("creatorPlans")) || [];

// Create a function to handle form submissions
function handleCreatorFormSubmit(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Get information entered by the visitor
    const topic = document.querySelector("#content-topic").value.trim();
    const platform = document.querySelector("#content-platform").value;
    const format = document.querySelector("#content-format").value;
    const audience = document.querySelector("#content-audience").value.trim();

    // Create a content plan object
    const newPlan = {
        topic: topic,
        platform: platform,
        format: format,
        audience: audience
    };

    // Add the new plan to the array
    creatorPlans.push(newPlan);

    // Save the plans in the browser
    localStorage.setItem("creatorPlans", JSON.stringify(creatorPlans));
    // Refresh the saved plans displayed on the page
    displaySavedPlans();

    // Display the submitted plan
    planResult.textContent =
        `Your content plan has been saved! Your topic is "${topic}". 
        You will create a ${format} for ${platform}, 
        targeting: ${audience}.`;

    // Clear the form
    creatorForm.reset();
}

// Listen for form submission
if (creatorForm && planResult) {
    creatorForm.addEventListener("submit", handleCreatorFormSubmit);
}

function displaySavedPlans() {
    const savedPlansList = document.querySelector("#saved-plans-list");

    if (!savedPlansList) return;

    savedPlansList.innerHTML = "";

    creatorPlans.forEach((plan) => {
        const planCard = document.createElement("div");
        planCard.classList.add("saved-plan");

        const heading = document.createElement("h4");
        heading.textContent = plan.topic;

        const platform = document.createElement("p");
        platform.textContent = `Platform: ${plan.platform}`;

        const format = document.createElement("p");
        format.textContent = `Format: ${plan.format}`;

        const audience = document.createElement("p");
        audience.textContent = `Audience: ${plan.audience}`;

        planCard.append(heading, platform, format, audience);

        savedPlansList.appendChild(planCard);
    });
}

// Display saved plans when the page loads
window.addEventListener("load", displaySavedPlans);
