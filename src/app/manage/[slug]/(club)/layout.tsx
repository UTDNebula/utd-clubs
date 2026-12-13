import { type ReactNode } from 'react';

// Keeps the padding the club manage pages had before it was removed from
// ../layout.tsx (the event manage pages set their own spacing instead)
export default function ClubManageLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <div className="p-4">{children}</div>;
}
