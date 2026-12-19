// "use client";
// import React, { useState, useEffect } from 'react';
// import api from '../../utils/api'
// import { toast } from 'sonner';
// import { Plus, Edit, Trash2, X, Check, Loader2 } from 'lucide-react';
// import Loader
//  from '@/app/components/Loader';
// export default function ManageStreamsPage() {
//     const [streams, setStreams] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [isAdding, setIsAdding] = useState(false);
//     const [newStreamName, setNewStreamName] = useState('');
//     const [editingStream, setEditingStream] = useState(null); // { id, name }

//     const fetchStreams = () => {
//         setLoading(true);
//         api.get('/admin/streams')
//             .then(res => setStreams(res.data))
//             .catch(() => toast.error("Failed to fetch streams."))
//             .finally(() => setLoading(false));
//     };

//     useEffect(() => {
//         fetchStreams();
//     }, []);

//     const handleAdd = async () => {
//         if (!newStreamName.trim()) return;
//         const addPromise = api.post('/admin/streams', { name: newStreamName });
//         toast.promise(addPromise, {
//             loading: 'Adding stream...',
//             success: () => {
//                 fetchStreams();
//                 setIsAdding(false);
//                 setNewStreamName('');
//                 return "Stream added successfully.";
//             },
//             error: (err) => err.response?.data?.message || "Failed to add stream."
//         });
//     };

//     const handleUpdate = async () => {
//         if (!editingStream.name.trim()) return;
//         const updatePromise = api.put(`/admin/streams/${editingStream.id}`, { name: editingStream.name });
//         toast.promise(updatePromise, {
//             loading: 'Updating stream...',
//             success: () => {
//                 fetchStreams();
//                 setEditingStream(null);
//                 return "Stream updated successfully.";
//             },
//             error: (err) => err.response?.data?.message || "Failed to update stream."
//         });
//     };

//     const handleDelete = (id) => {
//         if (window.confirm("Are you sure? Deleting a stream may affect linked universities.")) {
//             const deletePromise = api.delete(`/admin/streams/${id}`);
//             toast.promise(deletePromise, {
//                 loading: 'Deleting stream...',
//                 success: () => {
//                     fetchStreams();
//                     return "Stream deleted successfully.";
//                 },
//                 error: "Failed to delete stream."
//             });
//         }
//     };

//     return (
//         <div>
//             <div className="flex justify-between items-center mb-8">
//                 <h1 className="text-3xl font-bold">Manage Streams</h1>
//                 {!isAdding && (
//                     <button onClick={() => setIsAdding(true)} className="bg-accent hover:bg-accent-hover text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2">
//                         <Plus size={20} /> Add Stream
//                     </button>
//                 )}
//             </div>

//             <div className="bg-primary border border-secondary rounded-xl p-6">
//                 <div className="space-y-3">
//                     {loading && <Loader/>}
//                     {streams.map(stream => (
//                         <div key={stream.id} className="flex items-center justify-between bg-secondary/50 p-3 rounded-md">
//                             {editingStream?.id === stream.id ? (
//                                 <input
//                                     type="text"
//                                     value={editingStream.name}
//                                     onChange={(e) => setEditingStream(prev => ({ ...prev, name: e.target.value }))}
//                                     className="bg-background border border-secondary rounded-md px-2 py-1 flex-grow"
//                                 />
//                             ) : (
//                                 <span className="font-medium">{stream.name}</span>
//                             )}
//                             <div className="flex items-center gap-3">
//                                 {editingStream?.id === stream.id ? (
//                                     <>
//                                         <button onClick={handleUpdate} className="text-green-400"><Check size={18} /></button>
//                                         <button onClick={() => setEditingStream(null)} className="text-red-400"><X size={18} /></button>
//                                     </>
//                                 ) : (
//                                     <>
//                                         <button onClick={() => setEditingStream({ id: stream.id, name: stream.name })} className="text-text-secondary hover:text-accent"><Edit size={16} /></button>
//                                         <button onClick={() => handleDelete(stream.id)} className="text-text-secondary hover:text-red-500"><Trash2 size={16} /></button>
//                                     </>
//                                 )}
//                             </div>
//                         </div>
//                     ))}
//                     {isAdding && (
//                         <div className="flex items-center gap-2 bg-secondary/50 p-3 rounded-md">
//                             <input
//                                 type="text"
//                                 value={newStreamName}
//                                 onChange={(e) => setNewStreamName(e.target.value)}
//                                 placeholder="New stream name"
//                                 className="bg-background border border-secondary rounded-md px-2 py-1 flex-grow"
//                             />
//                             <button onClick={handleAdd} className="text-green-400"><Check size={18} /></button>
//                             <button onClick={() => setIsAdding(false)} className="text-red-400"><X size={18} /></button>
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// }



