import { ImageResponse } from 'next/og';

const size = { width: 1200, height: 630 };

export default function socialImage(
    title = 'College Admissions & Career Counselling',
    subtitle = 'Compare Indian universities, courses, fees, and entrance exams with dedicated Kolkata counsellors.'
) {
    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '64px 72px',
                    background: 'linear-gradient(135deg, #0B417A 0%, #0D1B2A 100%)',
                    color: '#FFFFFF',
                    fontFamily: 'system-ui, -apple-system, sans-serif',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <div
                        style={{
                            width: 16,
                            height: 16,
                            borderRadius: 999,
                            backgroundColor: '#F59E0B',
                            marginRight: 14,
                        }}
                    />
                    <span style={{ fontSize: 28, fontWeight: 700, letterSpacing: '0.02em', color: '#E2E8F0' }}>
                        PerFormic Consultancy Services
                    </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 960 }}>
                    <span style={{ fontSize: title.length > 55 ? 46 : 64, fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.02em' }}>
                        {title}
                    </span>
                    <span style={{ fontSize: 30, lineHeight: 1.4, color: '#CBD5E1', marginTop: 24 }}>
                        {subtitle}
                    </span>
                </div>

                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        borderTop: '1px solid rgba(255,255,255,0.2)',
                        paddingTop: 24,
                        fontSize: 22,
                        color: '#CBD5E1',
                    }}
                >
                    <span>Park Street area, Kolkata · West Bengal</span>
                    <span style={{ color: '#FCD34D', fontWeight: 700 }}>performic.in</span>
                </div>
            </div>
        ),
        size
    );
}
