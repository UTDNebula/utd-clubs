import { randomUUID } from 'node:crypto';
import { OutsideTransactionalTestContextError } from '@tests/helpers/db';
import { eq } from 'drizzle-orm';
import { db } from '@/server/db';
import { InsertClub } from '@/server/db/models';
import { club } from '@/server/db/schema/club';

describe('Vitest db mock', () => {
  const suffix = randomUUID();

  const testClub: InsertClub = {
    name: `Test Club (${suffix})`,
    slug: `vitest-generated-club-${suffix}`,
    description: `Test club at UTD (${suffix})`,
  };

  it('should error outside transactional test context', async () => {
    expect(() => db.select()).toThrow(OutsideTransactionalTestContextError);
  });

  testWithDb('should interact with database', async () => {
    const returned = await db.insert(club).values(testClub).returning();
    expect(returned).toHaveLength(1);
    const first = returned[0];
    expect(first?.name).toEqual(testClub.name);
  });

  testWithDb('transactions should be unique', async () => {
    const found = await db
      .select()
      .from(club)
      .where(eq(club.slug, testClub.slug));
    expect(found).toHaveLength(0);
  });
});
