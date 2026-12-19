import { pageMeta, noIndex } from '../search/metadata';
import View from './View';

export const metadata = { ...pageMeta('/book-appointment', 'Book a counselling session', 'Sign in to book or manage an appointment with a PerFormic counsellor.'), robots: noIndex };
export default View;
