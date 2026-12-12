"use client";

export default function AdminErrorBanner({ error, onRetry }) {
    if (!error) return null;

    return (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-300">
            <span role="alert">{error}</span>
            <button
                type="button"
                onClick={onRetry}
                className="rounded-md bg-red-500/15 px-3 py-1.5 font-semibold text-red-700 hover:bg-red-500/25 dark:text-red-200"
            >
                Retry
            </button>
        </div>
    );
}
