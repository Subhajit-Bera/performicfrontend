// "use client";
// import React, { useState, useEffect, useMemo } from 'react';
// import Header from '../components/Header';
// import Footer from '../components/Footer';
// import UniversityCard from '../components/UniversityCard';
// import api from '../utils/api';
// import { Search, SlidersHorizontal } from 'lucide-react';

// export default function UniversitiesPage() {
//     const [universities, setUniversities] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [searchTerm, setSearchTerm] = useState('');
//     const [streamFilter, setStreamFilter] = useState('All');

//     useEffect(() => {
//         const fetchUniversities = async () => {
//             try {
//                 const { data } = await api.get('/universities');
//                 setUniversities(data);
//             } catch (error) {
//                 console.error("Failed to fetch universities", error);
//             } finally {
//                 setLoading(false);
//             }
//         };
//         fetchUniversities();
//     }, []);

//     const filteredUniversities = useMemo(() => {
//         return universities.filter(uni => {
//             const matchesSearch = uni.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
//                                   uni.location.toLowerCase().includes(searchTerm.toLowerCase());
//             const matchesStream = streamFilter === 'All' || uni.stream === streamFilter;
//             return matchesSearch && matchesStream;
//         });
//     }, [universities, searchTerm, streamFilter]);

//     const streams = ['All', 'Engineering', 'Medical', 'Management', 'Arts'];

//     return (
//         <>
//             <Header />
//             <main className="pt-24 min-h-screen bg-slate-900">
//                 <div className="container mx-auto px-6 py-12">
//                     <h1 className="text-4xl font-bold text-center mb-4">Find Your University</h1>
//                     <p className="text-slate-400 text-center mb-8 max-w-2xl mx-auto">
//                         Explore our curated list of top institutions. Use the filters below to find the perfect match for your career goals.
//                     </p>

//                     {/* Filter Section */}
//                     <div className="sticky top-20 z-40 bg-slate-900/80 backdrop-blur-sm py-4 mb-8 rounded-lg">
//                         <div className="flex flex-col md:flex-row gap-4">
//                             <div className="relative flex-grow">
//                                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
//                                 <input
//                                     type="text"
//                                     placeholder="Search by name or location..."
//                                     value={searchTerm}
//                                     onChange={(e) => setSearchTerm(e.target.value)}
//                                     className="w-full bg-slate-800 border-2 border-slate-700 rounded-lg p-3 pl-12 focus:outline-none focus:border-cyan-500 transition-colors"
//                                 />
//                             </div>
//                             <div className="relative flex-shrink-0">
//                                 <SlidersHorizontal className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
//                                 <select
//                                     value={streamFilter}
//                                     onChange={(e) => setStreamFilter(e.target.value)}
//                                     className="w-full md:w-auto bg-slate-800 border-2 border-slate-700 rounded-lg p-3 pl-12 appearance-none focus:outline-none focus:border-cyan-500 transition-colors"
//                                 >
//                                     {streams.map(stream => <option key={stream} value={stream}>{stream}</option>)}
//                                 </select>
//                             </div>
//                         </div>
//                     </div>

//                     {/* University Grid */}
//                     {loading ? (
//                         <div className="text-center py-10">Loading universities...</div>
//                     ) : (
//                         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
//                             {filteredUniversities.length > 0 ? (
//                                 filteredUniversities.map(uni => <UniversityCard key={uni.id} university={uni} />)
//                             ) : (
//                                 <p className="col-span-full text-center text-slate-400 py-10">No universities match your criteria.</p>
//                             )}
//                         </div>
//                     )}
//                 </div>
//             </main>
//             <Footer />
//         </>
//     );
// }




// "use client";
// import React, { useState, useEffect, useMemo } from 'react';
// import Header from '../components/Header';
// import Footer from '../components/Footer';
// import UniversityCard from '../components/UniversityCard';
// import api from '../utils/api';
// import { Search, SlidersHorizontal } from 'lucide-react';

// export default function UniversitiesPage() {
//     const [universities, setUniversities] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [searchTerm, setSearchTerm] = useState('');
//     const [streamFilter, setStreamFilter] = useState('All');

