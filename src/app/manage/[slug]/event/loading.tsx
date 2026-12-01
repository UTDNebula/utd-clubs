import { EventManageHeaderSkeleton } from '@/systems/manage/events/EventManageHeader';
import { DetailsSkeleton } from '@/systems/manage/events/forms/Details';

// Shown on first load, while [eventId]/layout.tsx is still fetching the event for the header
export default function Loading() {
  return (
    // Mirrors the layout in [eventId]/layout.tsx so nothing jumps when it loads
    <div className="mx-auto mb-5 flex max-w-6xl flex-col gap-y-6 sm:px-4">
      <EventManageHeaderSkeleton />
      <div className="flex flex-col gap-y-4 max-sm:px-4">
        <DetailsSkeleton />
      </div>
    </div>
  );
}
