import socialImage from './search/SocialImage';

export const runtime = 'nodejs';
export const alt = 'PerFormic Consultancy Services — College Admissions & Career Counselling in Kolkata';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
    return socialImage();
}
