import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// New hero film (v28, 36 s web cut): the launch captions move to the new scenes.
// Each row is matched on its original title and start time, so a caption the café has edited is left alone.
type Row = { was: string; wasFrom: number; from: number; to: number; title: string; body: string | null; center: boolean | null }
const ROWS: Row[] = [
  { was: 'Sourdough, smashed avocado and two poached eggs.', wasFrom: 2.6, from: 2.8, to: 8.2, title: 'Sourdough, smashed avocado and two poached eggs.', body: 'Cooked to order in our kitchen, every morning.', center: null },
  { was: 'Coffee from Alchemy.', wasFrom: 8.4, from: 10.4, to: 15, title: 'First, the beans.', body: null, center: null },
  { was: 'Pulled for you, not before.', wasFrom: 15.4, from: 18.7, to: 22.4, title: 'Coffee from Alchemy.', body: 'Speciality beans, roasted by hand in London. Pulled for you, not before.', center: null },
  { was: 'A little milk. A little patience.', wasFrom: 20.6, from: 23.4, to: 27.4, title: 'A little milk. A little patience.', body: 'Organic milk from Waitrose, steamed for every cup.', center: null },
  { was: 'Breakfast first. Then the river.', wasFrom: 26, from: 28.6, to: 31.4, title: 'Breakfast first. Then the river.', body: null, center: null },
  { was: 'A short walk from Richmond Bridge.', wasFrom: 31, from: 32.2, to: 37, title: 'A short walk from Richmond Bridge.', body: null, center: null },
]

export async function up({ db }: MigrateUpArgs): Promise<void> {
  for (const r of ROWS)
    await db.execute(sql`UPDATE "cafe_nova"."homepage_hero_captions" SET "from" = ${r.from}, "to" = ${r.to}, "title" = ${r.title}, "body" = ${r.body}, "center" = ${r.center} WHERE "title" = ${r.was} AND "from" = ${r.wasFrom}`)
}

export async function down(_: MigrateDownArgs): Promise<void> {}
