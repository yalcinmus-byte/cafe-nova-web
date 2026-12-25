import * as migration_20261021_140053_initial from './20261021_140053_initial';
import * as migration_20261021_195220_v3_orders_reviews_partners from './20261021_195220_v3_orders_reviews_partners';
import * as migration_20261021_205159_weekend_first_slot from './20261021_205159_weekend_first_slot';
import * as migration_20261022_204934_v4_shop from './20261022_204934_v4_shop';
import * as migration_20261023_114734_v5_seasonal_photo from './20261023_114734_v5_seasonal_photo';
import * as migration_20261024_093150_v6_content_cms_hq from './20261024_093150_v6_content_cms_hq';
import * as migration_20261024_100751_v7_careers_teaser from './20261024_100751_v7_careers_teaser';
import * as migration_20261024_104045_v8_whatsapp from './20261024_104045_v8_whatsapp';
import * as migration_20261025_121500_v9_dish_photos from './20261025_121500_v9_dish_photos';
import * as migration_20261025_214802_v10_offers_allergy_partners from './20261025_214802_v10_offers_allergy_partners';
import * as migration_20261213_141500_v11_real_photos_counter from './20261213_141500_v11_real_photos_counter';
import * as migration_20261213_144500_v12_matched_photos from './20261213_144500_v12_matched_photos';
import * as migration_20261213_152500_v13_restore_photos from './20261213_152500_v13_restore_photos';
import * as migration_20261223_175500_v14_hero_film from './20261223_175500_v14_hero_film';
import * as migration_20261223_190000_v15_hero_film_timing from './20261223_190000_v15_hero_film_timing';
import * as migration_20261225_173804_v16_photos_special_days from './20261225_173804_v16_photos_special_days';

export const migrations = [
  {
    up: migration_20261021_140053_initial.up,
    down: migration_20261021_140053_initial.down,
    name: '20261021_140053_initial',
  },
  {
    up: migration_20261021_195220_v3_orders_reviews_partners.up,
    down: migration_20261021_195220_v3_orders_reviews_partners.down,
    name: '20261021_195220_v3_orders_reviews_partners',
  },
  {
    up: migration_20261021_205159_weekend_first_slot.up,
    down: migration_20261021_205159_weekend_first_slot.down,
    name: '20261021_205159_weekend_first_slot',
  },
  {
    up: migration_20261022_204934_v4_shop.up,
    down: migration_20261022_204934_v4_shop.down,
    name: '20261022_204934_v4_shop',
  },
  {
    up: migration_20261023_114734_v5_seasonal_photo.up,
    down: migration_20261023_114734_v5_seasonal_photo.down,
    name: '20261023_114734_v5_seasonal_photo',
  },
  {
    up: migration_20261024_093150_v6_content_cms_hq.up,
    down: migration_20261024_093150_v6_content_cms_hq.down,
    name: '20261024_093150_v6_content_cms_hq',
  },
  {
    up: migration_20261024_100751_v7_careers_teaser.up,
    down: migration_20261024_100751_v7_careers_teaser.down,
    name: '20261024_100751_v7_careers_teaser',
  },
  {
    up: migration_20261024_104045_v8_whatsapp.up,
    down: migration_20261024_104045_v8_whatsapp.down,
    name: '20261024_104045_v8_whatsapp',
  },
  {
    up: migration_20261025_121500_v9_dish_photos.up,
    down: migration_20261025_121500_v9_dish_photos.down,
    name: '20261025_121500_v9_dish_photos',
  },
  {
    up: migration_20261025_214802_v10_offers_allergy_partners.up,
    down: migration_20261025_214802_v10_offers_allergy_partners.down,
    name: '20261025_214802_v10_offers_allergy_partners',
  },
  {
    up: migration_20261213_141500_v11_real_photos_counter.up,
    down: migration_20261213_141500_v11_real_photos_counter.down,
    name: '20261213_141500_v11_real_photos_counter',
  },
  {
    up: migration_20261213_144500_v12_matched_photos.up,
    down: migration_20261213_144500_v12_matched_photos.down,
    name: '20261213_144500_v12_matched_photos',
  },
  {
    up: migration_20261213_152500_v13_restore_photos.up,
    down: migration_20261213_152500_v13_restore_photos.down,
    name: '20261213_152500_v13_restore_photos',
  },
  {
    up: migration_20261223_175500_v14_hero_film.up,
    down: migration_20261223_175500_v14_hero_film.down,
    name: '20261223_175500_v14_hero_film',
  },
  {
    up: migration_20261223_190000_v15_hero_film_timing.up,
    down: migration_20261223_190000_v15_hero_film_timing.down,
    name: '20261223_190000_v15_hero_film_timing',
  },
  {
    up: migration_20261225_173804_v16_photos_special_days.up,
    down: migration_20261225_173804_v16_photos_special_days.down,
    name: '20261225_173804_v16_photos_special_days'
  },
];
