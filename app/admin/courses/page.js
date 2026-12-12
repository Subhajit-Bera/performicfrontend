"use client";
import React, { useState } from 'react';
import api from '../../utils/api';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import CourseForm from '../components/CourseForm';
import { TableSkeleton } from '@/app/components/Skeleton';
import useSearchableList from '@/app/hooks/useSearchableList';
import AdminSearchBar from '../components/AdminSearchBar';
import AdminPagination from '../components/AdminPagination';
import AdminErrorBanner from '../components/AdminErrorBanner';

export default function ManageCoursesPage() {
    const {
        items: courses,
        meta,
        setPage,
        searchInput,
        setSearchInput,
        debouncedSearch,
        initialLoading,
        isFetching,
        error,
        refresh,
        retry,
    } = useSearchableList('/admin/courses', {
        limit: 25,
        errorMessage: 'Failed to fetch courses.',
    });

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentCourse, setCurrentCourse] = useState(null);

    const handleOpenModal = (course = null) => {
        setCurrentCourse(course);
        setIsModalOpen(true);
        if (course) {
            api.get(`/admin/courses/${course.id}`)
                .then(({ data }) => setCurrentCourse(data))
                .catch((err) => toast.error(err.response?.data?.message || 'Could not load this course.'));
        }
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setCurrentCourse(null);
    };

    const handleSave = async (data) => {
        const promise = currentCourse
            ? api.put(`/admin/courses/${currentCourse.id}`, data)
            : api.post('/admin/courses', data);

        toast.promise(promise, {
            loading: currentCourse ? 'Updating course...' : 'Creating course...',
            success: () => {
                refresh();
                return `Course ${currentCourse ? 'updated' : 'created'} successfully.`;
            },
            error: (err) => err.response?.data?.message || 'An error occurred.',
        });

        await promise;
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this course?')) {
            toast.promise(api.delete(`/admin/courses/${id}`), {
                loading: 'Deleting course...',
                success: () => {
                    refresh();
                    return 'Course deleted successfully.';
                },
                error: 'Failed to delete course.',
            });
        }
    };

    return (
        <div>
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6 sm:mb-8">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold">Manage Career Options</h1>
                    <p className="text-sm text-text-secondary mt-1">
                        {meta.total} {meta.total === 1 ? 'career option' : 'career options'}
                    </p>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full lg:w-auto">
                    <AdminSearchBar
                        value={searchInput}
                        onChange={setSearchInput}
                        placeholder="Search career option or slug..."
                        searching={isFetching}
                        ariaLabel="Search career options"
                    />
                    <button onClick={() => handleOpenModal()} className="bg-accent hover:bg-accent-hover text-white font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-sm shrink-0">
                        <Plus size={18} /> Add Career Option
                    </button>
                </div>
            </div>

            <AdminErrorBanner error={error} onRetry={retry} />

            <div className={`bg-primary border border-secondary rounded-xl overflow-hidden shadow-sm transition-opacity duration-150 ${isFetching ? 'opacity-65' : 'opacity-100'}`}>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm min-w-[500px]">
                        <thead className="bg-secondary/50">
                            <tr>
                                <th className="p-4 font-semibold">Name</th>
                                <th className="p-4 font-semibold">Slug</th>
                                <th className="p-4 font-semibold">Icon</th>
                                <th className="p-4 font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {initialLoading ? (
                                <TableSkeleton rows={5} cols={4} colWidths={['35%', '30%', '20%', '15%']} />
                            ) : courses.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="text-center p-8 text-text-secondary">
                                        {debouncedSearch ? 'No career options match your search.' : 'No career options found.'}
                                    </td>
                                </tr>
                            ) : (
                                courses.map((course) => (
                                    <tr key={course.id} className="border-b border-secondary hover:bg-secondary/20 transition-colors">
                                        <td className="p-4 font-medium text-text">{course.name}</td>
                                        <td className="p-4 text-text-secondary">{course.slug}</td>
                                        <td className="p-4 text-text-secondary">{course.icon_name}</td>
                                        <td className="p-4">
                                            <div className="flex gap-2">
                                                <button onClick={() => handleOpenModal(course)} aria-label={`Edit ${course.name}`} className="text-text-secondary hover:text-accent p-1.5 rounded hover:bg-secondary/50 transition-colors">
                                                    <Edit size={16} aria-hidden="true" />
                                                </button>
                                                <button onClick={() => handleDelete(course.id)} aria-label={`Delete ${course.name}`} className="text-text-secondary hover:text-red-500 p-1.5 rounded hover:bg-secondary/50 transition-colors">
                                                    <Trash2 size={16} aria-hidden="true" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <AdminPagination meta={meta} onPageChange={setPage} />

            <AnimatePresence>
                {isModalOpen && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
                        <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="bg-primary rounded-2xl p-5 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl border border-secondary">
                            <h2 className="text-xl sm:text-2xl font-bold mb-6">{currentCourse ? 'Edit' : 'Add'} Career Option</h2>
                            <CourseForm course={currentCourse} onSave={handleSave} onDone={handleCloseModal} />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
