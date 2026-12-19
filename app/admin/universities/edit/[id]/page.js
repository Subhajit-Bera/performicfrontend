// "use client";
// import React, { useState, useEffect } from 'react';
// import { useParams, useRouter } from 'next/navigation';
// import UniversityForm from '../../UniversityForm';
// import api from '../../../../utils/api';
// import { toast } from 'sonner';
// import Link from 'next/link';
// import { ChevronLeft } from 'lucide-react';

// export default function EditUniversityPage() {
//     const router = useRouter();
//     const { id } = useParams();
//     const [universityData, setUniversityData] = useState(null);

//     useEffect(() => {
//         if (id) {
//             // NOTE: The admin routes should use ID for fetching edit data, as slugs can change.
//             // You will need to add a `GET /api/admin/universities/:id` route in your backend.
//             api.get(`admin/universities/${id}`) // Assuming a public route exists, otherwise create an admin one
//                 .then(res => {
//                     const data = res.data;
//                     // Convert arrays back to comma-separated strings for the form
//                     data.placements.top_recruiters = data.placements.top_recruiters.join(', ');
//                     data.facilities = data.facilities.join(', ');
//                     setUniversityData(data);
//                 })
//                 .catch(() => toast.error("Failed to fetch university data."));
//         }
//     }, [id]);

//     const handleSave = async (data) => {
//         try {
//             await api.put(`/admin/universities/${id}`, data);
//             toast.success("University updated successfully!");
//             router.push('/admin/universities');
//         } catch (error) {
//             toast.error(error.response?.data?.message || "Failed to update university.");
//             throw error; // Propagate error to form
//         }
//     };

//     return (
//         <div>
//             <Link href="/admin/universities" className="flex items-center gap-2 text-sm text-text-secondary hover:text-text mb-4">
//                 <ChevronLeft size={18} /> Back to Universities
//             </Link>
//             <h1 className="text-3xl font-bold mb-8">Edit University</h1>
//             <div className="bg-primary p-8 rounded-xl border border-secondary">
//                 {universityData ? (
//                     <UniversityForm onSave={handleSave} initialData={universityData} />
//                 ) : (
//                     <div>Loading form...</div>
//                 )}
//             </div>
//         </div>
//     );
// }











"use client";
import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import UniversityForm from '../../UniversityForm';
import api from '../../../../utils/api';
import { toast } from 'sonner';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { FormSkeleton } from '@/app/components/Skeleton';

export default function EditUniversityPage() {
    const router = useRouter();
    const { id } = useParams();
    const [universityData, setUniversityData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchUniversity = React.useCallback(() => {
        if (!id) return;
        setLoading(true);
        setError(null);
        api.get(`/admin/universities/${id}`)
            .then(res => setUniversityData(res.data))
            .catch(err => {
                const msg = err.response?.data?.message || "Failed to fetch university data.";
                setError(msg);
                toast.error(msg);
            })
            .finally(() => setLoading(false));
    }, [id]);

    useEffect(() => {
        Promise.resolve().then(() => fetchUniversity());
    }, [fetchUniversity]);

    const handleSave = async (data) => {
        try {
            await api.put(`/admin/universities/${id}`, data);
            toast.success("University updated successfully!");
            router.push('/admin/universities');
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to update university.");
            throw error;
        }
    };

    return (
        <div>
            <Link href="/admin/universities" className="flex items-center gap-2 text-sm text-text-secondary hover:text-text mb-4">
                <ChevronLeft size={18} /> Back to Universities
            </Link>
            <h1 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">Edit University</h1>
            <div className="bg-primary p-4 sm:p-6 lg:p-8 rounded-xl border border-secondary shadow-sm">
                {loading ? (
                    <FormSkeleton fields={6} />
                ) : universityData ? (
                    <UniversityForm onSave={handleSave} initialData={universityData} />
                ) : (
                    <div className="p-6 text-center space-y-3">
                        <p className="text-text font-semibold">{error || 'University not found.'}</p>
                        {error && (
                            <button type="button" onClick={fetchUniversity} className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white">
                                Retry
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}