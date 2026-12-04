// =========================================
// T.Q. CONTENT IDEA GENERATOR
// =========================================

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

const generateButton = document.querySelector("#generate-idea");

if (generateButton) {

    generateButton.addEventListener("click", function () {

        const randomIndex = Math.floor(
            Math.random() * contentIdeas.length
        );

        const selectedIdea = contentIdeas[randomIndex];

        document.querySelector("#idea-category").textContent =
            selectedIdea.category;

        document.querySelector("#idea-title").textContent =
            selectedIdea.title;

        document.querySelector("#idea-description").textContent =
            selectedIdea.description;

    });

}