'use client';

import Link from 'next/link';

export default function SectionHeading({
  subtitle,
  title,
  description,
  center = true,
  light = false,
}) {
  return (
    <div className={`mb-12 ${center ? 'text-center' : ''}`}>
      {subtitle && (
        <span
          className={`inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-4 ${
            light
              ? 'bg-white/10 text-white/80'
              : 'bg-primary/10 text-primary'
          }`}
        >
          {subtitle}
        </span>
      )}
      <h2
        className={`text-3xl md:text-4xl font-bold mb-4 ${
          light ? 'text-white' : 'text-gray-900'
        }`}
      >
        {title}
      </h2>
      <div className={`section-divider ${center ? 'mx-auto' : ''} mb-5`} />
      {description && (
        <p
          className={`text-lg max-w-2xl ${center ? 'mx-auto' : ''} ${
            light ? 'text-white/70' : 'text-gray-600'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
