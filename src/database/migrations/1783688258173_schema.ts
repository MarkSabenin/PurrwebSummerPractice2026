import type { Kysely } from 'kysely';

// `any` is required here since migrations should be frozen in time. alternatively, keep a "snapshot" db interface.
export async function up(db: Kysely<any>): Promise<void> {
  await db.schema
    .createIndex('users_index')
    .on('users')
    .columns(['email', 'role_id'])
    .execute();

  await db.schema
    .createIndex('products_index')
    .on('products')
    .columns(['title'])
    .execute();

  await db.schema
    .createIndex('changes_index')
    .on('changes')
    .columns(['product_id', 'user_id'])
    .execute();
}

// `any` is required here since migrations should be frozen in time. alternatively, keep a "snapshot" db interface.
export async function down(db: Kysely<any>): Promise<void> {
  await db.schema.dropIndex('users_index').execute();
  await db.schema.dropIndex('products_index').execute();
  await db.schema.dropIndex('changes_index').execute();
}
