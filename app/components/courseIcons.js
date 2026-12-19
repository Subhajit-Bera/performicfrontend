import {
    GraduationCap, BookOpen, Award, Library, School, Compass, Lightbulb, Target,
    Cpu, Code2, Radio, Zap, Wrench, Cog, Building2, Hammer, Plane, Car,
    HeartPulse, Stethoscope, Pill, FlaskConical, Microscope, Dna, Activity, ShieldPlus,
    Briefcase, TrendingUp, Landmark, Calculator, Scale, Handshake, BadgeDollarSign,
    Palette, PenTool, Camera, Film, Music, Megaphone, Globe,
    Database, BrainCircuit, Atom, Leaf, Sprout, BarChart3,
} from 'lucide-react';

export const ICON_CATEGORIES = [
    'All',
    'Engineering & Tech',
    'Medical & Pharmacy',
    'Business & Law',
    'Design & Media',
    'Science & Data',
    'General',
];

export const COURSE_ICON_OPTIONS = [
    // General
    { name: 'GraduationCap', label: 'Degree / General', category: 'General', keywords: 'education college university degree bpharm mpharm pharmd general graduate', icon: GraduationCap },
    { name: 'BookOpen', label: 'Academics / Study', category: 'General', keywords: 'books arts humanities literature ba study reading', icon: BookOpen },
    { name: 'Award', label: 'Honours / Merit', category: 'General', keywords: 'award merit certificate honours diploma', icon: Award },
    { name: 'Library', label: 'Research / Humanities', category: 'General', keywords: 'library history philosophy arts research phd', icon: Library },
    { name: 'School', label: 'Campus / Teaching', category: 'General', keywords: 'school bed teaching education campus', icon: School },
    { name: 'Compass', label: 'Career / Exploration', category: 'General', keywords: 'compass navigation tourism hospitality travel', icon: Compass },
    { name: 'Lightbulb', label: 'Innovation / Startup', category: 'General', keywords: 'idea innovation entrepreneurship startup creative', icon: Lightbulb },
    { name: 'Target', label: 'Focus / Competitive', category: 'General', keywords: 'target goal exam preparation competitive', icon: Target },

    // Engineering & Tech
    { name: 'Cpu', label: 'Computer / Tech', category: 'Engineering & Tech', keywords: 'btech cse computer engineering software hardware chip it', icon: Cpu },
    { name: 'Code2', label: 'Software / Coding', category: 'Engineering & Tech', keywords: 'coding programming software bca mca web developer cs', icon: Code2 },
    { name: 'Radio', label: 'Electronics / ECE', category: 'Engineering & Tech', keywords: 'ece electronics communication telecom signal radio', icon: Radio },
    { name: 'Zap', label: 'Electrical / Power', category: 'Engineering & Tech', keywords: 'eee electrical energy power grid voltage', icon: Zap },
    { name: 'Wrench', label: 'Mechanical / Tools', category: 'Engineering & Tech', keywords: 'mechanical workshop maintenance tools engineering', icon: Wrench },
    { name: 'Cog', label: 'Automation / Robotics', category: 'Engineering & Tech', keywords: 'robotics automation industrial manufacturing gear mechatronics', icon: Cog },
    { name: 'Building2', label: 'Civil / Architecture', category: 'Engineering & Tech', keywords: 'civil architecture barch construction structural urban building', icon: Building2 },
    { name: 'Hammer', label: 'Construction / Infra', category: 'Engineering & Tech', keywords: 'construction infrastructure civil site', icon: Hammer },
    { name: 'Plane', label: 'Aviation / Aerospace', category: 'Engineering & Tech', keywords: 'aviation aerospace aeronautical pilot flight', icon: Plane },
    { name: 'Car', label: 'Automobile / EV', category: 'Engineering & Tech', keywords: 'automobile automotive ev vehicle mobility', icon: Car },

    // Medical & Pharmacy
    { name: 'HeartPulse', label: 'Medicine / MBBS', category: 'Medical & Pharmacy', keywords: 'mbbs medical doctor hospital health cardiology medicine', icon: HeartPulse },
    { name: 'Stethoscope', label: 'Clinical / Nursing', category: 'Medical & Pharmacy', keywords: 'doctor clinical nursing bsc nurse physician healthcare bds dental', icon: Stethoscope },
    { name: 'Pill', label: 'Pharmacy / Drugs', category: 'Medical & Pharmacy', keywords: 'pharmacy bpharm mpharm pharmd pharma medicine tablet drug', icon: Pill },
    { name: 'FlaskConical', label: 'Chemistry / Lab', category: 'Medical & Pharmacy', keywords: 'chemistry pharmaceutical lab formulation chemical bsc', icon: FlaskConical },
    { name: 'Microscope', label: 'Biotech / Diagnostics', category: 'Medical & Pharmacy', keywords: 'biotech microbiology pathology diagnostics lab research', icon: Microscope },
    { name: 'Dna', label: 'Genetics / Life Sci', category: 'Medical & Pharmacy', keywords: 'dna genetics biology life sciences bioinformatics', icon: Dna },
    { name: 'Activity', label: 'Physiotherapy / Allied', category: 'Medical & Pharmacy', keywords: 'physiotherapy bpt allied health therapy fitness', icon: Activity },
    { name: 'ShieldPlus', label: 'Public Health', category: 'Medical & Pharmacy', keywords: 'public health hospital administration safety care', icon: ShieldPlus },

    // Business & Law
    { name: 'Briefcase', label: 'MBA / Management', category: 'Business & Law', keywords: 'mba bba business management corporate career office', icon: Briefcase },
    { name: 'TrendingUp', label: 'Marketing / Growth', category: 'Business & Law', keywords: 'marketing sales growth strategy business analytics', icon: TrendingUp },
    { name: 'Landmark', label: 'Banking / Economics', category: 'Business & Law', keywords: 'banking economics finance government civil services', icon: Landmark },
    { name: 'Calculator', label: 'Accounting / Commerce', category: 'Business & Law', keywords: 'bcom mcom accounting ca cma cs commerce tax', icon: Calculator },
    { name: 'BadgeDollarSign', label: 'Finance / FinTech', category: 'Business & Law', keywords: 'finance fintech investment wealth money', icon: BadgeDollarSign },
    { name: 'Scale', label: 'Law / Legal', category: 'Business & Law', keywords: 'law llb llm legal judiciary advocate clat', icon: Scale },
    { name: 'Handshake', label: 'HR / Hospitality', category: 'Business & Law', keywords: 'hr human resources hospitality hotel management relations', icon: Handshake },

    // Design & Media
    { name: 'Palette', label: 'Design / Fine Arts', category: 'Design & Media', keywords: 'design bdes mdes fine arts fashion interior creative art', icon: Palette },
    { name: 'PenTool', label: 'Product / UX Design', category: 'Design & Media', keywords: 'ux ui graphic product industrial design illustration', icon: PenTool },
    { name: 'Camera', label: 'Photography / Media', category: 'Design & Media', keywords: 'photography journalism media mass communication', icon: Camera },
    { name: 'Film', label: 'Film / Animation', category: 'Design & Media', keywords: 'film animation vfx video cinema entertainment', icon: Film },
    { name: 'Music', label: 'Music / Performing', category: 'Design & Media', keywords: 'music performing arts sound audio', icon: Music },
    { name: 'Megaphone', label: 'Advertising / PR', category: 'Design & Media', keywords: 'advertising pr digital marketing communications journalism', icon: Megaphone },
    { name: 'Globe', label: 'Languages / Intl', category: 'Design & Media', keywords: 'languages international relations global travel tourism', icon: Globe },

    // Science & Data
    { name: 'Database', label: 'Data Science', category: 'Science & Data', keywords: 'data science analytics sql big data bsc', icon: Database },
    { name: 'BrainCircuit', label: 'AI / Machine Learning', category: 'Science & Data', keywords: 'ai artificial intelligence machine learning ml neural', icon: BrainCircuit },
    { name: 'BarChart3', label: 'Statistics / Analytics', category: 'Science & Data', keywords: 'statistics math analytics quantitative bi', icon: BarChart3 },
    { name: 'Atom', label: 'Physics / Pure Sci', category: 'Science & Data', keywords: 'physics nuclear quantum science bsc msc', icon: Atom },
    { name: 'Leaf', label: 'Environment / Botany', category: 'Science & Data', keywords: 'environment botany ecology sustainability forestry', icon: Leaf },
    { name: 'Sprout', label: 'Agriculture / Food', category: 'Science & Data', keywords: 'agriculture food tech agritech horticulture', icon: Sprout },
];