// "use client";
// import React, { useState, useEffect } from 'react';
// import api from '../../utils/api';
// import { toast } from 'sonner';
// import { Plus, Edit, Trash2, X, Check, Loader2 } from 'lucide-react';
// import { motion, AnimatePresence } from 'framer-motion';

// // Modal for Adding/Editing a Stream Name
// const StreamFormModal = ({ stream, onSave, onClose }) => {
//     const [name, setName] = useState('');
//     const [loading, setLoading] = useState(false);

//     useEffect(() => {
//         if (stream && stream.name) {
//             setName(stream.name);
//         }
//     }, [stream]);

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setLoading(true);
//         const promise = stream?.id
//             ? api.put(`/admin/streams/${stream.id}`, { name })
//             : api.post('/admin/streams', { name });
        
//         try {
//             await toast.promise(promise, {
//                 loading: stream?.id ? 'Updating stream...' : 'Adding stream...',
//                 success: `Stream ${stream?.id ? 'updated' : 'added'} successfully.`,
//                 error: (err) => err.response?.data?.message || 'An error occurred.'
//             });
//             onSave(); // This will close the modal and refresh the list
//         } catch (error) {
//             // Toast promise handles error display
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
//             <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="bg-primary rounded-2xl p-8 max-w-md w-full relative shadow-2xl border border-secondary">
//                 <h2 className="text-2xl font-bold mb-6">{stream?.id ? 'Edit' : 'Add New'} Stream</h2>
//                 <form onSubmit={handleSubmit} className="space-y-4">
//                     <input
//                         type="text"
//                         value={name}
//                         onChange={(e) => setName(e.target.value)}
//                         placeholder="Stream name (e.g., Engineering)"
//                         required
//                         className="w-full bg-secondary/50 border-2 border-secondary rounded-lg p-3 focus:outline-none focus:border-accent"
//                     />
//                     <div className="flex justify-end gap-4 pt-4">
//                         <button type="button" onClick={onClose} className="bg-secondary text-text font-bold py-2 px-4 rounded-lg">Cancel</button>
//                         <button type="submit" disabled={loading} className="bg-accent text-white font-bold py-2 px-6 rounded-lg flex items-center justify-center disabled:bg-accent/50">
//                             {loading ? <Loader2 className="animate-spin" /> : 'Save'}
//                         </button>
//                     </div>
//                 </form>
//             </motion.div>
//         </motion.div>
//     );
// };


// // Modal for Managing Courses within a Stream
// const ManageCoursesModal = ({ stream, onClose, onDone }) => {
//     const [allCourses, setAllCourses] = useState([]);
//     const [selectedCourseIds, setSelectedCourseIds] = useState([]);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         api.get('/admin/courses')
//            .then(res => setAllCourses(res.data))
//            .catch(() => toast.error("Could not load the list of available courses."))
//            .finally(() => setLoading(false));
        
//         if (stream && stream.course_ids) {
//             setSelectedCourseIds(stream.course_ids);
//         }
//     }, [stream]);

//     const handleCheckboxChange = (courseId) => {
//         setSelectedCourseIds(prev =>
//             prev.includes(courseId)
//                 ? prev.filter(id => id !== courseId)
//                 : [...prev, courseId]
//         );
//     };

//     const handleSave = () => {
//         const promise = api.put(`/admin/streams/${stream.id}/courses`, { course_ids: selectedCourseIds });
//         toast.promise(promise, {
//             loading: 'Updating associated courses...',
//             success: () => {
//                 onDone();
//                 return 'Courses for this stream have been updated successfully.';
//             },
//             error: 'Failed to update courses.'
//         });
//     };

//     return (
//         <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
//             <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="bg-primary rounded-2xl p-8 max-w-lg w-full relative shadow-2xl border border-secondary">
//                 <h2 className="text-2xl font-bold mb-6">Manage Courses for <span className="text-accent">{stream.name}</span></h2>
//                 {loading ? <div>Loading courses...</div> : (
//                     <div className="space-y-2 max-h-64 overflow-y-auto border border-secondary rounded-lg p-4">
//                         {allCourses.map(course => (
//                             <div key={course.id} className="flex items-center">
//                                 <input
//                                     type="checkbox"
//                                     id={`course-${course.id}`}
//                                     checked={selectedCourseIds.includes(course.id)}
//                                     onChange={() => handleCheckboxChange(course.id)}
//                                     className="h-4 w-4 rounded border-secondary text-accent focus:ring-accent"
//                                 />
//                                 <label htmlFor={`course-${course.id}`} className="ml-3 text-sm text-text">{course.name}</label>
//                             </div>
//                         ))}
//                     </div>
//                 )}
//                 <div className="flex justify-end gap-4 pt-6">
//                     <button type="button" onClick={onClose} className="bg-secondary text-text font-bold py-2 px-4 rounded-lg">Cancel</button>
//                     <button onClick={handleSave} className="bg-accent text-white font-bold py-2 px-6 rounded-lg">Save Changes</button>
//                 </div>
//             </motion.div>
//         </motion.div>
//     );
// };


