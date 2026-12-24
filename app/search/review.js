import reviews from './reviews.json';

import { todayInIndia } from './calendar';

export function validSource(value) {
    if (!/^https:\/\/[^/\\\s]+(?:[/?#]|$)/i.test(value)) return false;
    try {
        const url = new URL(value);
        return !url.username && !url.password && url.hostname.includes('.');
    } catch {
        return false;
    }
}

const validDate = date => typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isFinite(Date.parse(date)) &&
    new Date(date).toISOString().slice(0, 10) === date;
const toDateString = value => {
    if (!value) return '';
    if (typeof value === 'string') return value.slice(0, 10);
    if (value instanceof Date) return value.toISOString().slice(0, 10);
    return '';
};

function dbReviewFor(row) {
    if (!row || typeof row !== 'object') return null;
    if (row.noindex === true) return { status: 'held' };
    const checked = toDateString(row.verified_at);
    const nextReview = toDateString(row.next_review_at);
    const source = typeof row.source_url === 'string' ? row.source_url.trim() : '';
    const reviewer = typeof row.verified_by === 'string' ? row.verified_by.trim() : '';
    const year = typeof row.academic_year === 'string' ? row.academic_year.trim() : '';
    if (!source && !reviewer && !checked && !nextReview && !year) return null;

    const today = todayInIndia();
    const approved = reviewer &&
        validDate(checked) &&
        checked <= today &&
        year && validDate(nextReview) && nextReview >= today &&
        validSource(source);
    return approved
        ? { status: 'published', year, reviewer, source, checked, nextReview }
        : { status: 'held' };
}

export function reviewFor(path, row = null) {
    const dbReview = dbReviewFor(row);
    if (dbReview) return dbReview;
    if (!Object.hasOwn(reviews, path)) return null;
    const review = reviews[path];
    const today = todayInIndia();
    const approved = review.status === 'published' && review.reviewer?.trim() && review.year &&
        validDate(review.checked) && validDate(review.nextReview) &&
        review.checked <= today && review.nextReview >= today &&
        validSource(review.source);
    return approved ? review : { status: 'held' };
}

function hasPlaceholderValue(value) {
    if (typeof value === 'string') {
        const trimmed = value.trim();
        if (/(?:\btest\b[\s,;:/|-]*){4}/i.test(trimmed)) return true;
        try {
            const parsed = JSON.parse(trimmed);
            if (parsed && typeof parsed === 'object') return hasPlaceholderValue(parsed);
        } catch (_) {}
        return false;
    }
    if (Array.isArray(value)) {
        const testItems = value.filter(v => typeof v === 'string' && /^\s*test\s*$/i.test(v));
        if (testItems.length >= 4) return true;
        return value.some(hasPlaceholderValue);
    }
    if (value && typeof value === 'object') {
        return Object.values(value).some(hasPlaceholderValue);
    }
    return false;
}

const hasContent = value => {
    if (typeof value === 'string') {
        const text = value.trim();
        return Boolean(text) && !['{}', '[]', 'null'].includes(text);
    }
    if (Array.isArray(value)) return value.some(hasContent);
    if (value && typeof value === 'object') return Object.values(value).some(hasContent);
    return typeof value === 'number';
};

// Keep these rules the same as utils/seo.mjs in the API.
export const examNeedsContent = exam => hasPlaceholderValue(exam) || !hasContent(exam.syllabus) ||
    !hasContent(exam.exam_pattern) || !(hasContent(exam.important_dates) || hasContent(exam.application_form));

export function indexable(section, item) {
    const row = item?.course ?? item;
    if (!row?.slug || !row.name?.trim()) return false;
    if (row.noindex === true) return false;
    const review = reviewFor('/' + section + '/' + row.slug, row);
    if (review?.status === 'held' || (process.env.REQUIRE_CONTENT_REVIEW === 'true' && !review)) return false;
    // Exam lists carry the API's own answer because they leave out the long fields.
    if (section === 'exams' && (row.has_placeholder ?? examNeedsContent(row))) return false;
    return true;
}
