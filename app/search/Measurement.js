'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { measure } from './events';

export default function Measurement() {
    const path = usePathname();
    useEffect(() => {
        if (/^\/(admin|agent|auth|profile|login|register|forgot-password)(\/|$)/.test(path)) return;
        if (/^(\/(bn|hi))?\/admission-counselling-kolkata$/.test(path)) measure('counselling_view');
        const click = event => {
            const link = event.target.closest?.('a');
            if (link?.protocol === 'tel:') measure('phone_click');
            if (link?.pathname === '/book-appointment') measure('booking_start');
        };
        document.addEventListener('click', click);
        return () => document.removeEventListener('click', click);
    }, [path]);
    return null;
}