// export default function ManageStreamsPage() {
//     const [streams, setStreams] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [isFormModalOpen, setIsFormModalOpen] = useState(false);
//     const [currentStream, setCurrentStream] = useState(null);
//     const [isCoursesModalOpen, setIsCoursesModalOpen] = useState(false);

//     const fetchStreams = () => {
//         setLoading(true);
//         api.get('/admin/streams')
//             .then(res => setStreams(res.data))
//             .catch(() => toast.error("Failed to fetch streams."))
//             .finally(() => setLoading(false));
//     };

//     useEffect(() => { fetchStreams(); }, []);
    
//     const handleOpenFormModal = (stream = null) => {
//         setCurrentStream(stream);
//         setIsFormModalOpen(true);
//     };

//     const handleOpenCoursesModal = (stream) => {
//         setCurrentStream(stream);
//         setIsCoursesModalOpen(true);
//     };

//     const handleDelete = (id) => {
//         if (window.confirm("Are you sure? Deleting a stream will also remove its course associations.")) {
//             toast.promise(api.delete(`/admin/streams/${id}`), {
//                 loading: 'Deleting stream...',
//                 success: () => {
//                     fetchStreams();
//                     return "Stream deleted successfully.";
//                 },
//                 error: "Failed to delete stream."
//             });
//         }
//     };

//     return (
//         <div>
//             <div className="flex justify-between items-center mb-8">
//                 <h1 className="text-3xl font-bold">Manage Streams & Courses</h1>
//                 <button onClick={() => handleOpenFormModal()} className="bg-accent hover:bg-accent-hover text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2">
//                     <Plus size={20} /> Add New Stream
//                 </button>
//             </div>
            
//             <div className="bg-primary border border-secondary rounded-xl p-6">
//                 <div className="space-y-3">
//                     {loading ? ( <div>Loading streams...</div> ) :
//                      streams.map(stream => (
//                         <div key={stream.id} className="flex items-center justify-between bg-secondary/50 p-3 rounded-md">
//                             <span className="font-medium">{stream.name}</span>
//                             <div className="flex items-center gap-4">
//                                 <button onClick={() => handleOpenCoursesModal(stream)} className="text-accent hover:underline text-xs font-bold">MANAGE COURSES</button>
//                                 <div className="flex items-center gap-3">
//                                     <button onClick={() => handleOpenFormModal(stream)} className="text-text-secondary hover:text-accent"><Edit size={16} /></button>
//                                     <button onClick={() => handleDelete(stream.id)} className="text-text-secondary hover:text-red-500"><Trash2 size={16} /></button>
//                                 </div>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </div>

//             <AnimatePresence>
//                 {isFormModalOpen && (
//                     <StreamFormModal 
//                         stream={currentStream}
//                         onClose={() => setIsFormModalOpen(false)}
//                         onSave={() => {
//                             setIsFormModalOpen(false);
//                             fetchStreams();
//                         }}
//                     />
//                 )}
//             </AnimatePresence>

//              <AnimatePresence>
//                 {isCoursesModalOpen && (
//                     <ManageCoursesModal 
//                         stream={currentStream} 
//                         onClose={() => setIsCoursesModalOpen(false)}
//                         onDone={() => {
//                             setIsCoursesModalOpen(false);
//                             fetchStreams();
//                         }}
//                     />
//                 )}
//             </AnimatePresence>
//         </div>
//     );
// }













"use client";
import React, { useState, useEffect } from 'react';
import api from '../../utils/api';
import { toast } from 'sonner';
import { Plus, Edit, Trash2, Loader2, BookCopy } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { StreamListSkeleton } from '@/app/components/Skeleton';
import useSearchableList from '@/app/hooks/useSearchableList';
import AdminSearchBar from '../components/AdminSearchBar';
import AdminErrorBanner from '../components/AdminErrorBanner';

