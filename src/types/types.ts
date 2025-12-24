export interface Account {
  id: number;
  label?: string[] | null;
  type: 'LDAP' | 'Локальная';
  login: string;
  password?: string | null;
}
