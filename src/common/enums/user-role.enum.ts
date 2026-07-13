export enum UserRole {
  admin = 'admin',
  accountant = 'accountant',
  warehouse = 'warehouse',
}
export const UserRoleToID: Record<string, number> = {
  admin: 1,
  accountant: 2,
  warehouse: 3,
};
export const UserIDToRole: Record<number, string> = {
  1: 'admin',
  2: 'accountant',
  3: 'warehouse',
};
