"use client";
import { useState, useEffect, useRef, useCallback } from 'react';
import api from '../utils/api';

/**
 * Fetches a searchable, optionally paginated list without unmounting existing
 * results after initial load and cancels superseded in-flight requests.
 */
export default function useSearchableList(endpoint, options = {}) {
    const {
        limit = 20,
        debounceMs = 280,
        errorMessage = 'Failed to load data.',
        extraParams = null,
        enabled = true,
    } = options;

    const [items, setItems] = useState([]);
    const [page, setPage] = useState(1);
    const [meta, setMeta] = useState({ total: 0, page: 1, limit: limit ?? 20, totalPages: 1 });
    const [searchInput, setSearchInputState] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [initialLoading, setInitialLoading] = useState(true);
    const [isFetching, setIsFetching] = useState(false);
    const [error, setError] = useState(null);
    const [reloadTick, setReloadTick] = useState(0);

    const hasLoadedOnceRef = useRef(false);
    const serializedExtra = JSON.stringify(extraParams ?? null);

    useEffect(() => {
        const trimmed = searchInput.trim();
        if (trimmed === debouncedSearch) return undefined;
        const delay = trimmed === '' ? 0 : debounceMs;
        const timer = setTimeout(() => setDebouncedSearch(trimmed), delay);
        return () => clearTimeout(timer);
    }, [searchInput, debouncedSearch, debounceMs]);

    useEffect(() => {
        if (!enabled) return undefined;
        const controller = new AbortController();
        let active = true;

        Promise.resolve().then(async () => {
            if (!active) return;
            if (hasLoadedOnceRef.current) {
                setIsFetching(true);
            }
            setError(null);

            try {
                const params = {};
                const parsedExtra = serializedExtra !== 'null' ? JSON.parse(serializedExtra) : null;
                if (parsedExtra && typeof parsedExtra === 'object') {
                    Object.entries(parsedExtra).forEach(([key, value]) => {
                        if (value !== undefined && value !== null && value !== '') {
                            params[key] = value;
                        }
                    });
                }
                if (limit !== null && limit !== undefined) {
                    params.page = page;
                    params.limit = limit;
                }
                if (debouncedSearch) {
                    params.search = debouncedSearch;
                }

                const res = await api.get(endpoint, { params, signal: controller.signal });
                if (!active) return;

                const payload = res.data;
                const rows = Array.isArray(payload)
                    ? payload
                    : (Array.isArray(payload?.data) ? payload.data : []);
                const nextMeta = payload?.meta || {
                    total: rows.length,
                    page: 1,
                    limit: rows.length || limit || 20,
                    totalPages: 1,
                };

                hasLoadedOnceRef.current = true;
                setItems(rows);
                setMeta(nextMeta);
            } catch (err) {
                if (!active || err?.code === 'ERR_CANCELED' || err?.name === 'CanceledError' || err?.name === 'AbortError') {
                    return;
                }
                setError(err?.response?.data?.message || errorMessage);
            } finally {
                if (active && !controller.signal.aborted) {
                    setInitialLoading(false);
                    setIsFetching(false);
                }
            }
        });

        return () => {
            active = false;
            controller.abort();
        };
    }, [endpoint, enabled, page, limit, debouncedSearch, reloadTick, serializedExtra, errorMessage]);

    const setSearchInput = useCallback((value) => {
        setSearchInputState(value);
        setPage(1);
    }, []);

    const refresh = useCallback(() => {
        setReloadTick((tick) => tick + 1);
    }, []);

    const retry = useCallback(() => {
        if (!hasLoadedOnceRef.current) {
            setInitialLoading(true);
        }
        setError(null);
        setReloadTick((tick) => tick + 1);
    }, []);

    return {
        items,
        setItems,
        meta,
        page,
        setPage,
        searchInput,
        setSearchInput,
        debouncedSearch,
        initialLoading,
        isFetching,
        error,
        refresh,
        retry,
    };
}
