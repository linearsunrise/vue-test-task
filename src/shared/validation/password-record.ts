import { object, string, array } from "yup";

import { LocalStorageKeys, type PasswordRecord, RecordType } from "../../entities/password/model/types";

export const passwordRecordSchema = object<PasswordRecord>({
  id: string().required(),
  type: string().oneOf(Object.values(RecordType)),
  tags: array().of(string()),
  login: string().required(),
  password: string().when("type", {
    is: RecordType.Local,
    then: (schema) => schema.required(),
    otherwise: (schema) => schema,
  }),
});

export const storeSchema = object({
  [LocalStorageKeys.Records]: array().of(passwordRecordSchema),
});