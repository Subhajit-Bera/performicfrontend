export const cityKey = value => String(value || '').trim().toLowerCase().replace(/\s+/g, '-');
export const cityLabel = key => key.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

// Older rows can have a neighbourhood as city_slug, with the city in location.
export function cityMatches(row, city) {
    const parts = (row.location || '').split(',').map(cityKey);
    if (parts.length > 1) parts.pop();
    return cityKey(row.city_slug) === city || parts.includes(city);
}
