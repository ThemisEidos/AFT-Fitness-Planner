import { getAftEventCodes, getList } from "./utils.js";

const FILTER_IDS = [
    "exercise-search",
    "aft-filter",
    "movement-pattern-filter",
    "equipment-filter",
    "difficulty-filter",
    "performance-attribute-filter"
];

export function populateFilters(exercises, aftEventMap) {
    const aftFilter = document.getElementById("aft-filter");
    const movementPatternFilter = document.getElementById("movement-pattern-filter");
    const equipmentFilter = document.getElementById("equipment-filter");
    const difficultyFilter = document.getElementById("difficulty-filter");
    const performanceAttributeFilter = document.getElementById("performance-attribute-filter");

    aftFilter.innerHTML = '<option value="">All AFT Events</option>';
    movementPatternFilter.innerHTML = '<option value="">All Movement Patterns</option>';
    equipmentFilter.innerHTML = '<option value="">All Equipment</option>';
    difficultyFilter.innerHTML = '<option value="">All Difficulty Levels</option>';
    performanceAttributeFilter.innerHTML = '<option value="">All Performance Attributes</option>';

    const aftEvents = [...new Set(exercises.flatMap((exercise) => getAftEventCodes(exercise)))].sort();
    const movementPatterns = [...new Set(exercises.flatMap((exercise) => getList(exercise.movement_pattern)))].sort();
    const equipment = [...new Set(exercises.flatMap((exercise) => getList(exercise.equipment)))].sort();
    const difficulties = [...new Set(exercises.map((exercise) => exercise.difficulty).filter(Boolean))].sort();
    const performanceAttributes = [...new Set(exercises.flatMap((exercise) => getList(exercise.performance_attributes)))].sort();

    appendOptions(aftFilter, aftEvents, (eventCode) => aftEventMap[eventCode] || eventCode);
    appendOptions(movementPatternFilter, movementPatterns, (item) => item);
    appendOptions(equipmentFilter, ["__NONE__"], () => "None (Bodyweight)");
    appendOptions(equipmentFilter, equipment, (item) => item);
    appendOptions(difficultyFilter, difficulties, (item) => item);
    appendOptions(performanceAttributeFilter, performanceAttributes, (item) => item);
}

function appendOptions(selectElement, values, toLabel) {
    values.forEach((value) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = toLabel(value);
        selectElement.appendChild(option);
    });
}

export function setupFilterListeners(onFilter) {
    FILTER_IDS.forEach((id) => {
        const eventName = id === "exercise-search" ? "input" : "change";
        document.getElementById(id).addEventListener(eventName, onFilter);
    });
}

export function setAftFilter(eventCode) {
    document.getElementById("aft-filter").value = eventCode;
}

export function setFilterState(partialState) {
    const next = { ...getFilterState(), ...partialState };
    document.getElementById("exercise-search").value = next.query || "";
    document.getElementById("aft-filter").value = next.aftEvent || "";
    document.getElementById("movement-pattern-filter").value = next.movementPattern || "";
    document.getElementById("equipment-filter").value = next.equipment || "";
    document.getElementById("difficulty-filter").value = next.difficulty || "";
    document.getElementById("performance-attribute-filter").value = next.performanceAttribute || "";
}

export function resetFilters() {
    FILTER_IDS.forEach((id) => {
        document.getElementById(id).value = "";
    });
}

export function getFilterState() {
    return {
        query: document.getElementById("exercise-search").value.trim().toLowerCase(),
        aftEvent: document.getElementById("aft-filter").value,
        movementPattern: document.getElementById("movement-pattern-filter").value,
        equipment: document.getElementById("equipment-filter").value,
        difficulty: document.getElementById("difficulty-filter").value,
        performanceAttribute: document.getElementById("performance-attribute-filter").value
    };
}

export function filterExercises(exercises, filterState) {
    return exercises.filter((exercise) => {
        const aftEvents = getAftEventCodes(exercise);
        const movementPatterns = getList(exercise.movement_pattern);
        const equipment = getList(exercise.equipment);
        const performanceAttributes = getList(exercise.performance_attributes);
        const searchBlob = [
            exercise.canonical_name,
            exercise.exercise_category,
            exercise.description,
            ...movementPatterns,
            ...performanceAttributes,
            ...equipment,
            ...aftEvents
        ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();

        const matchesQuery = filterState.query === "" || searchBlob.includes(filterState.query);
        const matchesAft = filterState.aftEvent === "" || aftEvents.includes(filterState.aftEvent);
        const matchesMovement = filterState.movementPattern === "" || movementPatterns.includes(filterState.movementPattern);
        const matchesEquipment =
            filterState.equipment === "" ||
            (filterState.equipment === "__NONE__" ? equipment.includes("Bodyweight") : equipment.includes(filterState.equipment));
        const matchesDifficulty = filterState.difficulty === "" || exercise.difficulty === filterState.difficulty;
        const matchesPerformance =
            filterState.performanceAttribute === "" || performanceAttributes.includes(filterState.performanceAttribute);

        return (
            matchesQuery &&
            matchesAft &&
            matchesMovement &&
            matchesEquipment &&
            matchesDifficulty &&
            matchesPerformance
        );
    });
}
