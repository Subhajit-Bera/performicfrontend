"use client";
import { useRef } from 'react';
import { Search, Loader2, X } from 'lucide-react';

/**
 * Reusable search input with inline progress spinner and focus-preserving clear button.
 */
export default function AdminSearchBar({
    value,
    onChange,
    placeholder = 'Search...',
    searching = false,
    className = '',
    ariaLabel,
}) {
    const inputRef = useRef(null);

    const handleClear = () => {
        onChange('');
        inputRef.current?.focus();
    };

    return (
        <div className={`relative w-full sm:w-80 ${className}`}>
            {searching ? (
                <Loader2
                    size={16}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 animate-spin text-accent"
                />
            ) : (
                <Search
                    size={16}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary"
                />
            )}
            <input
                ref={inputRef}
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                aria-label={ariaLabel || placeholder}
                className="w-full rounded-xl border border-secondary bg-background py-2.5 pl-9 pr-9 text-sm text-text placeholder:text-text-secondary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
            {value && (
                <button
                    type="button"
                    onClick={handleClear}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-text-secondary hover:bg-secondary/60 hover:text-text"
                >
                    <X size={14} />
                </button>
            )}
        </div>
    );
}
