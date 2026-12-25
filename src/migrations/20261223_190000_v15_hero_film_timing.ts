import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// Hero film v31 (36 s): caption times only. A caption the café has re-timed or renamed is left alone.
const ROWS = [
  { title: 'Sourdough, smashed avocado and two poached eggs.', wasFrom: 2.8, from: 2.6, to: 7 },
  { title: 'First, the beans.', wasFrom: 10.4, from: 11.9, to: 15.9 },
  { title: 'Coffee from Alchemy.', wasFrom: 18.7, from: 19.7, to: 22.6 },
  { title: 'A little milk. A little patience.', wasFrom: 23.4, from: 24, to: 27.2 },
  { title: 'Breakfast first. Then the river.', wasFrom: 28.6, from: 29, to: 31.4 },
  { title: 'A short walk from Richmond Bridge.', wasFrom: 32.2, from: 32.4, to: 38 },
]

export async function up({ db }: MigrateUpArgs): Promise<void> {
  for (const r of ROWS)
    await db.execute(sql`UPDATE "cafe_nova"."homepage_hero_captions" SET "from" = ${r.from}, "to" = ${r.to} WHERE "title" = ${r.title} AND "from" = ${r.wasFrom}`)
}

export async function down(_: MigrateDownArgs): Promise<void> {}