//     useEffect(() => {
//         const fetchUniversities = async () => {
//             try {
//                 const { data } = await api.get('/universities');
//                 setUniversities(data);
//             } catch (error) {
//                 console.error("Failed to fetch universities", error);
//             } finally {
//                 setLoading(false);
//             }
//         };
//         fetchUniversities();
//     }, []);

//     const filteredUniversities = useMemo(() => {
//         return universities.filter(uni => {
//             const matchesSearch = uni.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
//                                   uni.location.toLowerCase().includes(searchTerm.toLowerCase());
//             const matchesStream = streamFilter === 'All' || uni.stream === streamFilter;
//             return matchesSearch && matchesStream;
//         });
//     }, [universities, searchTerm, streamFilter]);

//     const streams = ['All', 'Engineering', 'Medical', 'Management', 'Arts'];

//     return (
//         <>
//             <Header />
//             <main className="pt-24 min-h-screen bg-background">
//                 <div className="container mx-auto px-6 py-12">
//                     <h1 className="text-4xl font-bold text-center mb-4">Find Your University</h1>
//                     <p className="text-text-secondary text-center mb-8 max-w-2xl mx-auto">
//                         Explore our curated list of top institutions. Use the filters below to find the perfect match.
//                     </p>

//                     <div className="sticky top-20 z-40 bg-background/80 backdrop-blur-sm py-4 mb-8 rounded-lg">
//                         <div className="flex flex-col md:flex-row gap-4">
//                             <div className="relative flex-grow">
//                                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
//                                 <input
//                                     type="text"
//                                     placeholder="Search by name or location..."
//                                     value={searchTerm}
//                                     onChange={(e) => setSearchTerm(e.target.value)}
//                                     className="w-full bg-primary border-2 border-secondary rounded-lg p-3 pl-12 focus:outline-none focus:border-accent"
//                                 />
//                             </div>
//                             <div className="relative flex-shrink-0">
//                                 <SlidersHorizontal className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
//                                 <select
//                                     value={streamFilter}
//                                     onChange={(e) => setStreamFilter(e.target.value)}
//                                     className="w-full md:w-auto bg-primary border-2 border-secondary rounded-lg p-3 pl-12 appearance-none focus:outline-none focus:border-accent"
//                                 >
//                                     {streams.map(stream => <option key={stream} value={stream}>{stream}</option>)}
//                                 </select>
//                             </div>
//                         </div>
//                     </div>

//                     {loading ? (
//                         <div className="text-center py-10">Loading universities...</div>
//                     ) : (
//                         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
//                             {filteredUniversities.length > 0 ? (
//                                 filteredUniversities.map(uni => <UniversityCard key={uni.id} university={uni} />)
//                             ) : (
//                                 <p className="col-span-full text-center text-text-secondary py-10">No universities match your criteria.</p>
//                             )}
//                         </div>
//                     )}
//                 </div>
//             </main>
//             <Footer />
//         </>
//     );
// }



// "use client";
// import React, { useState, useEffect, useMemo, Suspense } from 'react';
// import { useSearchParams } from 'next/navigation';
// import Header from '../components/Header';
// import Footer from '../components/Footer';
// import UniversityCard from '../components/UniversityCard';
// import api from '../utils/api';
// import { Search, SlidersHorizontal } from 'lucide-react';
// import Loader from '@/app/components/Loader';

// // A new component to handle the logic, wrapped in Suspense
// const UniversityFilterComponent = () => {
//     const [universities, setUniversities] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [searchTerm, setSearchTerm] = useState('');
//     const [streamFilter, setStreamFilter] = useState('All');

//     const searchParams = useSearchParams();
//     const streamQuery = searchParams.get('stream');

//     useEffect(() => {
//         // Set the filter from the URL query on initial load
//         if (streamQuery) {
//             // A simple way to convert slug back to title case for matching
//             const formattedStream = streamQuery.charAt(0).toUpperCase() + streamQuery.slice(1);
//             setStreamFilter(formattedStream);
//         }

//         const fetchUniversities = async () => {
//             try {
//                 const { data } = await api.get('/universities');
//                 setUniversities(data);
//             } catch (error) {
//                 console.error("Failed to fetch universities", error);
//             } finally {
//                 setLoading(false);
//             }
//         };
//         fetchUniversities();
//     }, [streamQuery]);

