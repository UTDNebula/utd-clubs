'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import Panel from '@nebula-library/components/Panel';
import { SelectOfficer } from '@/server/db/models';
import ClubOfficer from './ClubOfficer';

export default function ClubOfficersCard({
  officers,
  id,
}: {
  officers: SelectOfficer[];
  id?: string;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [maxHeight, setMaxHeight] = useState<number | null>(null);
  const [needsTruncation, setNeedsTruncation] = useState(false);

  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const rightSide = document.getElementById('club-content-right');
    if (!rightSide || !contentRef.current) return;

    const updateHeight = () => {
      const rightSide = document.getElementById('club-content-right');
      const officerContainer = document.getElementById(
        id || 'officer-card-wrapper',
      ); // Finds the card wrapper

      if (!rightSide || !officerContainer || !contentRef.current) return;

      const rightBottom = rightSide.getBoundingClientRect().bottom;
      const officerTop = officerContainer.getBoundingClientRect().top;

      // The height of the officer card at start should be the distance between officer's top and the right side's bottom
      const targetHeight = rightBottom - officerTop; // will be negative in mobile -> sets truncation to true, but maxHeight is default 300px
      const contentHeight = contentRef.current.scrollHeight + 80;
      const collapsedHeight = Math.max(targetHeight, 230); // at least 230px to show 2 officers
      setMaxHeight(collapsedHeight);
      // Only show the toggle when there's another officer to reveal.
      setNeedsTruncation(
        officers.length > 3 &&
          targetHeight > 0 &&
          contentHeight > collapsedHeight,
      );
    };

    updateHeight(); // initial measure

    // re-measure if the window is resized or description expands
    const observer = new ResizeObserver(updateHeight);
    observer.observe(rightSide);
    if (contentRef.current) observer.observe(contentRef.current);

    return () => observer.disconnect();
  }, [officers, id]);

  return (
    <Panel
      className="text-sm"
      slotClassNames={{ collapse: 'relative' }}
      id={id}
      smallPadding
      heading="Officers"
      enableCollapsing={
        needsTruncation
          ? {
              toggleOnHeadingClick: true,
              collapsedSize: maxHeight ?? undefined,
            }
          : false
      }
      collapse={needsTruncation && !isExpanded}
      onCollapseClick={() => setIsExpanded((prev) => !prev)}
    >
      <div className="min-h-0 flex-1 overflow-hidden">
        <div ref={contentRef} className="flex flex-col gap-4">
          {officers.length > 0 ? (
            officers.map((officer) => (
              <ClubOfficer key={officer.name} officer={officer} />
            ))
          ) : (
            <span className="text-sm text-slate-600 dark:text-slate-400">
              No officers listed
            </span>
          )}
        </div>
      </div>

      {needsTruncation && (
        <div
          className={`${needsTruncation && !isExpanded ? 'absolute' : ''} bottom-0 left-0 w-full`}
        >
          {/* fade overlay only shows if content is taller than right side AND not expanded */}
          {!isExpanded && (
            <div className="pointer-events-none h-16 bg-gradient-to-t from-white to-transparent dark:from-neutral-800" />
          )}
          <div className="z-10 border-t border-slate-300 bg-white pt-2 dark:border-slate-700 dark:bg-neutral-800">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-royal dark:text-cornflower-300 hover:text-royalDark dark:hover:text-cornflower-400 focus:text-royalDark dark:focus:text-cornflower-400 w-full text-center text-sm font-semibold underline decoration-transparent outline-0 transition hover:decoration-inherit focus:decoration-inherit"
            >
              {isExpanded ? 'Show less' : 'See all officers'}
            </button>
          </div>
        </div>
      )}
    </Panel>
  );
}
