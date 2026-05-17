import { loadExercises } from "./data-loader.js";
import { renderExerciseDetail } from "./details.js";
import {
    filterExercises,
    getFilterState,
    populateFilters,
    resetFilters as resetFilterControls,
    setFilterState,
    setAftFilter,
    setupFilterListeners
} from "./filters.js";
import { getActiveEventCode, renderAftEvents, renderEventNavigation, renderExerciseList } from "./render.js";
import { buildAftEventMap } from "./utils.js";

const state = {
    exercises: [],
    aftEvents: [],
    aftEventMap: {},
    selectedExerciseId: null,
    activeQuickFilter: ""
};

function isTracked(id) {
    return localStorage.getItem(id) === "true";
}

function applyExerciseView() {
    const filters = getFilterState();
    const filtered = filterExercises(state.exercises, filters);
    const isSelectedVisible = filtered.some((exercise) => exercise.id === state.selectedExerciseId);
    if (!isSelectedVisible) state.selectedExerciseId = null;

    renderEventNavigation(state.aftEvents, getActiveEventCode(filters));
    renderExerciseList(filtered, state.selectedExerciseId, state.aftEventMap, isTracked);
    renderExerciseDetail(state.exercises, state.selectedExerciseId, state.aftEventMap);
    syncQuickFilterButtons();
}

function syncQuickFilterButtons() {
    const buttons = document.querySelectorAll(".quick-filter-btn");
    buttons.forEach((button) => {
        const isActive = button.dataset.filter === state.activeQuickFilter;
        button.classList.toggle("quick-filter-btn-active", isActive);
    });
}

function applyQuickFilterPreset(presetId) {
    const presets = {
        "bodyweight-only": { equipment: "Bodyweight" },
        "limited-equipment": { query: "bodyweight ruck sandbag ammo can towel", equipment: "" },
        "beginner-friendly": { difficulty: "Beginner" },
        "mdl-focus": { aftEvent: "MDL" },
        "sdc-focus": { aftEvent: "SDC" },
        "hrp-focus": { aftEvent: "HRP" },
        "core-stability": { performanceAttribute: "Core Stability" },
        "grip-strength": { performanceAttribute: "Grip Strength" }
    };

    if (!presets[presetId]) return;
    resetFilterControls();
    setFilterState(presets[presetId]);
    state.activeQuickFilter = presetId;
}

const exercisesModule = {
    async init() {
        try {
            const [exercises, aftResponse] = await Promise.all([loadExercises(), fetch("src/data/aft_events.json")]);
            if (!aftResponse.ok) {
                throw new Error(`Failed to load aft_events.json (${aftResponse.status})`);
            }

            state.exercises = exercises;
            state.aftEvents = await aftResponse.json();
            state.aftEventMap = buildAftEventMap(state.aftEvents);

            populateFilters(state.exercises, state.aftEventMap);
            setupFilterListeners(() => {
                state.activeQuickFilter = "";
                applyExerciseView();
            });
            applyExerciseView();
        } catch (error) {
            console.error("Failed to load exercises:", error);
        }
    },

    toggleTrack(id, isChecked) {
        localStorage.setItem(id, isChecked ? "true" : "false");
    },

    selectExercise(id) {
        state.selectedExerciseId = id;
        applyExerciseView();
    },

    applyEventFilter(eventCode) {
        setAftFilter(eventCode);
        state.activeQuickFilter = "";
        app.showSection("exercises");
        applyExerciseView();
    },

    applyQuickFilter(presetId) {
        applyQuickFilterPreset(presetId);
        app.showSection("exercises");
        applyExerciseView();
    },

    resetFilters() {
        resetFilterControls();
        state.activeQuickFilter = "";
        applyExerciseView();
    },

    resetAll() {
        if (confirm("Are you sure you want to reset all tracked exercises?")) {
            state.exercises.forEach((exercise) => {
                localStorage.setItem(exercise.id, "false");
            });
            applyExerciseView();
        }
    }
};

const aftEventsModule = {
    init() {
        renderAftEvents(state.aftEvents);
    }
};

const app = {
    currentView: "overview",

    async init() {
        this.showSection("overview");
        await exercisesModule.init();
        aftEventsModule.init();
    },

    showSection(sectionId) {
        document.querySelectorAll(".view").forEach((view) => {
            view.style.display = "none";
        });
        const target = document.getElementById(sectionId);
        if (target) {
            target.style.display = "block";
            this.currentView = sectionId;
        }
    }
};

window.exercisesModule = exercisesModule;
window.app = app;

document.addEventListener("DOMContentLoaded", () => app.init());
