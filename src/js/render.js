import { getAftEventLabels, getList } from "./utils.js";

export function renderExerciseList(items, selectedExerciseId, aftEventMap, isTrackedFn) {
    const container = document.getElementById("exercise-list");
    container.className = "exercise-group";

    if (items.length === 0) {
        container.innerHTML = "<p>No exercises found.</p>";
        return;
    }

    const grouped = items.reduce((accumulator, exercise) => {
        const category = exercise.exercise_category || "General";
        if (!accumulator[category]) accumulator[category] = [];
        accumulator[category].push(exercise);
        return accumulator;
    }, {});

    let html = "";
    for (const [category, entries] of Object.entries(grouped)) {
        html += `<div class="section exercise-cluster u-stack-md"><h3 class="exercise-group-title">${category}</h3><div class="divider-line divider-line-strong"></div><ul class="exercise-items">`;
        entries.forEach((exercise) => {
            const isChecked = isTrackedFn(exercise.id) ? "checked" : "";
            const aftSupport = getAftEventLabels(exercise, aftEventMap);
            const isSelected = selectedExerciseId === exercise.id ? "exercise-item-selected" : "";
            const supportLabel = aftSupport.length ? aftSupport.join(" / ") : "Not Mapped";
            const movement = getList(exercise.movement_pattern).join(", ") || "Not Listed";
            const equipment = getList(exercise.equipment).join(", ") || "Not Listed";
            const difficulty = exercise.difficulty || "Not Listed";
            html += `
                <li class="exercise-item-row exercise-card ${isSelected}" onclick="exercisesModule.selectExercise('${exercise.id}')">
                    <label class="checkbox-container">
                        <input type="checkbox" id="${exercise.id}" onclick="event.stopPropagation()" onchange="exercisesModule.toggleTrack('${exercise.id}', this.checked)" ${isChecked}>
                        <span class="checkmark"></span>
                    </label>
                    <div class="exercise-item-content">
                        <span class="exercise-item-text">${exercise.canonical_name}</span>
                        <span class="exercise-item-aft">Supports: ${supportLabel}</span>
                        <span class="exercise-item-meta"><b>Pattern:</b> ${movement}</span>
                        <span class="exercise-item-meta"><b>Equipment:</b> ${equipment}</span>
                        <span class="exercise-item-meta"><b>Difficulty:</b> ${difficulty}</span>
                    </div>
                </li>
            `;
        });
        html += "</ul></div>";
    }

    container.innerHTML = html;
}

export function renderAftEvents(aftEvents) {
    const container = document.getElementById("aft-events-list");
    container.innerHTML = aftEvents
        .map(
            (eventItem) => `
                <button class="card event-card" onclick="exercisesModule.applyEventFilter('${eventItem.id.toUpperCase()}')">
                    <h3>${eventItem.name}</h3>
                    <p>${eventItem.description}</p>
                </button>
            `
        )
        .join("");
}

export function renderEventNavigation(aftEvents, activeEventCode) {
    const container = document.getElementById("event-navigation");
    if (!container) return;

    const targetCodes = ["MDL", "HRP", "SDC", "PLK", "2MR"];
    const eventMap = aftEvents.reduce((acc, eventItem) => {
        acc[eventItem.id.toUpperCase()] = eventItem;
        return acc;
    }, {});

    container.innerHTML = targetCodes
        .map((eventCode) => {
            const eventInfo = eventMap[eventCode];
            if (!eventInfo) return "";
            const isActive = activeEventCode === eventCode ? "event-pill-active" : "";
            return `<button class="event-pill ${isActive}" onclick="exercisesModule.applyEventFilter('${eventCode}')">${eventCode}</button>`;
        })
        .join("");
}

export function getActiveEventCode(filterState) {
    return filterState.aftEvent || "";
}
