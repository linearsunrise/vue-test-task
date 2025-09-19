import { passwordRecordSchema } from "@/shared/validation/password-record";

import { LocalStorageKeys, type PasswordRecord } from "./types";

export const localStorageProxy = <T extends object>(target: T) => {
  return new Proxy(target, {
    set(target, prop, newValue) {
      const status = Reflect.set(target, prop, newValue);

      if (prop === LocalStorageKeys.Records) {
        const items = newValue as PasswordRecord[];
        const validItems = items.filter((val) => passwordRecordSchema.isValidSync(val));
        localStorage.setItem(prop.toString(), JSON.stringify(validItems));
      }

      return status;
    },
    get(target, prop) {
      return Reflect.get(target, prop);
    },
  });
};
