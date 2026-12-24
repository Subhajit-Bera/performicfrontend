export const cityKey = value => String(value || '').trim().toLowerCase().replace(/\s+/g, '-');
export const cityLabel = key => key.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

// Older rows can have a neighbourhood as city_slug, with the city in location.
export function cityMatches(row, city) {
    const parts = (row.location || '').split(',').map(cityKey);
    if (parts.length > 1) parts.pop();
    return cityKey(row.city_slug) === city || parts.includes(city);
}

// Three campuses give a visitor something to compare. Two are enough when the
// owner has linked the city and stream from the homepage.
export const cityPageReady = (count, linked) => count >= 3 || (count === 2 && Boolean(linked));

// Every place name in an address, except the state at the end.
export function cityKeys(row) {
    const parts = (row.location || '').split(',').map(cityKey);
    if (parts.length > 1) parts.pop();
    return [...new Set([cityKey(row.city_slug), ...parts].filter(Boolean))];
}
