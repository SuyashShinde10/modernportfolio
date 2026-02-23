import React from 'react';

export default function MagazineButton({ children, href, className = '' }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-block px-8 py-4 border border-ink text-ink font-sans uppercase tracking-widest text-sm transition-colors duration-300 hover:bg-ink hover:text-paper ${className}`}
        >
            {children}
        </a>
    );
}