//     const filteredUniversities = useMemo(() => {
//         return universities.filter(uni => {
//             const matchesSearch = uni.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
//                                   uni.location.toLowerCase().includes(searchTerm.toLowerCase());

//             // THE FIX: Check if the university's 'streams' array includes the filter
//             const matchesStream = streamFilter === 'All' || (uni.streams && uni.streams.includes(streamFilter));

//             return matchesSearch && matchesStream;
//         });
//     }, [universities, searchTerm, streamFilter]);

//     // Create a unique list of all available streams from the fetched universities
//     const allStreams = useMemo(() => {
//         const streamSet = new Set(['All']);
//         universities.forEach(uni => {
//             if (uni.streams) {
//                 uni.streams.forEach(stream => streamSet.add(stream));
//             }
//         });
//         return Array.from(streamSet);
//     }, [universities]);

//     return (
//         <div className="container mx-auto px-6 py-12">
//             <h1 className="text-4xl font-bold text-center mb-4">Find Your University</h1>
//             <p className="text-text-secondary text-center mb-8 max-w-2xl mx-auto">
//                 Explore our curated list of top institutions. Use the filters below to find the perfect match for your career goals.
//             </p>

//             <div className="sticky top-20 z-40 bg-background/80 backdrop-blur-sm py-4 mb-8 rounded-lg">
//                 <div className="flex flex-col md:flex-row gap-4">
//                     <div className="relative flex-grow">
//                         <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
//                         <input
//                             type="text"
//                             placeholder="Search by name or location..."
//                             value={searchTerm}
//                             onChange={(e) => setSearchTerm(e.target.value)}
//                             className="w-full bg-primary border-2 border-secondary rounded-lg p-3 pl-12 focus:outline-none focus:border-accent"
//                         />
//                     </div>
//                     <div className="relative flex-shrink-0">
//                         <SlidersHorizontal className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
//                         <select
//                             value={streamFilter}
//                             onChange={(e) => setStreamFilter(e.target.value)}
//                             className="w-full md:w-auto bg-primary border-2 border-secondary rounded-lg p-3 pl-12 pr-8 appearance-none focus:outline-none focus:border-accent"
//                         >
//                             {allStreams.map(stream => <option key={stream} value={stream}>{stream}</option>)}
//                         </select>
//                     </div>
//                 </div>
//             </div>

//             {loading ? (
//                 <div className="text-center py-10">Loading universities...</div>
//             ) : (
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
//                     {filteredUniversities.length > 0 ? (
//                         filteredUniversities.map(uni => <UniversityCard key={uni.id} university={uni} />)
//                     ) : (
//                         <p className="col-span-full text-center text-text-secondary py-10">No universities match your criteria.</p>
//                     )}
//                 </div>
//             )}
//         </div>
//     );
// };

// export default function UniversitiesPage() {
//     return (
//         <>
//             <Header />
//             <main className="pt-24 min-h-screen bg-background">
//                  {/* Suspense is needed because useSearchParams is a client-side hook */}
//                 <Suspense fallback={<Loader/>}>
//                     <UniversityFilterComponent />
//                 </Suspense>
//             </main>
//             <Footer />
//         </>
//     );
// }


// "use client";
// import React, { useState, useEffect, useMemo, Suspense } from 'react';
// import { useSearchParams } from 'next/navigation';
// import Header from '../components/Header';
// import Footer from '../components/Footer';
// import UniversityCard from '../components/UniversityCard';
// import api from '../utils/api';
// import { Search, SlidersHorizontal } from 'lucide-react';

// // We create a new component to use the `useSearchParams` hook.
// // The main page will wrap this in `<Suspense>` for server-side rendering compatibility.
// const UniversityFilterComponent = () => {
//     const [universities, setUniversities] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [searchTerm, setSearchTerm] = useState('');
//     const [streamFilter, setStreamFilter] = useState('All');

//     const searchParams = useSearchParams();
//     // Read URL query parameters
//     const streamQuery = searchParams.get('stream');
//     const filterQuery = searchParams.get('filter');

