export function formatLabel(value) {
    return String(value)
        .replace(/_/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function getList(value) {
    if (Array.isArray(value)) return value;
    if (value === null || value === undefined || value === "") return [];
    return [value];
}

export function normalizeEventId(eventId) {
    return String(eventId || "").toUpperCase();
}

export function buildAftEventMap(aftEvents) {
    return aftEvents.reduce((accumulator, eventItem) => {
        accumulator[normalizeEventId(eventItem.id)] = eventItem.name;
        return accumulator;
    }, {});
}

export function getAftEventCodes(exercise) {
    return getList(exercise.aft_events).map((eventId) => normalizeEventId(eventId));
}

export function getAftEventLabels(exercise, aftEventMap) {
    return getAftEventCodes(exercise).map((eventCode) => aftEventMap[eventCode] || eventCode);
}