// Modal for Adding/Editing a Stream Name
const StreamFormModal = ({ stream, onSave, onClose }) => {
    const [name, setName] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!stream?.name) return undefined;
        const id = requestAnimationFrame(() => setName(stream.name));
        return () => cancelAnimationFrame(id);
    }, [stream]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const promise = stream?.id
            ? api.put(`/admin/streams/${stream.id}`, { name })
            : api.post('/admin/streams', { name });
        
        try {
            await toast.promise(promise, {
                loading: stream?.id ? 'Updating stream...' : 'Adding stream...',
                success: `Stream ${stream?.id ? 'updated' : 'added'} successfully.`,
                error: (err) => err.response?.data?.message || 'An error occurred.'
            });
            onSave(); // This will close the modal and refresh the list
        } catch (error) {
            // Toast promise handles the error display
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="bg-primary rounded-2xl p-8 max-w-md w-full relative shadow-2xl border border-secondary">
                <h2 className="text-2xl font-bold mb-6">{stream?.id ? 'Edit' : 'Add New'} Stream</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Stream name (e.g., Engineering)"
                        required
                        className="w-full bg-secondary/50 border-2 border-secondary rounded-lg p-3 focus:outline-none focus:border-accent"
                    />
                    <div className="flex justify-end gap-4 pt-4">
                        <button type="button" onClick={onClose} className="bg-secondary text-text font-bold py-2 px-4 rounded-lg">Cancel</button>
                        <button type="submit" disabled={loading} className="bg-accent text-white font-bold py-2 px-6 rounded-lg flex items-center justify-center disabled:bg-accent/50">
                            {loading ? <Loader2 className="animate-spin" /> : 'Save'}
                        </button>
                    </div>
                </form>
            </motion.div>
        </motion.div>
    );
};


