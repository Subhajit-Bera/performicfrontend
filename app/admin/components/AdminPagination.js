"use client";
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function AdminPagination({ meta, onPageChange }) {
    if (!meta || meta.totalPages <= 1) return null;

    return (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm">
            <p className="text-text-secondary">
                Page {meta.page} of {meta.totalPages} ({meta.total} total)
            </p>
            <div className="flex items-center gap-2">
                <button
                    type="button"
                    onClick={() => onPageChange(Math.max(1, meta.page - 1))}
                    disabled={meta.page <= 1}
                    className="inline-flex items-center gap-1 rounded-lg border border-secondary bg-primary px-3 py-1.5 font-medium text-text disabled:opacity-40"
                >
                    <ChevronLeft size={15} /> Prev
                </button>
                <button
                    type="button"
                    onClick={() => onPageChange(Math.min(meta.totalPages, meta.page + 1))}
                    disabled={meta.page >= meta.totalPages}
                    className="inline-flex items-center gap-1 rounded-lg border border-secondary bg-primary px-3 py-1.5 font-medium text-text disabled:opacity-40"
                >
                    Next <ChevronRight size={15} />
                </button>
            </div>
        </div>
    );
}