export const COURSE_ICON_MAP = Object.fromEntries(
    COURSE_ICON_OPTIONS.map((option) => [option.name, option.icon])
);

export function getCourseIcon(iconName) {
    if (iconName && Object.hasOwn(COURSE_ICON_MAP, iconName)) {
        return COURSE_ICON_MAP[iconName];
    }
    return GraduationCap;
}

export function getCourseIconOption(iconName) {
    return COURSE_ICON_OPTIONS.find((option) => option.name === iconName) || COURSE_ICON_OPTIONS[0];
}

const SUGGESTION_RULES = [
    [/\b(mbbs|md|ms|cardio|neet)\b/i, 'HeartPulse'],
    [/\b(bds|dental|nurs|physician|clinic)\b/i, 'Stethoscope'],
    [/\b(b\.?\s?pharm|m\.?\s?pharm|pharm\.?\s?d|pharmac)\b/i, 'Pill'],
    [/\b(physiotherap|bpt|allied)\b/i, 'Activity'],
    [/\b(biotech|microbiolog|patholog)\b/i, 'Microscope'],
    [/\b(genetic|bioinformatic|life sci)\b/i, 'Dna'],
    [/\b(chem)\b/i, 'FlaskConical'],
    [/\b(data sci|database|big data)\b/i, 'Database'],
    [/\b(artificial intelligence|\bai\b|machine learning|\bml\b)\b/i, 'BrainCircuit'],
    [/\b(ece|electron|telecom|communicat)\b/i, 'Radio'],
    [/\b(eee|electrical|power)\b/i, 'Zap'],
    [/\b(mech)\b/i, 'Wrench'],
    [/\b(robot|automat|mechatron)\b/i, 'Cog'],
    [/\b(civil|arch|b\.?\s?arch|nata)\b/i, 'Building2'],
    [/\b(aero|aviation)\b/i, 'Plane'],
    [/\b(auto|vehicle)\b/i, 'Car'],
    [/\b(bca|mca|coding|software|web)\b/i, 'Code2'],
    [/\b(b\.?\s?tech|m\.?\s?tech|cse|computer|it|jee|wbjee|bitsat|gate)\b/i, 'Cpu'],
    [/\b(mba|bba|management|pgdm|cat|mat|xat|cmat|snap)\b/i, 'Briefcase'],
    [/\b(law|llb|llm|legal|clat|ailet)\b/i, 'Scale'],
    [/\b(b\.?\s?com|m\.?\s?com|account|chartered|\bca\b)\b/i, 'Calculator'],
    [/\b(financ|fintech)\b/i, 'BadgeDollarSign'],
    [/\b(econ|bank|upsc)\b/i, 'Landmark'],
    [/\b(design|b\.?\s?des|m\.?\s?des|fashion|art|nid|nift|uceed)\b/i, 'Palette'],
    [/\b(ux|ui|graphic|product design)\b/i, 'PenTool'],
    [/\b(film|animat|vfx)\b/i, 'Film'],
    [/\b(journal|mass comm|media|photo)\b/i, 'Camera'],
    [/\b(physic|cuet)\b/i, 'Atom'],
    [/\b(stat)\b/i, 'BarChart3'],
    [/\b(agri|food)\b/i, 'Sprout'],
    [/\b(environ|botan|ecolog)\b/i, 'Leaf'],
];

export function suggestIconForCourseName(courseName = '') {
    const text = String(courseName || '').trim();
    if (!text) return null;
    for (const [pattern, iconName] of SUGGESTION_RULES) {
        if (pattern.test(text)) return iconName;
    }
    return null;
}