// Modal for Managing Courses within a Stream
const ManageCoursesModal = ({ stream, onClose, onDone }) => {
    const [allCourses, setAllCourses] = useState([]);
    const [selectedCourseIds, setSelectedCourseIds] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/admin/courses', { params: { limit: 100 } })
           .then(res => {
               const list = Array.isArray(res.data?.data) ? res.data.data : (Array.isArray(res.data) ? res.data : []);
               setAllCourses(list);
           })
           .catch(() => toast.error("Could not load the list of available courses."))
           .finally(() => setLoading(false));
        
        const id = requestAnimationFrame(() => {
            if (stream && stream.course_ids) {
                setSelectedCourseIds(Array.isArray(stream.course_ids) ? stream.course_ids : []);
            } else {
                setSelectedCourseIds([]);
            }
        });
        return () => cancelAnimationFrame(id);
    }, [stream]);

    const handleCheckboxChange = (courseId) => {
        setSelectedCourseIds(prev =>
            prev.includes(courseId)
                ? prev.filter(id => id !== courseId)
                : [...prev, courseId]
        );
    };

    const handleSave = () => {
        const promise = api.put(`/admin/streams/${stream.id}/courses`, { course_ids: selectedCourseIds });
        toast.promise(promise, {
            loading: 'Updating associated courses...',
            success: () => {
                onDone();
                return 'Courses for this stream have been updated successfully.';
            },
            error: 'Failed to update courses.'
        });
    };

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="bg-primary rounded-2xl p-5 sm:p-8 max-w-lg w-full max-h-[90vh] flex flex-col relative shadow-2xl border border-secondary">
                <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Manage Courses for <span className="text-accent">{stream?.name}</span></h2>
                {loading ? (
                    <div className="space-y-3 p-4">
                        {[0, 1, 2, 3].map(i => (
                            <div key={i} className="flex items-center gap-3">
                                <div className="h-4 w-4 rounded bg-ink-700 animate-pulse" />
                                <div className="h-4 w-40 rounded bg-ink-700/80 animate-pulse" />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="space-y-2 flex-1 overflow-y-auto border border-secondary rounded-lg p-4 min-h-[120px] max-h-72">
                        {Array.isArray(allCourses) && allCourses.length > 0 ? (
                            allCourses.map(course => (
                                <div key={course.id} className="flex items-center py-1">
                                    <input
                                        type="checkbox"
                                        id={`course-${course.id}`}
                                        checked={selectedCourseIds.includes(course.id)}
                                        onChange={() => handleCheckboxChange(course.id)}
                                        className="h-4 w-4 rounded border-secondary text-accent focus:ring-accent"
                                    />
                                    <label htmlFor={`course-${course.id}`} className="ml-3 text-sm text-text cursor-pointer select-none">{course.name}</label>
                                </div>
                            ))
                        ) : (
                            <div className="text-sm text-text-secondary p-2">No career courses found.</div>
                        )}
                    </div>
                )}
                <div className="flex justify-end gap-3 sm:gap-4 pt-6">
                    <button type="button" onClick={onClose} className="bg-secondary text-text font-bold py-2 px-4 rounded-lg text-sm sm:text-base">Cancel</button>
                    <button onClick={handleSave} className="bg-accent hover:bg-accent-hover text-white font-bold py-2 px-6 rounded-lg text-sm sm:text-base">Save Changes</button>
                </div>
            </motion.div>
        </motion.div>
    );
};


export default function ManageStreamsPage() {
    const {
        items: streams,
        searchInput,
        setSearchInput,
        debouncedSearch,
        initialLoading,
        isFetching,
        error,
        refresh,
        retry,
    } = useSearchableList('/admin/streams', {
        limit: null,
        errorMessage: 'Could not load streams.',
    });

    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [currentStream, setCurrentStream] = useState(null);
    const [isCoursesModalOpen, setIsCoursesModalOpen] = useState(false);

    const handleOpenFormModal = (stream = null) => {
        setCurrentStream(stream);
        setIsFormModalOpen(true);
    };

    const handleOpenCoursesModal = (stream) => {
        setCurrentStream(stream);
        setIsCoursesModalOpen(true);
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure? Deleting a stream will also remove its course associations.")) {
            toast.promise(api.delete(`/admin/streams/${id}`), {
                loading: 'Deleting stream...',
                success: () => {
                    refresh();
                    return "Stream deleted successfully.";
                },
                error: "Failed to delete stream."
            });
        }
    };

    return (
        <div>
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6 sm:mb-8">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold">Manage Streams & Courses</h1>
                    <p className="text-sm text-text-secondary mt-1">
                        {streams.length} {streams.length === 1 ? 'stream' : 'streams'}
                    </p>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full lg:w-auto">
                    <AdminSearchBar
                        value={searchInput}
                        onChange={setSearchInput}
                        placeholder="Search stream name..."
                        searching={isFetching}
                        ariaLabel="Search streams"
                    />
                    <button onClick={() => handleOpenFormModal()} className="bg-accent hover:bg-accent-hover text-white font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-sm shrink-0">
                        <Plus size={18} /> Add New Stream
                    </button>
                </div>
            </div>

            <AdminErrorBanner error={error} onRetry={retry} />

            <div className={`bg-primary border border-secondary rounded-xl p-4 sm:p-6 shadow-sm transition-opacity duration-150 ${isFetching ? 'opacity-65' : 'opacity-100'}`}>
                <div className="space-y-3">
                    {initialLoading ? ( <StreamListSkeleton count={5} /> ) :
                     streams.length === 0 ? (
                        <p className="text-center text-sm text-text-secondary py-6">
                            {debouncedSearch ? 'No streams match your search.' : 'No streams found.'}
                        </p>
                     ) :
                     streams.map(stream => (
                        <div key={stream.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-secondary/50 p-3.5 sm:p-4 rounded-lg gap-3">
                            <span className="font-medium text-sm sm:text-base">{stream.name}</span>
                            <div className="flex items-center gap-3 sm:gap-4 flex-wrap w-full sm:w-auto justify-between sm:justify-end">
                                <button onClick={() => handleOpenCoursesModal(stream)} className="text-accent hover:underline text-xs font-bold flex items-center gap-1.5"><BookCopy size={14} /> MANAGE COURSES</button>
                                <div className="flex items-center gap-2">
                                    <button onClick={() => handleOpenFormModal(stream)} aria-label={`Edit ${stream.name}`} className="text-text-secondary hover:text-accent p-1.5 rounded hover:bg-secondary transition-colors"><Edit size={16} aria-hidden="true" /></button>
                                    <button onClick={() => handleDelete(stream.id)} aria-label={`Delete ${stream.name}`} className="text-text-secondary hover:text-red-500 p-1.5 rounded hover:bg-secondary transition-colors"><Trash2 size={16} aria-hidden="true" /></button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {isFormModalOpen && (
                    <StreamFormModal 
                        stream={currentStream}
                        onClose={() => setIsFormModalOpen(false)}
                        onSave={() => {
                            setIsFormModalOpen(false);
                            refresh();
                        }}
                    />
                )}
            </AnimatePresence>

             <AnimatePresence>
                {isCoursesModalOpen && (
                    <ManageCoursesModal 
                        stream={currentStream} 
                        onClose={() => setIsCoursesModalOpen(false)}
                        onDone={() => {
                            setIsCoursesModalOpen(false);
                            refresh();
                        }}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}