import { notFound } from 'next/navigation';
import { type ReactNode } from 'react';
import EventManageHeader from '@/systems/manage/events/EventManageHeader';
import { api } from '@/trpc/server';

/**
 * Shared by every tab of the event manage page (Details, Registration, Attendance).
 * The header lives here so it stays on screen while switching tabs.
 */
const EventManageLayout = async (props: {
  params: Promise<{ slug: string; eventId: string }>;
  children: ReactNode;
}) => {
  const { slug, eventId } = await props.params;

  const event = await api.event.byId({ eventId });
  if (!event) {
    notFound();
  }

  return (
    // Same layout as src/app/events/(directory)/layout.tsx: on phones the header
    // runs edge to edge and only the content below it gets side padding.
    // A div, not <main>, because ../../layout.tsx already renders the <main>.
    <div className="mx-auto mb-5 flex max-w-6xl flex-col gap-y-6 sm:px-4">
      <EventManageHeader slug={slug} eventId={eventId} eventName={event.name} />
      <div className="flex flex-col gap-y-4 max-sm:px-4">{props.children}</div>
    </div>
  );
};

export default EventManageLayout;
