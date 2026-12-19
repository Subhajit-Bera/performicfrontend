const R2_BASE = (process.env.NEXT_PUBLIC_R2_PUBLIC_BASE_URL || 'https://assets.performic.in')
    .trim()
    .replace(/\/+$/, '');
const R2_DEV_PATTERN = /^https:\/\/pub-[a-z0-9]+\.r2\.dev\//i;

export const isR2AssetUrl = (url) => {
    if (typeof url !== 'string') return false;
    const trimmed = url.trim();
    return (Boolean(R2_BASE) && trimmed.startsWith(`${R2_BASE}/`)) || R2_DEV_PATTERN.test(trimmed);
};

export const UPLOAD_RULES = {
    'university-cover': { maxBytes: 5 * 1024 * 1024, maxMbLabel: '5 MB', label: 'university cover' },
    'university-gallery': { maxBytes: 5 * 1024 * 1024, maxMbLabel: '5 MB', label: 'gallery photo' },
    'partner-logo': { maxBytes: 2 * 1024 * 1024, maxMbLabel: '2 MB', label: 'partner logo' },
};

export const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

export const validateImageFile = (file, category) => {
    const rule = UPLOAD_RULES[category];
    if (!file) return 'Please choose an image file.';
    if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
        return 'Only JPEG, PNG, and WebP images are allowed (SVG is blocked).';
    }
    if (rule && file.size > rule.maxBytes) {
        return `File is too large. Maximum size for ${rule.label} is ${rule.maxMbLabel}.`;
    }
    return null;
};
