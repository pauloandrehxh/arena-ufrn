import { useId } from 'react';
import PropTypes from 'prop-types';

export function ArenaLogo({ className = 'w-10 h-10' }) {
    const uid = useId();
    const bgId = `${uid}-bg`;
    const ballId = `${uid}-ball`;
    const sandId = `${uid}-sand`;
    const clipId = `${uid}-clip`;

    return (
        <svg
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className={className}
        >
            <defs>
                <linearGradient id={bgId} x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#041D36" />
                    <stop offset="55%" stopColor="#0B3F72" />
                    <stop offset="100%" stopColor="#1368B8" />
                </linearGradient>
                <linearGradient id={ballId} x1="15" y1="9" x2="33" y2="27" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FEF08A" />
                    <stop offset="50%" stopColor="#FBBF24" />
                    <stop offset="100%" stopColor="#F59E0B" />
                </linearGradient>
                <linearGradient id={sandId} x1="6" y1="32" x2="42" y2="44" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FDE68A" />
                    <stop offset="100%" stopColor="#F59E0B" />
                </linearGradient>
                <clipPath id={clipId}>
                    <circle cx="24" cy="18.5" r="9.5" />
                </clipPath>
            </defs>

            {/* Fundo escudo/squircle azul UFRN */}
            <rect x="2" y="2" width="44" height="44" rx="13" fill={`url(#${bgId})`} />
            <rect x="2.75" y="2.75" width="42.5" height="42.5" rx="12.25" stroke="white" strokeOpacity="0.18" strokeWidth="1.5" />

            {/* Halo sutil de pôr do sol */}
            <circle cx="24" cy="18.5" r="13" fill="#FBBF24" fillOpacity="0.12" />

            {/* Bola de vôlei de praia dourada */}
            <circle cx="24" cy="18.5" r="9.5" fill={`url(#${ballId})`} />
            <g clipPath={`url(#${clipId})`} stroke="#062A4D" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.85">
                <path d="M14 15.5C18.5 13.5 23 15 26 19.5C28.2 22.8 30.8 24.5 34.5 24" />
                <path d="M23.5 8.5C20.5 13 20.5 18 23.8 22.5C25.5 24.8 26.8 26.8 27 29" />
                <path d="M33 13C28.5 14 25.5 16.2 23.5 19.5" />
                <path d="M15.5 22.5C18.2 21.8 20.8 20.5 23 18.8" />
            </g>

            {/* Rede estilizada */}
            <path d="M8 31.5H40" stroke="white" strokeOpacity="0.9" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M12 31.5V35.5M18 31.5V35.5M24 31.5V35.5M30 31.5V35.5M36 31.5V35.5" stroke="white" strokeOpacity="0.45" strokeWidth="1.1" strokeLinecap="round" />

            {/* Onda de areia na base */}
            <path d="M4 38.5C11.5 34.5 19 35.2 26 37.5C32.5 39.6 38.5 39.2 44 36.2V37C44 41.4 40.4 45 36 45H12C7.6 45 4 41.4 4 38.5Z" fill={`url(#${sandId})`} fillOpacity="0.92" />
        </svg>
    );
}

ArenaLogo.propTypes = {
    className: PropTypes.string,
};
