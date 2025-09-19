export const LocalStorageKeys = {
  Records: "records",
} as const;

export type LocalStorageKeys =
  (typeof LocalStorageKeys)[keyof typeof LocalStorageKeys];

export const RecordType = {
  Local: "LOCAL",
  LDAP: "LDAP",
} as const;

export type RecordType = (typeof RecordType)[keyof typeof RecordType];

export type PasswordRecordTag = {
  text: string;
}

export type PasswordRecord = {
  id: string;
  type: RecordType;
  tags: PasswordRecordTag[];
  login: string;
  password?: string;
};

export type ParsedStorage = {
  [LocalStorageKeys.Records]: PasswordRecord[];
};
