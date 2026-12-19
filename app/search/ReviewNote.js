import { reviewFor } from './review';

export default function ReviewNote({ path, record = null }) {
    const review = reviewFor(path, record);
    if (review?.status !== 'published') return null;
    return <aside className="my-6 rounded-xl border border-ink-600 p-4 text-sm text-text-secondary">
        <a className="underline" href={review.source} target="_blank" rel="noreferrer noopener">Official source for {review.year}</a>
        {' · '}Reviewed by {review.reviewer} on <time dateTime={review.checked}>{review.checked}</time>
    </aside>;
}
