import type { Kysely } from 'kysely';
import { sql } from 'kysely';

// `any` is required here since migrations should be frozen in time. alternatively, keep a "snapshot" db interface.
export async function up(db: Kysely<any>): Promise<void> {
  await db.schema
    .createTable('roles')
    .addColumn('id', 'integer', (col) =>
      col.primaryKey().generatedAlwaysAsIdentity(),
    )
    .addColumn('title', 'varchar(255)', (col) => col.notNull())
    .execute();

  await db
    .insertInto('roles')
    .values([
      { title: 'admin' },
      { title: 'accountant' },
      { title: 'warehouse' },
    ])
    .execute();

  await db.schema
    .createTable('users')
    .addColumn('id', 'integer', (col) =>
      col.primaryKey().generatedAlwaysAsIdentity(),
    )
    .addColumn('role_id', 'integer', (col) => col.notNull())
    .addColumn('user_name', 'varchar(255)', (col) => col.notNull())
    .addColumn('email', 'varchar(255)', (col) => col.notNull())
    .addColumn('hash_password', 'varchar(255)', (col) => col.notNull())
    .addColumn('created_at', 'timestamp', (col) =>
      col.defaultTo(sql`NOW()`).notNull(),
    )
    .addColumn('changed_at', 'timestamp', (col) =>
      col.defaultTo(sql`NOW()`).notNull(),
    )
    .execute();

  await db
    .insertInto('users')
    .values({
      roleId: 1,
      useName: 'admin',
      email: 'admin@gmail.com',
      hashPassword:
        '$2b$10$745n8iS3orP24n1t53/bheqqIpXVS44jPX/MA6HtFv6nPezDj/Gjy',
    })
    .execute();

  await db.schema
    .alterTable('users')
    .addForeignKeyConstraint('users_fk', ['role_id'], 'roles', ['id'], (cb) =>
      cb.onDelete('cascade').onUpdate('cascade'),
    )
    .execute();

  await db.schema
    .createTable('products')
    .addColumn('id', 'integer', (col) =>
      col.primaryKey().generatedAlwaysAsIdentity(),
    )
    .addColumn('title', 'varchar(255)', (col) => col.notNull())
    .addColumn('amount', 'integer', (col) => col.notNull())
    .addColumn('max_limit', 'integer', (col) => col.notNull())
    .addColumn('created_at', 'timestamp', (col) =>
      col.defaultTo(sql`NOW()`).notNull(),
    )
    .addColumn('changed_at', 'timestamp', (col) =>
      col.defaultTo(sql`NOW()`).notNull(),
    )
    .execute();

  await db.schema
    .createTable('changes')
    .addColumn('id', 'integer', (col) =>
      col.primaryKey().generatedAlwaysAsIdentity(),
    )
    .addColumn('product_id', 'integer', (col) => col.notNull())
    .addColumn('user_id', 'integer', (col) => col.notNull())
    .addColumn('operation_type', 'varchar(255)', (col) => col.notNull())
    .addColumn('change_size', 'integer', (col) => col.notNull())
    .addColumn('created_at', 'timestamp', (col) =>
      col.defaultTo(sql`NOW()`).notNull(),
    )
    .addForeignKeyConstraint(
      'changes_fk2',
      ['product_id'],
      'products',
      ['id'],
      (cb) => cb.onDelete('cascade').onUpdate('cascade'),
    )
    .addForeignKeyConstraint(
      'changes_fk1',
      ['user_id'],
      'users',
      ['id'],
      (cb) => cb.onDelete('cascade').onUpdate('cascade'),
    )
    .execute();
}

// `any` is required here since migrations should be frozen in time. alternatively, keep a "snapshot" db interface.
export async function down(db: Kysely<any>): Promise<void> {
  await db.schema.alterTable('changes').dropConstraint('changes_fk1').execute();

  await db.schema.alterTable('changes').dropConstraint('changes_fk2').execute();

  await db.schema.alterTable('users').dropConstraint('users_fk').execute();

  await db.schema.dropTable('roles').ifExists().execute();

  await db.schema.dropTable('users').ifExists().execute();

  await db.schema.dropTable('products').ifExists().execute();

  await db.schema.dropTable('changes').ifExists().execute();
}
