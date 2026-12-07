import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';

/**
 * GuideViewerPage
 *
 * Shows one of the PDF guides (files in client/public/pdf-links) under a
 * sticky header with a "Back" button, so visitors can always return to the
 * homepage to explore other guides or start a chat.
 *
 * Route: /guides/:slug
 */

// slug (used in the URL) -> title and PDF file name
const GUIDES = {
  'career-search': { title: 'Job Search Guidance', file: 'Career-Search.pdf' },
  'resume-guide': { title: 'Resume Upgrade', file: 'Resume-Guide.pdf' },
  'time-management': { title: 'Time Management', file: 'Time-Management.pdf' },
  'interview-guide': { title: 'Interview Skills', file: 'Interview-Guide.pdf' },
  'presentation-techniques': { title: 'Presentation Techniques', file: 'Presentation-Techniques.pdf' },
  'research-process': { title: 'Research Process', file: 'Research-Process.pdf' },
};

export default function GuideViewerPage() {
  const { slug } = useParams();
  const guide = GUIDES[slug];

  if (!guide) return <Navigate to="/" replace />;

  const pdfUrl = `/pdf-links/${guide.file}`;

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <header className="flex items-center justify-between gap-3 px-4 py-3 bg-white border-b border-gray-200">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Knobull
        </Link>
        <h1 className="hidden sm:block text-sm font-bold text-gray-900 truncate">{guide.title}</h1>
        <a
          href={pdfUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900"
        >
          Open PDF
          <ExternalLink className="w-4 h-4" />
        </a>
      </header>

      <iframe
        title={guide.title}
        src={pdfUrl}
        className="flex-1 w-full border-0 bg-white"
      />
    </div>
  );
}
