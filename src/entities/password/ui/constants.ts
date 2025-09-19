import { RecordType } from "../model/types";

import LDAPRecord from "./LDAPRecord.vue";
import LocalRecord from "./LocalRecord.vue";

export const options = [
  {
    value: RecordType.Local,
    label: "Local",
  },
  {
    value: RecordType.LDAP,
    label: "LDAP",
  },
];

export const ComputedPasswordRecordComponent = {
  [RecordType.Local]: () => LocalRecord,
  [RecordType.LDAP]: () => LDAPRecord,
} as const;
