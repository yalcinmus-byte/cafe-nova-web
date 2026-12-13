import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// Older dish images re-shot in the same wooden-table look as the café's photo shoot (new file names refresh the image cache).
const PAIRS: [string, string][] = [["/img/dishes/shakshuka-v2.webp", "/img/dishes/shakshuka-v3.webp"], ["/img/dishes/cilbir-v2.webp", "/img/dishes/cilbir-v3.webp"], ["/img/dishes/avocado-v2.webp", "/img/dishes/avocado-v3.webp"], ["/img/dishes/chef-salad.webp", "/img/dishes/chef-salad-v2.webp"], ["/img/dishes/veg-plate.webp", "/img/dishes/veg-plate-v2.webp"], ["/img/dishes/full-english-v2.webp", "/img/dishes/full-english-v3.webp"], ["/img/dishes/cupcakes.webp", "/img/dishes/cupcakes-v2.webp"]]

export async function up({ db }: MigrateUpArgs): Promise<void> {
  for (const [from, to] of PAIRS) await db.execute(sql`UPDATE "cafe_nova"."menu_items" SET "photo_path" = ${to} WHERE "photo_path" = ${from}`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  for (const [from, to] of PAIRS) await db.execute(sql`UPDATE "cafe_nova"."menu_items" SET "photo_path" = ${from} WHERE "photo_path" = ${to}`)
}
