"use client";
import React, { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import CourseIconPicker from '../components/CourseIconPicker';

// Reusable input component
const FormInput = ({ label, name, value, onChange, placeholder, type = 'text', required = false }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-text-secondary mb-1">{label}</label>
        <input type={type} id={name} name={name} value={value || ''} onChange={onChange} placeholder={placeholder || label} required={required} className="w-full bg-secondary/50 border-2 border-secondary rounded-lg p-2.5 focus:outline-none focus:border-accent" />
    </div>
);

const FormTextarea = ({ label, name, value, onChange, placeholder, rows = 3 }) => (
     <div>
        <label htmlFor={name} className="block text-sm font-medium text-text-secondary mb-1">{label}</label>
        <textarea id={name} name={name} value={value || ''} onChange={onChange} placeholder={placeholder || label} rows={rows} className="w-full bg-secondary/50 border-2 border-secondary rounded-lg p-2.5 focus:outline-none focus:border-accent" />
    </div>
);


const DEFAULT_FORM = {
    name: '', icon_name: '', exam_date: '', exam_level: '',
    info: { exam_full_name: '', conducting_body: '', exam_frequency: '', courses_offered: '' },
    application_form: { application_mode: '', application_fee_general: '', application_fee_obc: '', official_website: '' },
    important_dates: { application_start: '', application_end: '', admit_card_release: '', result_declaration: '' },
    syllabus: { Physics: '', Chemistry: '', Biology: '', Mathematics: '' },
    exam_pattern: { mode_of_exam: '', duration: '', total_questions: '', marking_scheme: '' },
    admit_card_details: '', result_details: '', cutoff_details: ''
};

export default function ExamForm({ onSave, initialData }) {
    const [formData, setFormData] = useState(DEFAULT_FORM);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!initialData) return undefined;

        // Every JSONB column is nullable, so each section is merged over its defaults.
        const syllabusForForm = {};
        for (const [key, value] of Object.entries(initialData.syllabus ?? {})) {
            syllabusForForm[key] = Array.isArray(value) ? value.join(', ') : value;
        }

        const id = requestAnimationFrame(() => setFormData({
            ...DEFAULT_FORM,
            ...initialData,
            info: { ...DEFAULT_FORM.info, ...(initialData.info ?? {}) },
            application_form: { ...DEFAULT_FORM.application_form, ...(initialData.application_form ?? {}) },
            important_dates: { ...DEFAULT_FORM.important_dates, ...(initialData.important_dates ?? {}) },
            exam_pattern: { ...DEFAULT_FORM.exam_pattern, ...(initialData.exam_pattern ?? {}) },
            syllabus: { ...DEFAULT_FORM.syllabus, ...(initialData.syllabus ?? {}), ...syllabusForForm },
        }));
        return () => cancelAnimationFrame(id);
    }, [initialData]);

    const handleChange = (e, section = null) => {
        const { name, value } = e.target;
        if (section) {
            setFormData(prev => ({
                ...prev,
                [section]: { ...prev[section], [name]: value }
            }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        // Convert syllabus strings back to arrays
        const syllabusForApi = {};
        for (const [key, value] of Object.entries(formData.syllabus ?? {})) {
            if (typeof value === 'string' && value.trim() !== '') {
                syllabusForApi[key] = value.split(',').map(s => s.trim()).filter(Boolean);
            } else if (Array.isArray(value)) {
                syllabusForApi[key] = value;
            }
        }

        const payload = {
            ...formData,
            syllabus: syllabusForApi,
        };
        
        try {
            await onSave(payload);
        } catch (error) {
            // Error is handled by the parent page with toast
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            <section>
                <h2 className="text-xl font-bold border-b border-secondary pb-2 mb-4">Basic Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <FormInput label="Exam Name" name="name" value={formData.name} onChange={handleChange} required />
                    <FormInput label="Exam Date" name="exam_date" value={formData.exam_date} onChange={handleChange} />
                    <FormInput label="Exam Level" name="exam_level" value={formData.exam_level} onChange={handleChange} />
                </div>
                <div className="mt-4">
                    <span className="block text-sm font-medium text-text-secondary mb-1">Exam Icon</span>
                    <CourseIconPicker
                        value={formData.icon_name}
                        courseName={formData.name}
                        entityLabel="Exam"
                        onChange={(iconName) => setFormData((prev) => ({ ...prev, icon_name: iconName }))}
                    />
                </div>
            </section>

             <section>
                <h2 className="text-xl font-bold border-b border-secondary pb-2 mb-4">Exam Info</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormInput label="Full Name" name="exam_full_name" value={formData.info.exam_full_name} onChange={(e) => handleChange(e, 'info')} />
                    <FormInput label="Conducting Body" name="conducting_body" value={formData.info.conducting_body} onChange={(e) => handleChange(e, 'info')} />
                    <FormInput label="Frequency" name="exam_frequency" value={formData.info.exam_frequency} onChange={(e) => handleChange(e, 'info')} />
                    <FormInput label="Courses Offered" name="courses_offered" value={formData.info.courses_offered} onChange={(e) => handleChange(e, 'info')} />
                </div>
            </section>

            <section>
                <h2 className="text-xl font-bold border-b border-secondary pb-2 mb-4">Application Form</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormInput label="Application Mode" name="application_mode" value={formData.application_form.application_mode} onChange={(e) => handleChange(e, 'application_form')} />
                    <FormInput label="Application Fee (General)" name="application_fee_general" value={formData.application_form.application_fee_general} onChange={(e) => handleChange(e, 'application_form')} />
                    <FormInput label="Application Fee (OBC / Reserved)" name="application_fee_obc" value={formData.application_form.application_fee_obc} onChange={(e) => handleChange(e, 'application_form')} />
                    <FormInput label="Official Website" name="official_website" value={formData.application_form.official_website} onChange={(e) => handleChange(e, 'application_form')} />
                </div>
            </section>

            <section>
                <h2 className="text-xl font-bold border-b border-secondary pb-2 mb-4">Important Dates</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormInput label="Application Start Date" name="application_start" value={formData.important_dates.application_start} onChange={(e) => handleChange(e, 'important_dates')} />
                    <FormInput label="Application End Date" name="application_end" value={formData.important_dates.application_end} onChange={(e) => handleChange(e, 'important_dates')} />
                    <FormInput label="Admit Card Release" name="admit_card_release" value={formData.important_dates.admit_card_release} onChange={(e) => handleChange(e, 'important_dates')} />
                    <FormInput label="Result Declaration" name="result_declaration" value={formData.important_dates.result_declaration} onChange={(e) => handleChange(e, 'important_dates')} />
                </div>
            </section>

            <section>
                <h2 className="text-xl font-bold border-b border-secondary pb-2 mb-4">Exam Pattern</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormInput label="Mode of Exam" name="mode_of_exam" value={formData.exam_pattern.mode_of_exam} onChange={(e) => handleChange(e, 'exam_pattern')} />
                    <FormInput label="Duration" name="duration" value={formData.exam_pattern.duration} onChange={(e) => handleChange(e, 'exam_pattern')} />
                    <FormInput label="Total Questions" name="total_questions" value={formData.exam_pattern.total_questions} onChange={(e) => handleChange(e, 'exam_pattern')} />
                    <FormInput label="Marking Scheme" name="marking_scheme" value={formData.exam_pattern.marking_scheme} onChange={(e) => handleChange(e, 'exam_pattern')} />
                </div>
            </section>
            
            <section>
                <h2 className="text-xl font-bold border-b border-secondary pb-2 mb-4">Syllabus (Comma-separated topics)</h2>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormTextarea label="Physics Topics" name="Physics" value={formData.syllabus.Physics} onChange={(e) => handleChange(e, 'syllabus')} />
                    <FormTextarea label="Chemistry Topics" name="Chemistry" value={formData.syllabus.Chemistry} onChange={(e) => handleChange(e, 'syllabus')} />
                    <FormTextarea label="Biology Topics" name="Biology" value={formData.syllabus.Biology} onChange={(e) => handleChange(e, 'syllabus')} />
                    <FormTextarea label="Mathematics Topics" name="Mathematics" value={formData.syllabus.Mathematics} onChange={(e) => handleChange(e, 'syllabus')} />
                 </div>
            </section>
            
            <section>
                <h2 className="text-xl font-bold border-b border-secondary pb-2 mb-4">Other Details</h2>
                 <div className="space-y-4">
                    <FormTextarea label="Admit Card Details" name="admit_card_details" value={formData.admit_card_details} onChange={handleChange} />
                    <FormTextarea label="Result Details" name="result_details" value={formData.result_details} onChange={handleChange} />
                    <FormTextarea label="Cut Off Details" name="cutoff_details" value={formData.cutoff_details} onChange={handleChange} />
                 </div>
            </section>

            <button type="submit" disabled={loading} className="bg-accent hover:bg-accent-hover text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center disabled:bg-accent/50">
                {loading ? <Loader2 className="animate-spin" /> : (initialData ? 'Update Exam' : 'Create Exam')}
            </button>
        </form>
    );
}