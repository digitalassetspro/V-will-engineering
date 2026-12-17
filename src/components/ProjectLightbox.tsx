import React, { useEffect } from 'react';
import { X, ArrowRight, Check } from 'lucide-react';
import type { ProjectCaseStudy } from '../data/siteData';

interface ProjectLightboxProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onRequestEstimate: (serviceSlug: string) => void;
}

export function ProjectLightbox({ project, onClose, onRequestEstimate }: ProjectLightboxProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#202724]/80 p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-case-study-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#F7F5EF] text-[#202724] rounded-sm border border-[#B9B9B1] overflow-hidden my-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-[#202724] text-[#F7F5EF] shrink-0">
          <div className="min-w-0">
            <p className="text-xs text-[#C6A46A] font-medium">
              {project.category} · {project.region}
            </p>
            <h2
              id="project-case-study-title"
              className="text-base sm:text-lg font-bold text-[#F7F5EF] truncate mt-0.5"
            >
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-10 h-10 inline-flex items-center justify-center rounded-sm bg-white/10 hover:bg-white/20 text-[#F7F5EF] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Case Study Content */}
        <div className="overflow-y-auto p-5 sm:p-7 space-y-6">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm bg-[#202724]">
            <img
              src={project.imagePath}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 py-3 text-xs text-[#F7F5EF]/95">
              {project.documentationNote}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-bold text-[#0B493B]">Engineering Challenge</h3>
              <p className="text-sm text-[#454F4B] mt-2 leading-relaxed">{project.challenge}</p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#0B493B]">Execution Approach</h3>
              <p className="text-sm text-[#454F4B] mt-2 leading-relaxed">{project.approach}</p>
            </div>
          </div>

          <div className="bg-white border border-[#B9B9B1]/60 rounded-sm p-5">
            <h3 className="text-sm font-bold text-[#202724] mb-3">Scope Elements Covered</h3>
            <ul className="space-y-2">
              {project.scope.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#454F4B]">
                  <Check className="w-4 h-4 text-[#0B493B] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[#B9B9B1]/50 pt-4">
            <h3 className="text-sm font-bold text-[#0B493B]">Delivered Outcome Focus</h3>
            <p className="text-sm text-[#202724] mt-1.5 leading-relaxed">{project.outcome}</p>
          </div>
        </div>

        {/* Footer Action */}
        <div className="px-5 sm:px-6 py-4 bg-[#EFECE3] border-t border-[#B9B9B1]/60 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <span className="text-xs text-[#454F4B]">
            Planning a similar scope in South India? Discuss requirements with our engineers.
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestEstimate(project.relatedServiceSlug);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#F7F5EF] bg-[#0B493B] hover:bg-[#07352B] rounded-sm transition-colors cursor-pointer min-h-[42px]"
          >
            <span>Discuss a Similar Project</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
