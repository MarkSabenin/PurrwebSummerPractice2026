// import { UserRole } from '../common/enums/user-role.enum.js';
// import { Generated } from 'kysely';

// export interface RoleTable {
//   role_id: Generated<number>;
//   title: UserRole;
// }

// export interface UserTable {
//   user_id: Generated<number>;
//   role_id: number;
//   user_name: string;
//   email: string;
//   hash_password: string;
//   created_at: Generated<Date>;
//   changed_at: Generated<Date>;
// }

// export interface ProductTable {
//   prod_id: Generated<number>;
//   title: string;
//   amount: number;
//   max_limit: number;
//   created_at: Generated<Date>;
//   changed_at: Generated<Date>;
// }

// export interface ChangesTable {
//   change_id: Generated<number>;
//   prod_id: number
//   operation_type: string;
//   change_size: number;
//   user_id: number;
//   created_at: Generated<Date>;
// }

// export interface Database {
//   roles: RoleTable;
//   users: UserTable;
//   products: ProductTable;
//   change: ChangesTable;
// }
// // роль (id, название)
// // пользователи (id, роль, фио, email, хеш пароля)
// // категории (id, имя, вместимость)
// // товары (id, категория, количество) (id=инвентарный номер, категория=номенклатурный номер)
// // накладные (id, дата, id сотрудника) (мб тип операции, хотя излишне так как напрямую зависит от роли)
