// "use client";
// import React, { useState, useEffect } from 'react';
// import { useParams, useRouter } from 'next/navigation';
// import ExamForm from '../../ExamForm';
// import api from '../../../../utils/api';
// import { toast } from 'sonner';
// import Link from 'next/link';
// import { ChevronLeft } from 'lucide-react';

// export default function EditExamPage() {
//     const router = useRouter();
//     const { id } = useParams();
//     const [examData, setExamData] = useState(null);

//     useEffect(() => {
//         if (id) {
//             api.get(`/admin/exams/${id}`)
//                 .then(res => setExamData(res.data))
//                 .catch(() => toast.error("Failed to fetch exam data."));
//         }
//     }, [id]);

//     const handleSave = async (data) => {
//         try {
//             await api.put(`/admin/exams/${id}`, data);
//             toast.success("Exam updated successfully!");
//             router.push('/admin/exams');
//         } catch (error) {
//             toast.error(error.response?.data?.message || "Failed to update exam.");
//             throw error;
//         }
//     };

//     return (
//         <div>
//             <Link href="/admin/exams" className="flex items-center gap-2 text-sm text-text-secondary hover:text-text mb-4">
//                 <ChevronLeft size={18} /> Back to Exams
//             </Link>
//             <h1 className="text-3xl font-bold mb-8">Edit Exam</h1>
//             <div className="bg-primary p-8 rounded-xl border border-secondary">
//                 {examData ? (
//                     <ExamForm onSave={handleSave} initialData={examData} />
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
import ExamForm from '../../ExamForm';
import api from '../../../../utils/api';
import { toast } from 'sonner';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { FormSkeleton } from '@/app/components/Skeleton';

export default function EditExamPage() {
    const router = useRouter();
    const { id } = useParams();
    const [examData, setExamData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchExam = React.useCallback(() => {
        if (!id) return;
        setLoading(true);
        setError(null);
        api.get(`/admin/exams/${id}`)
            .then(res => setExamData(res.data))
            .catch(err => {
                const msg = err.response?.data?.message || "Failed to fetch exam data.";
                setError(msg);
                toast.error(msg);
            })
            .finally(() => setLoading(false));
    }, [id]);

    useEffect(() => {
        const timer = Promise.resolve().then(() => fetchExam());
        return () => { void timer; };
    }, [fetchExam]);

    const handleSave = async (data) => {
        try {
            await api.put(`/admin/exams/${id}`, data);
            toast.success("Exam updated successfully!");
            router.push('/admin/exams');
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to update exam.");
            throw error;
        }
    };

    return (
        <div>
            <Link href="/admin/exams" className="flex items-center gap-2 text-sm text-text-secondary hover:text-text mb-4">
                <ChevronLeft size={18} /> Back to Exams
            </Link>
            <h1 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">Edit Exam</h1>
            <div className="bg-primary p-4 sm:p-6 lg:p-8 rounded-xl border border-secondary shadow-sm">
                {loading ? (
                    <FormSkeleton fields={6} />
                ) : examData ? (
                    <ExamForm onSave={handleSave} initialData={examData} />
                ) : (
                    <div className="p-6 text-center space-y-3">
                        <p className="text-text font-semibold">{error || 'Exam not found.'}</p>
                        {error && (
                            <button type="button" onClick={fetchExam} className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white">
                                Retry
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}