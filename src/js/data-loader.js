export async function loadExercises() {
    const response = await fetch("src/data/exercises.json");
    if (!response.ok) {
        throw new Error(`Failed to load exercises.json (${response.status})`);
    }

    const exercises = await response.json();
    if (!Array.isArray(exercises)) {
        throw new Error("Exercise dataset must be an array.");
    }

    return exercises;
}
