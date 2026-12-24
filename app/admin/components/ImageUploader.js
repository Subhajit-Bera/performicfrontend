"use client";
import React, { useRef, useState } from 'react';
import { UploadCloud, Loader2, Trash2, Link2, RefreshCw, ArrowUp, ArrowDown } from 'lucide-react';
import { toast } from 'sonner';
import api from '../../utils/api';
import { validateImageFile, UPLOAD_RULES } from '../../utils/media';

// Sending many photos on a slow connection takes longer than the usual one-minute limit.
const UPLOAD_TIMEOUT_MS = 5 * 60 * 1000;
// Keeps one request below the 100 MB that Cloudflare accepts.
const MAX_PHOTOS_PER_UPLOAD = 12;

export function SingleImageUploader({
    label,
    category,
    value,
    onChange,
    onTrackSessionUpload,
    onDiscardSessionUpload,
    aspectClass = 'aspect-[16/9] max-w-md',
    contain = false,
}) {
    const inputRef = useRef(null);
    const [dragging, setDragging] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [showUrlFallback, setShowUrlFallback] = useState(false);
    const rule = UPLOAD_RULES[category] || { maxMbLabel: '5 MB', label: 'image' };

    const handleFile = async (file) => {
        const error = validateImageFile(file, category);
        if (error) {
            toast.error(error);
            return;
        }
        const formData = new FormData();
        formData.append('category', category);
        formData.append('file', file);

        setUploading(true);
        setProgress(0);
        try {
            const { data } = await api.post('/admin/uploads', formData, {
                timeout: UPLOAD_TIMEOUT_MS,
                onUploadProgress: (evt) => {
                    if (evt.total) setProgress(Math.round((evt.loaded / evt.total) * 100));
                },
            });
            if (value) onDiscardSessionUpload?.(value);
            onTrackSessionUpload?.(data.url);
            onChange(data.url);
            toast.success(`${label} uploaded (WebP, ${Math.round(data.size / 1024)} KB)`);
        } catch (err) {
            toast.error(err?.response?.data?.message || `Failed to upload ${rule.label}.`);
        } finally {
            setUploading(false);
            setProgress(0);
            if (inputRef.current) inputRef.current.value = '';
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setDragging(false);
        const file = e.dataTransfer?.files?.[0];
        if (file) handleFile(file);
    };

    const handleRemove = () => {
        if (value) onDiscardSessionUpload?.(value);
        onChange('');
    };

    return (
        <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="block text-sm font-medium text-text-secondary">{label}</span>
                <button
                    type="button"
                    onClick={() => setShowUrlFallback((s) => !s)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-text-secondary hover:text-accent transition-colors"
                >
                    <Link2 size={13} /> {showUrlFallback ? 'Hide URL input' : 'Use image URL instead'}
                </button>
            </div>

            <input
                ref={inputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFile(file);
                }}
            />

            {value ? (
                <div className="space-y-2.5">
                    <div
                        className={`relative overflow-hidden rounded-xl border border-secondary ${aspectClass} ${
                            contain
                                ? 'bg-[linear-gradient(45deg,#e2e8f0_25%,transparent_25%),linear-gradient(-45deg,#e2e8f0_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#e2e8f0_75%),linear-gradient(-45deg,transparent_75%,#e2e8f0_75%)] bg-[length:16px_16px] bg-[position:0_0,0_8px,8px_-8px,-8px_0] dark:bg-ink-700 p-4 flex items-center justify-center'
                                : 'bg-ink-700/40'
                        }`}
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={value}
                            alt={label}
                            className={contain ? 'max-h-full max-w-full object-contain' : 'h-full w-full object-cover'}
                        />
                        {uploading && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/60 text-white">
                                <Loader2 size={24} className="animate-spin" />
                                <span className="text-xs font-semibold">Uploading{progress > 0 ? ` ${progress}%` : '...'}</span>
                            </div>
                        )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <button
                            type="button"
                            disabled={uploading}
                            onClick={() => inputRef.current?.click()}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-secondary bg-secondary/40 px-3 py-1.5 text-xs font-semibold text-text hover:bg-secondary/70 disabled:opacity-50"
                        >
                            <RefreshCw size={13} /> Replace image
                        </button>
                        <button
                            type="button"
                            disabled={uploading}
                            onClick={handleRemove}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-1.5 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-500/20 disabled:opacity-50"
                        >
                            <Trash2 size={13} /> Remove
                        </button>
                    </div>
                </div>
            ) : (
                <div
                    role="button"
                    tabIndex={0}
                    onClick={() => !uploading && inputRef.current?.click()}
                    onKeyDown={(e) => {
                        if ((e.key === 'Enter' || e.key === ' ') && !uploading) {
                            e.preventDefault();
                            inputRef.current?.click();
                        }
                    }}
                    onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={handleDrop}
                    className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 text-center transition-colors ${
                        dragging
                            ? 'border-accent bg-accent/10'
                            : 'border-secondary bg-secondary/20 hover:border-accent/60 hover:bg-secondary/35'
                    }`}
                >
                    {uploading ? (
                        <>
                            <Loader2 size={28} className="animate-spin text-accent" />
                            <p className="mt-2 text-sm font-semibold text-text">
                                Uploading &amp; converting to WebP{progress > 0 ? ` (${progress}%)` : '...'}
                            </p>
                        </>
                    ) : (
                        <>
                            <UploadCloud size={28} className="text-accent" />
                            <p className="mt-2 text-sm font-semibold text-text">
                                Drag &amp; drop or click to upload {rule.label}
                            </p>
                            <p className="mt-1 text-xs text-text-secondary">
                                JPEG, PNG, or WebP · Max {rule.maxMbLabel} · Converted automatically to WebP
                            </p>
                        </>
                    )}
                </div>
            )}

            {showUrlFallback && (
                <input
                    type="url"
                    value={value || ''}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder="https://..."
                    className="w-full rounded-lg border-2 border-secondary bg-secondary/50 p-2.5 text-sm focus:border-accent focus:outline-none"
                />
            )}
        </div>
    );
}

export function GalleryUploader({
    photos = [],
    onChange,
    onTrackSessionUpload,
    onDiscardSessionUpload,
    maxPhotos = 24,
}) {
    const inputRef = useRef(null);
    const [dragging, setDragging] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [showUrlForm, setShowUrlForm] = useState(false);

    const handleFiles = async (fileList) => {
        const incoming = Array.from(fileList || []);
        if (incoming.length === 0) return;

        const remaining = maxPhotos - photos.length;
        if (remaining <= 0) {
            toast.error(`Maximum of ${maxPhotos} gallery photos reached.`);
            return;
        }
        if (Math.min(incoming.length, remaining) > MAX_PHOTOS_PER_UPLOAD) {
            toast.error(`Please add at most ${MAX_PHOTOS_PER_UPLOAD} photos at a time.`);
            if (inputRef.current) inputRef.current.value = '';
            return;
        }
        const selected = incoming.slice(0, remaining);
        for (const file of selected) {
            const err = validateImageFile(file, 'university-gallery');
            if (err) {
                toast.error(`${file.name}: ${err}`);
                return;
            }
        }

        const formData = new FormData();
        formData.append('category', 'university-gallery');
        selected.forEach((file) => formData.append('files', file));

        setUploading(true);
        setProgress(0);
        try {
            const { data } = await api.post('/admin/uploads', formData, {
                timeout: UPLOAD_TIMEOUT_MS,
                onUploadProgress: (evt) => {
                    if (evt.total) setProgress(Math.round((evt.loaded / evt.total) * 100));
                },
            });
            const uploadedItems = Array.isArray(data?.items) ? data.items : (data?.url ? [data] : []);
            uploadedItems.forEach((item) => onTrackSessionUpload?.(item.url));
            const next = [
                ...photos,
                ...uploadedItems.map((item) => ({ url: item.url, caption: '' })),
            ];
            onChange(next);
            toast.success(`Uploaded ${uploadedItems.length} gallery photo${uploadedItems.length === 1 ? '' : 's'}.`);
        } catch (err) {
            toast.error(err?.response?.data?.message || 'Failed to upload gallery photos.');
        } finally {
            setUploading(false);
            setProgress(0);
            if (inputRef.current) inputRef.current.value = '';
        }
    };

    const movePhoto = (index, delta) => {
        const target = index + delta;
        if (target < 0 || target >= photos.length) return;
        const next = [...photos];
        [next[index], next[target]] = [next[target], next[index]];
        onChange(next);
    };

    const removePhoto = (index) => {
        const item = photos[index];
        if (item?.url) onDiscardSessionUpload?.(item.url);
        onChange(photos.filter((_, i) => i !== index));
    };

    const updateCaption = (index, caption) => {
        onChange(photos.map((item, i) => (i === index ? { ...item, caption } : item)));
    };

    const updateUrl = (index, url) => {
        onChange(photos.map((item, i) => (i === index ? { ...item, url } : item)));
    };

    const addEmptyUrlRow = () => {
        onChange([...photos, { url: '', caption: '' }]);
        setShowUrlForm(true);
    };

    return (
        <div className="space-y-4">
            <input
                ref={inputRef}
                type="file"
                multiple
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={(e) => handleFiles(e.target.files)}
            />

            <div
                role="button"
                tabIndex={0}
                onClick={() => !uploading && inputRef.current?.click()}
                onKeyDown={(e) => {
                    if ((e.key === 'Enter' || e.key === ' ') && !uploading) {
                        e.preventDefault();
                        inputRef.current?.click();
                    }
                }}
                onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => {
                    e.preventDefault();
                    setDragging(false);
                    handleFiles(e.dataTransfer?.files);
                }}
                className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-5 text-center transition-colors ${
                    dragging
                        ? 'border-accent bg-accent/10'
                        : 'border-secondary bg-secondary/20 hover:border-accent/60 hover:bg-secondary/35'
                }`}
            >
                {uploading ? (
                    <>
                        <Loader2 size={26} className="animate-spin text-accent" />
                        <p className="mt-2 text-sm font-semibold text-text">
                            Uploading gallery photos{progress > 0 ? ` (${progress}%)` : '...'}
                        </p>
                    </>
                ) : (
                    <>
                        <UploadCloud size={26} className="text-accent" />
                        <p className="mt-2 text-sm font-semibold text-text">
                            Drag &amp; drop one or multiple campus photos
                        </p>
                        <p className="mt-1 text-xs text-text-secondary">
                            JPEG, PNG, or WebP · Max 5 MB each · {MAX_PHOTOS_PER_UPLOAD} at a time · Up to {maxPhotos} photos ({photos.length} added)
                        </p>
                    </>
                )}
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3">
                <button
                    type="button"
                    onClick={() => setShowUrlForm((v) => !v)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-text-secondary hover:text-accent"
                >
                    <Link2 size={13} /> {showUrlForm ? 'Hide URL fields' : 'Edit URLs manually'}
                </button>
                <button
                    type="button"
                    onClick={addEmptyUrlRow}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:text-accent-hover"
                >
                    + Add URL manually
                </button>
            </div>

            {photos.length > 0 && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {photos.map((photo, index) => (
                        <div key={`${photo.url || 'empty'}-${index}`} className="rounded-xl border border-secondary/70 bg-secondary/20 p-3 space-y-2.5">
                            <div className="flex items-start gap-3">
                                <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-lg border border-secondary bg-ink-700/40 flex items-center justify-center text-xs text-text-secondary">
                                    {photo.url ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img src={photo.url} alt={photo.caption || `Gallery photo ${index + 1}`} className="h-full w-full object-cover" />
                                    ) : (
                                        <span>No preview</span>
                                    )}
                                </div>
                                <div className="min-w-0 flex-1 space-y-2">
                                    <input
                                        type="text"
                                        value={photo.caption || ''}
                                        onChange={(e) => updateCaption(index, e.target.value)}
                                        placeholder="Caption (e.g. Central Library)"
                                        className="w-full rounded-lg border border-secondary bg-secondary/50 px-2.5 py-1.5 text-xs focus:border-accent focus:outline-none"
                                    />
                                    <div className="flex items-center gap-1.5">
                                        <button
                                            type="button"
                                            disabled={index === 0}
                                            onClick={() => movePhoto(index, -1)}
                                            aria-label={`Move photo ${index + 1} up`}
                                            className="rounded border border-secondary p-1 text-text-secondary hover:text-text disabled:opacity-35"
                                        >
                                            <ArrowUp size={13} />
                                        </button>
                                        <button
                                            type="button"
                                            disabled={index === photos.length - 1}
                                            onClick={() => movePhoto(index, 1)}
                                            aria-label={`Move photo ${index + 1} down`}
                                            className="rounded border border-secondary p-1 text-text-secondary hover:text-text disabled:opacity-35"
                                        >
                                            <ArrowDown size={13} />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => removePhoto(index)}
                                            aria-label={`Remove photo ${index + 1}`}
                                            className="ml-auto inline-flex items-center gap-1 rounded border border-red-500/30 bg-red-500/10 px-2 py-1 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-500/20"
                                        >
                                            <Trash2 size={12} /> Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                            {showUrlForm && (
                                <input
                                    type="url"
                                    value={photo.url || ''}
                                    onChange={(e) => updateUrl(index, e.target.value)}
                                    placeholder="https://..."
                                    className="w-full rounded-lg border border-secondary bg-secondary/50 px-2.5 py-1.5 text-xs focus:border-accent focus:outline-none"
                                />
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
