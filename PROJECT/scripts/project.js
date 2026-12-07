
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