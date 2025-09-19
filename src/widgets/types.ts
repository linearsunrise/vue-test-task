export const RecordType = {
  Local: 'LOCAL',
  LDAP: 'LDAP',
} as const;

export type RecordType = typeof RecordType[keyof typeof RecordType];

export type FieldProps = {
  id: string,
  type: RecordType,
  tags: string[],
  login: string,
  password?: string,
}

export type FieldEmits = {
  (e: 'remove', id: string): void;
}