//     useEffect(() => {
//         // This effect runs when the component mounts or URL params change
//         if (streamQuery) {
//             // Convert slug from URL (e.g., "engineering") to Title Case ("Engineering") for matching
//             const formattedStream = streamQuery.charAt(0).toUpperCase() + streamQuery.slice(1);
//             setStreamFilter(formattedStream);
//         } else {
//             // If no stream is in the URL, reset to 'All'
//             setStreamFilter('All');
//         }

//         const fetchUniversities = async () => {
//             try {
//                 const { data } = await api.get('/universities');
//                 setUniversities(data);
//             } catch (error) {
//                 console.error("Failed to fetch universities", error);
//             } finally {
//                 setLoading(false);
//             }
//         };
//         fetchUniversities();
//     }, [streamQuery, filterQuery]); // Rerun this effect if the URL parameters change

//     // This memoized value calculates the list of universities to display
//     const filteredUniversities = useMemo(() => {
//         let results = universities;

//         // Handle "Top Universities" filter from the header link
//         if (filterQuery === 'top') {
//             const topPerStream = new Map();
//             // Go through all universities and find the one with the highest rating for each stream
//             universities.forEach(uni => {
//                 if (uni.streams) {
//                     uni.streams.forEach(stream => {
//                         if (!topPerStream.has(stream) || uni.rating > topPerStream.get(stream).rating) {
//                             topPerStream.set(stream, uni);
//                         }
//                     });
//                 }
//             });
//             results = Array.from(topPerStream.values());
//         }

//         // Apply stream and search filters to the results
//         return results.filter(uni => {
//             const matchesSearch = uni.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                 uni.location.toLowerCase().includes(searchTerm.toLowerCase());

//             // THE FIX: Check if the university's 'streams' array includes the filter
//             // This correctly handles universities with multiple streams
//             const matchesStream = streamFilter === 'All' || (uni.streams && uni.streams.includes(streamFilter));

//             return matchesSearch && matchesStream;
//         });
//     }, [universities, searchTerm, streamFilter, filterQuery]);

//     // This memoized value dynamically creates the list of options for the filter dropdown
//     const allStreams = useMemo(() => {
//         const streamSet = new Set(['All']);
//         universities.forEach(uni => {
//             if (uni.streams) {
//                 uni.streams.forEach(stream => {
//                     if (stream) streamSet.add(stream);
//                 });
//             }
//         });
//         return Array.from(streamSet);
//     }, [universities]);

//     return (
//         <div className="container mx-auto px-6 py-12">
//             <h1 className="text-4xl font-bold text-center mb-4">Find Your University</h1>
//             <p className="text-text-secondary text-center mb-8 max-w-2xl mx-auto">
//                 Explore our curated list of top institutions. Use the filters below to find the perfect match for your career goals.
//             </p>

//             <div className="sticky top-20 z-40 bg-background/80 backdrop-blur-sm py-4 mb-8 rounded-lg">
//                 <div className="flex flex-col md:flex-row gap-4">
//                     <div className="relative flex-grow">
//                         <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
//                         <input
//                             type="text"
//                             placeholder="Search by name or location..."
//                             value={searchTerm}
//                             onChange={(e) => setSearchTerm(e.target.value)}
//                             className="w-full bg-primary border-2 border-secondary rounded-lg p-3 pl-12 focus:outline-none focus:border-accent"
//                         />
//                     </div>
//                     <div className="relative flex-shrink-0">
//                         <SlidersHorizontal className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
//                         <select
//                             value={streamFilter}
//                             onChange={(e) => setStreamFilter(e.target.value)}
//                             className="w-full md:w-auto bg-primary border-2 border-secondary rounded-lg p-3 pl-12 pr-8 appearance-none focus:outline-none focus:border-accent"
//                         >
//                             {allStreams.map(stream => <option key={stream} value={stream}>{stream}</option>)}
//                         </select>
//                     </div>
//                 </div>
//             </div>

//             {loading ? (
//                 <div className="text-center py-10">Loading universities...</div>
//             ) : (
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
//                     {filteredUniversities.length > 0 ? (
//                         filteredUniversities.map(uni => <UniversityCard key={uni.id} university={uni} />)
//                     ) : (
//                         <p className="col-span-full text-center text-text-secondary py-10">No universities match your criteria.</p>
//                     )}
//                 </div>
//             )}
//         </div>
//     );
// };

