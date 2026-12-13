import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { applyV11Content } from '../seed/v11-content'

// Content only (no schema change): photos from the café's shoot, Cakes & bakes, home pick.
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  await applyV11Content(payload, req)
}

export async function down(_: MigrateDownArgs): Promise<void> {}
