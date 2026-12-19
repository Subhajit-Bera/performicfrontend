// A site owner can connect a consent-aware analytics listener. No third-party
// requests, user identifiers, form data, URL parameters or storage are used here.
export function measure(event) {
    if (typeof window === 'undefined') return;
    try {
        window.dispatchEvent(new CustomEvent('performic:measurement', {
            detail: { event, language: document.documentElement.lang },
        }));
    } catch { /* A measurement failure must never interrupt a booking. */ }
}
