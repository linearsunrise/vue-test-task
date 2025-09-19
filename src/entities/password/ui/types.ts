import type { PasswordRecord } from "../model/types";

export type PasswordRecordComponentEmits = {
  (e: "delete"): void;
  (e: "update", value: PasswordRecord): void;
};

export type PasswordRecordComponentProps = {
  value: PasswordRecord;
};