// // The main page component that gets exported
// export default function UniversitiesPage() {
//     return (
//         <>
//             <Header />
//             <main className="pt-24 min-h-screen bg-background">
//                 <Suspense fallback={<div className="text-center text-text-secondary py-10">Loading filters...</div>}>
//                     <UniversityFilterComponent />
//                 </Suspense>
//             </main>
//             <Footer />
//         </>
//     );
// }




"use client";
import React, { useState, useEffect, useMemo, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Header from '../components/Header';
import Footer from '../components/Footer';
import UniversityCard from '../components/UniversityCard';
import { GridCardsSkeleton } from '../components/Skeleton';
import { useLanguage } from '../context/LanguageContext';
import api from '../utils/api';
import { ChevronDown, ChevronLeft, ChevronRight, Loader2, MapPin, Search, X } from 'lucide-react';

const PAGE_SIZE = 9;

const STATE_OPTIONS = [
    'West Bengal',
    'Karnataka',
    'Telangana',
    'Tamil Nadu',
    'Punjab',
    'Uttar Pradesh',
    'Bihar',
    'Delhi',
    'Odisha',
    'Maharashtra',
    'Others',
];

const TRACKED_STATE_SET = new Set(
    STATE_OPTIONS.filter((s) => s !== 'Others').map((s) => s.toLowerCase())
);

const toSlug = (value = '') =>
    String(value)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-+|-+$)/g, '');

