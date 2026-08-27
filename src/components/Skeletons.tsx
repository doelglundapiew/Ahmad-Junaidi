import React from 'react';

/**
 * Skeleton Loader Component for Services Section Cards
 */
export const ServiceCardSkeleton: React.FC = () => {
  return (
    <div
      className="bg-white rounded-[6px] border border-[#E5E5E5] overflow-hidden flex flex-col shadow-xs"
      aria-hidden="true"
    >
      {/* Image Skeleton with Shimmer */}
      <div className="relative aspect-16/10 overflow-hidden bg-[#1c1d1f] animate-shimmer-dark flex items-center justify-center">
        <div className="flex flex-col items-center gap-2 opacity-30">
          <svg
            className="w-8 h-8 text-white/50 animate-pulse"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12l6 4.5"
            />
          </svg>
          <div className="h-2 w-20 bg-white/20 rounded-full animate-pulse" />
        </div>
      </div>

      {/* Body Skeleton */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
        <div>
          {/* Title line */}
          <div className="h-6 bg-[#E5E5E5] rounded-[4px] w-3/4 mb-4 animate-shimmer" />

          {/* Description lines */}
          <div className="space-y-2 mb-6">
            <div className="h-3.5 bg-[#EFEFEF] rounded-[3px] w-full animate-shimmer" />
            <div className="h-3.5 bg-[#EFEFEF] rounded-[3px] w-5/6 animate-shimmer" />
            <div className="h-3.5 bg-[#EFEFEF] rounded-[3px] w-4/6 animate-shimmer" />
          </div>

          {/* Checklist items */}
          <div className="space-y-3 pt-4 border-t border-[#E5E5E5] mb-6">
            {[1, 2, 3].map((idx) => (
              <div key={idx} className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-[#E5E5E5] shrink-0 animate-pulse" />
                <div className="h-3 bg-[#EFEFEF] rounded-[3px] w-4/5 animate-shimmer" />
              </div>
            ))}
          </div>
        </div>

        {/* Action Link Skeleton */}
        <div className="flex items-center justify-between pt-2">
          <div className="h-4 bg-[#E5E5E5] rounded-[3px] w-32 animate-shimmer" />
          <div className="w-5 h-5 rounded-[4px] bg-[#E5E5E5] animate-pulse" />
        </div>
      </div>
    </div>
  );
};

/**
 * Skeleton Loader Component for Projects Section Cards
 */
export const ProjectCardSkeleton: React.FC = () => {
  return (
    <div
      className="bg-white rounded-[6px] border border-[#E5E5E5] overflow-hidden shadow-xs"
      aria-hidden="true"
    >
      {/* Image Skeleton with Aspect Ratio & Shimmer */}
      <div className="relative aspect-16/10 sm:aspect-16/11 overflow-hidden bg-[#1c1d1f] animate-shimmer-dark flex items-center justify-center">
        {/* Floating badge skeleton */}
        <div className="absolute top-4 left-4 h-6 w-28 bg-white/10 rounded-[3px] animate-pulse" />

        <div className="flex flex-col items-center gap-2 opacity-30">
          <svg
            className="w-10 h-10 text-white/50 animate-pulse"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
            />
          </svg>
          <div className="h-2 w-24 bg-white/20 rounded-full animate-pulse" />
        </div>
      </div>

      {/* Meta Footer Skeleton */}
      <div className="p-6 sm:p-7 flex items-center justify-between">
        <div className="space-y-2 w-3/4">
          <div className="h-5 bg-[#E5E5E5] rounded-[4px] w-4/5 animate-shimmer" />
          <div className="h-3.5 bg-[#EFEFEF] rounded-[3px] w-2/5 animate-shimmer" />
        </div>

        <div className="h-8 w-8 rounded-full bg-[#E5E5E5] shrink-0 animate-pulse" />
      </div>
    </div>
  );
};
