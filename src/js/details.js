import { getAftEventLabels, getList } from "./utils.js";

export function renderExerciseDetail(data, selectedExerciseId, aftEventMap) {
    const panel = document.getElementById("exercise-detail-panel");
    if (!panel) return;

    const exercise = data.find((item) => item.id === selectedExerciseId);
    if (!exercise) {
        panel.innerHTML = `
            <h3 class="subsection-title">Exercise Detail</h3>
            <p>Select an exercise to view metadata and AFT support.</p>
        `;
        return;
    }

    const patterns = getList(exercise.movement_pattern).join(", ");
    const attributes = getList(exercise.performance_attributes).join(", ");
    const equipment = getList(exercise.equipment).join(", ");
    const difficulty = exercise.difficulty || "Not Listed";
    const aftEvents = getAftEventLabels(exercise, aftEventMap).join(" / ");
    const related = data
        .filter((item) => item.id !== exercise.id && item.exercise_category === exercise.exercise_category)
        .slice(0, 3)
        .map((item) => item.canonical_name)
        .join(", ");
    const progression = getProgressionHint(exercise.difficulty);

    panel.innerHTML = `
        <h3 class="subsection-title">${exercise.canonical_name}</h3>
        <p><b>Category:</b> ${exercise.exercise_category || "Not Listed"}</p>
        <p><b>Movement Pattern:</b> ${patterns || "Not Listed"}</p>
        <p><b>Performance Attributes:</b> ${attributes || "Not Listed"}</p>
        <p><b>Equipment:</b> ${equipment || "Not Listed"}</p>
        <p><b>Difficulty:</b> ${difficulty}</p>
        <p><b>AFT Support:</b> ${aftEvents || "Not Mapped"}</p>
        <p><b>Description:</b> ${exercise.description || "Not Listed"}</p>
        <p><b>Related Exercises:</b> ${related || "Not Listed"}</p>
        <p><b>Progression Hint:</b> ${progression}</p>
    `;
}

function getProgressionHint(difficulty) {
    if (difficulty === "Beginner") return "Master quality reps, then add load or tempo control.";
    if (difficulty === "Intermediate") return "Add volume or intensity while keeping movement quality stable.";
    if (difficulty === "Advanced") return "Use sparingly and pair with easier regressions for recovery balance.";
    return "Progress gradually based on consistent technique and recovery.";
}
