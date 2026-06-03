function analyzeResume() {

    const text = document
        .getElementById("resumeText")
        .value
        .toLowerCase();

    let score = 0;

    const skills = [
        "python",
        "java",
        "javascript",
        "html",
        "css",
        "sql",
        "react",
        "node",
        "machine learning",
        "ai",
        "data analysis",
        "git"
    ];

    const foundSkills = [];

    skills.forEach(skill => {
        if(text.includes(skill)){
            foundSkills.push(skill);
            score += 8;
        }
    });

    if(text.includes("education")) score += 10;
    if(text.includes("project")) score += 10;
    if(text.includes("experience")) score += 15;
    if(text.includes("internship")) score += 10;
    if(text.includes("certification")) score += 10;

    if(score > 100) score = 100;

    const missingSkills =
        skills.filter(skill => !foundSkills.includes(skill));

    let grade = "Needs Improvement";

    if(score >= 80)
        grade = "Excellent";

    else if(score >= 60)
        grade = "Good";

    document.getElementById("results").innerHTML = `
        <div class="card">
            <h2>ATS Score: ${score}/100</h2>
            <h3>${grade}</h3>
        </div>

        <div class="card">
            <h3>Detected Skills</h3>
            <p>${foundSkills.join(", ") || "None Found"}</p>
        </div>

        <div class="card">
            <h3>Recommended Skills</h3>
            <p>${missingSkills.join(", ")}</p>
        </div>

        <div class="card">
            <h3>Suggestions</h3>
            <ul>
                <li>Add measurable achievements.</li>
                <li>Include relevant projects.</li>
                <li>Use industry keywords.</li>
                <li>Keep formatting ATS-friendly.</li>
                <li>Add certifications if available.</li>
            </ul>
        </div>
    `;
}