// A new component to handle the logic, wrapped in Suspense
const UniversityFilterComponent = () => {
    const { t, translateLabel } = useLanguage();
    const searchParams = useSearchParams();
    const streamQuery = searchParams.get('stream');
    const filterQuery = searchParams.get('filter');
    const searchQuery = searchParams.get('search');
    const cityQuery = searchParams.get('city');
    const stateQuery = searchParams.get('state');

    const urlStream = streamQuery ? toSlug(streamQuery) : 'all';
    const urlSearch = searchQuery || cityQuery || '';
    const urlState = useMemo(() => {
        if (!stateQuery) return 'all';
        const match = STATE_OPTIONS.find((s) => toSlug(s) === toSlug(stateQuery));
        return match || stateQuery;
    }, [stateQuery]);

    const [universities, setUniversities] = useState([]);
    const [streams, setStreams] = useState([]);
    const [initialLoading, setInitialLoading] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [searchTerm, setSearchTerm] = useState(urlSearch);
    const [debouncedSearch, setDebouncedSearch] = useState(urlSearch);
    const [streamFilter, setStreamFilter] = useState(urlStream);
    const [stateFilter, setStateFilter] = useState(urlState);
    const [currentPage, setCurrentPage] = useState(1);
    const [pagination, setPagination] = useState({ total: 0, totalPages: 1 });

    const hasLoadedOnceRef = useRef(false);
    const prevUrlRef = useRef({ stream: urlStream, search: urlSearch, filter: filterQuery, state: urlState });
    const searchInputRef = useRef(null);

    useEffect(() => {
        api.get('/streams')
            .then((res) => setStreams(Array.isArray(res.data) ? res.data : []))
            .catch(() => {});
    }, []);

    useEffect(() => {
        const prev = prevUrlRef.current;
        if (
            prev.stream === urlStream &&
            prev.search === urlSearch &&
            prev.filter === filterQuery &&
            prev.state === urlState
        ) {
            return;
        }
        prevUrlRef.current = { stream: urlStream, search: urlSearch, filter: filterQuery, state: urlState };
        Promise.resolve().then(() => {
            setStreamFilter(urlStream);
            setStateFilter(urlState);
            setSearchTerm(urlSearch);
            setDebouncedSearch(urlSearch);
            setCurrentPage(1);
        });
    }, [urlStream, urlSearch, filterQuery, urlState]);

    useEffect(() => {
        const trimmed = searchTerm.trim();
        if (trimmed === debouncedSearch.trim()) return undefined;
        const delay = trimmed === '' ? 0 : 260;
        const timer = setTimeout(() => {
            setDebouncedSearch(searchTerm);
        }, delay);
        return () => clearTimeout(timer);
    }, [searchTerm, debouncedSearch]);

    useEffect(() => {
        const controller = new AbortController();
        let active = true;

        Promise.resolve().then(async () => {
            if (!active) return;
            if (hasLoadedOnceRef.current) {
                setIsRefreshing(true);
            }
            try {
                const params = {
                    page: currentPage,
                    limit: PAGE_SIZE,
                    paginated: 'true',
                };
                if (streamFilter !== 'all') params.stream = streamFilter;
                if (stateFilter !== 'all') params.state = stateFilter;
                if (debouncedSearch.trim()) params.search = debouncedSearch.trim();
                if (filterQuery === 'top') params.filter = 'top';

                const { data } = await api.get('/universities', { params, signal: controller.signal });
                if (!active) return;

                if (data && Array.isArray(data.data) && data.meta) {
                    setUniversities(data.data);
                    setPagination({
                        total: data.meta.total ?? data.data.length,
                        totalPages: Math.max(data.meta.totalPages ?? 1, 1),
                    });
                } else {
                    // Graceful fallback if the backend returns an unpaginated array
                    const rawList = Array.isArray(data) ? data : [];
                    const filtered = rawList.filter((uni) => {
                        const term = debouncedSearch.trim().toLowerCase();
                        const locLower = (uni.location || '').toLowerCase();
                        const matchesSearch =
                            !term ||
                            uni.name?.toLowerCase().includes(term) ||
                            locLower.includes(term) ||
                            (uni.streams || []).some((s) => s.toLowerCase().includes(term));
                        const matchesStream =
                            streamFilter === 'all' ||
                            (uni.stream_slugs || []).includes(streamFilter) ||
                            (uni.streams || []).some((s) => toSlug(s) === streamFilter);
                        const matchesState =
                            stateFilter === 'all' ||
                            (stateFilter === 'Others'
                                ? !Array.from(TRACKED_STATE_SET).some((st) => locLower.includes(st))
                                : locLower.includes(stateFilter.toLowerCase()));
                        const matchesTop = filterQuery !== 'top' || Boolean(uni.is_top_university);
                        return matchesSearch && matchesStream && matchesState && matchesTop;
                    });
                    const total = filtered.length;
                    const totalPages = Math.max(Math.ceil(total / PAGE_SIZE), 1);
                    const safePage = Math.min(currentPage, totalPages);
                    const start = (safePage - 1) * PAGE_SIZE;
                    setUniversities(filtered.slice(start, start + PAGE_SIZE));
                    setPagination({ total, totalPages });
                }
                hasLoadedOnceRef.current = true;
            } catch (error) {
                if (error?.code === 'ERR_CANCELED' || error?.name === 'CanceledError' || error?.name === 'AbortError') {
                    return;
                }
                if (active) {
                    console.error('Failed to fetch universities', error);
                }
            } finally {
                if (active && !controller.signal.aborted) {
                    setInitialLoading(false);
                    setIsRefreshing(false);
                }
            }
        });

        return () => {
            active = false;
            controller.abort();
        };
    }, [currentPage, streamFilter, stateFilter, debouncedSearch, filterQuery]);

    const streamTabs = useMemo(() => {
        if (streams.length > 0) {
            return [{ slug: 'all', name: t('catalog.allStreams'), isAll: true }, ...streams];
        }
        const map = new Map();
        universities.forEach((uni) => {
            (uni.streams || []).forEach((name, idx) => {
                const slug = uni.stream_slugs?.[idx] || toSlug(name);
                if (name && slug && !map.has(slug)) {
                    map.set(slug, { slug, name });
                }
            });
        });
        return [{ slug: 'all', name: t('catalog.allStreams'), isAll: true }, ...Array.from(map.values())];
    }, [streams, universities, t]);

    const handleStreamChange = (slug) => {
        setStreamFilter(slug);
        setCurrentPage(1);
    };

    const handleStateChange = (e) => {
        setStateFilter(e.target.value);
        setCurrentPage(1);
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(1);
    };

    const goToPage = (pageNum) => {
        const clamped = Math.max(1, Math.min(pageNum, pagination.totalPages));
        if (clamped === currentPage) return;
        setCurrentPage(clamped);
        if (typeof window !== 'undefined') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const pageNumbers = useMemo(() => {
        const total = pagination.totalPages;
        if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
        const pages = new Set([1, total, currentPage, currentPage - 1, currentPage + 1]);
        return Array.from(pages)
            .filter((p) => p >= 1 && p <= total)
            .sort((a, b) => a - b);
    }, [pagination.totalPages, currentPage]);

    const rangeStart = pagination.total === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;
    const rangeEnd = Math.min(currentPage * PAGE_SIZE, pagination.total);

    return (
        <div className="relative overflow-hidden">
            <div className="container relative mx-auto px-5 py-14 sm:px-6 md:py-20">
                <span className="eyebrow">{t('catalog.eyebrow')}</span>
                <h1 className="mt-4 max-w-3xl text-display-md font-bold text-text">
                    {t('catalog.titleStart')}{' '}
                    <span className="font-editorial italic font-normal text-gradient">{t('catalog.titleHighlight')}</span>
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-text-secondary md:text-base">
                    {t('catalog.subtitle')}
                </p>

                <div className="surface sticky top-20 sm:top-24 z-40 mt-10 p-4 backdrop-blur-xl md:p-5">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
                        <div className="relative flex-grow">
                            {isRefreshing ? (
                                <Loader2 className="absolute left-4 top-1/2 -translate-y-1/2 animate-spin text-accent" size={17} aria-hidden="true" />
                            ) : (
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={17} aria-hidden="true" />
                            )}
                            <input
                                ref={searchInputRef}
                                type="text"
                                placeholder={t('catalog.searchPlaceholder')}
                                aria-label={t('catalog.searchAria')}
                                value={searchTerm}
                                onChange={handleSearchChange}
                                className="field pl-11 pr-10"
                            />
                            {searchTerm && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSearchTerm('');
                                        setDebouncedSearch('');
                                        setCurrentPage(1);
                                        searchInputRef.current?.focus();
                                    }}
                                    aria-label={t('catalog.clearSearchAria')}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-text-secondary hover:bg-secondary/60 hover:text-text"
                                >
                                    <X size={15} />
                                </button>
                            )}
                        </div>
                        <div className="relative w-full lg:w-56 shrink-0">
                            <MapPin className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" size={16} aria-hidden="true" />
                            <select
                                value={stateFilter}
                                onChange={handleStateChange}
                                aria-label={t('catalog.filterStateAria')}
                                className="field appearance-none pl-10 pr-9 cursor-pointer"
                            >
                                <option value="all">{t('catalog.filterStateAll')}</option>
                                {STATE_OPTIONS.map((stateName) => (
                                    <option key={stateName} value={stateName}>
                                        {translateLabel('state', stateName)}
                                    </option>
                                ))}
                            </select>
                            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted" size={16} aria-hidden="true" />
                        </div>
                        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by stream">
                            {streamTabs.map((stream) => (
                                <button
                                    key={stream.slug}
                                    type="button"
                                    onClick={() => handleStreamChange(stream.slug)}
                                    aria-pressed={streamFilter === stream.slug}
                                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                                        streamFilter === stream.slug
                                            ? 'bg-[#0B417A] dark:bg-brand-500 text-white shadow-xs'
                                            : 'border border-ink-600 bg-ink-800 text-text-secondary hover:border-ink-500 hover:text-text shadow-xs'
                                    }`}
                                >
                                    {stream.isAll ? stream.name : translateLabel('stream', stream.name)}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {initialLoading ? (
                    <div className="mt-10">
                        <div className="mb-4 h-4 w-36 rounded bg-ink-700 animate-pulse" />
                        <GridCardsSkeleton count={PAGE_SIZE} />
                    </div>
                ) : (
                    <>
                        <div className="mt-8 flex flex-wrap items-center justify-between gap-2">
                            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted" aria-live="polite">
                                {pagination.total > 0
                                    ? t('catalog.showingCount', {
                                          start: rangeStart,
                                          end: rangeEnd,
                                          total: pagination.total,
                                          unit: pagination.total === 1 ? t('catalog.campusSingular') : t('catalog.campusPlural'),
                                      })
                                    : t('catalog.zeroCampuses')}
                                {debouncedSearch ? t('catalog.matchingTerm', { term: debouncedSearch }) : ''}
                                {stateFilter !== 'all' ? t('catalog.inState', { state: translateLabel('state', stateFilter) }) : ''}
                            </p>
                        </div>

                        <div className={`mt-4 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 transition-opacity duration-150 ${isRefreshing ? 'opacity-60' : 'opacity-100'}`}>
                            {universities.length > 0 ? (
                                universities.map((uni) => <UniversityCard key={uni.id} university={uni} />)
                            ) : (
                                <div className="surface col-span-full flex flex-col items-center gap-4 p-14 text-center">
                                    <span className="flex h-14 w-14 items-center justify-center rounded-xl border border-brand-600/15 bg-brand-600/[0.07] text-brand-600 dark:border-brand-400/20 dark:bg-brand-400/10 dark:text-brand-300">
                                        <Search size={24} />
                                    </span>
                                    <p className="font-display text-lg font-bold text-text">{t('catalog.emptyTitle')}</p>
                                    <p className="max-w-md text-sm text-text-secondary">
                                        {t('catalog.emptySubtitle')}
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSearchTerm('');
                                            setDebouncedSearch('');
                                            setStreamFilter('all');
                                            setStateFilter('all');
                                            setCurrentPage(1);
                                        }}
                                        className="btn-ghost btn-sm"
                                    >
                                        {t('catalog.clearFilters')}
                                    </button>
                                </div>
                            )}
                        </div>

                        {pagination.totalPages > 1 && (
                            <nav className="mt-10 flex flex-wrap items-center justify-center gap-2" aria-label="Pagination">
                                <button
                                    type="button"
                                    onClick={() => goToPage(currentPage - 1)}
                                    disabled={currentPage <= 1}
                                    className="btn-ghost btn-sm !px-3 disabled:opacity-40 disabled:pointer-events-none"
                                >
                                    <ChevronLeft size={16} /> {t('catalog.prev')}
                                </button>
                                {pageNumbers.map((pageNum, idx) => {
                                    const prev = pageNumbers[idx - 1];
                                    const showGap = prev && pageNum - prev > 1;
                                    return (
                                        <React.Fragment key={pageNum}>
                                            {showGap && <span className="px-1.5 text-sm text-muted">…</span>}
                                            <button
                                                type="button"
                                                onClick={() => goToPage(pageNum)}
                                                aria-current={pageNum === currentPage ? 'page' : undefined}
                                                className={`h-9 min-w-[2.25rem] rounded-lg px-3 text-sm font-semibold transition-colors ${
                                                    pageNum === currentPage
                                                        ? 'bg-[#0B417A] dark:bg-brand-500 text-white shadow-xs'
                                                        : 'border border-ink-600 bg-ink-800 text-text-secondary hover:border-ink-500 hover:text-text'
                                                }`}
                                            >
                                                {pageNum}
                                            </button>
                                        </React.Fragment>
                                    );
                                })}
                                <button
                                    type="button"
                                    onClick={() => goToPage(currentPage + 1)}
                                    disabled={currentPage >= pagination.totalPages}
                                    className="btn-ghost btn-sm !px-3 disabled:opacity-40 disabled:pointer-events-none"
                                >
                                    Next <ChevronRight size={16} />
                                </button>
                            </nav>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default function UniversitiesPage() {
    return (
        <>
            <Header />
            <main className="pt-24 min-h-screen bg-background">
                <Suspense fallback={
                    <div className="container mx-auto px-5 py-14 sm:px-6 md:py-20 space-y-8 animate-pulse">
                        <div className="space-y-4">
                            <div className="h-6 w-36 rounded bg-ink-700" />
                            <div className="h-10 w-80 max-w-full rounded bg-ink-700" />
                            <div className="h-4 w-96 max-w-full rounded bg-ink-700/70" />
                        </div>
                        <div className="surface h-20 w-full" />
                        <GridCardsSkeleton count={PAGE_SIZE} />
                    </div>
                }>
                    <UniversityFilterComponent />
                </Suspense>
            </main>
            <Footer />
        </>
    );
}