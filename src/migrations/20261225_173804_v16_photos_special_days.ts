import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// Dish photos re-shot in one studio look (Dec 2026), from the café's own plates.
const PHOTOS = ['cake-of-the-day', 'cappuccino', 'carrot-cake', 'chef-s-salad', 'classic-eggs-benedict', 'cold-mezze-platter', 'cupcakes', 'fresh-mint-tea', 'full-english-breakfast', 'hot-chocolate', 'hot-mezze-platter', 'istanbul-special-breakfast', 'latte', 'matcha-latte', 'mixed-grill-platter', 'red-velvet-cake', 'roasted-mixed-vegetables-plate', 'shakshuka-with-eggs', 'simit', 'simit-platter', 'smashed-avocado-on-toast', 'supernova-pancakes-or-french-toast', 'the-english-feast', 'turkish-coffee', 'turkish-eggs', 'turkish-tea', 'water-borek']
// Dishes that now have a photo and are worth showing in the home page shop.
const SHOP = ['simit-platter', 'water-borek', 'classic-eggs-benedict']

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "cafe_nova"."site_settings_special_days" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"date" timestamp(3) with time zone NOT NULL,
  	"label" varchar,
  	"closed" boolean DEFAULT true,
  	"opens" varchar,
  	"closes" varchar
  );
  
  ALTER TABLE "cafe_nova"."site_settings_special_days" ADD CONSTRAINT "site_settings_special_days_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "cafe_nova"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "site_settings_special_days_order_idx" ON "cafe_nova"."site_settings_special_days" USING btree ("_order");
  CREATE INDEX "site_settings_special_days_parent_id_idx" ON "cafe_nova"."site_settings_special_days" USING btree ("_parent_id");`)

  // A photo uploaded in the CMS always wins, and a path the team typed in themselves is left alone.
  for (const slug of PHOTOS)
    await db.execute(sql`UPDATE "cafe_nova"."menu_items" SET "photo_path" = ${`/img/meals/${slug}.webp`} WHERE "slug" = ${slug} AND "photo_id" IS NULL AND ("photo_path" IS NULL OR "photo_path" = '' OR "photo_path" LIKE '/img/dishes/%')`)
  for (const slug of SHOP)
    await db.execute(sql`UPDATE "cafe_nova"."menu_items" SET "in_shop" = true WHERE "slug" = ${slug}`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "cafe_nova"."site_settings_special_days" CASCADE;`)
}
