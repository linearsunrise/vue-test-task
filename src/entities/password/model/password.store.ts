import { defineStore } from "pinia";
import { reactive } from "vue";

import { localStorageProxy } from "./store-proxy";
import {
  LocalStorageKeys,
  type ParsedStorage,
  type PasswordRecord,
} from "./types";

export const usePasswordStore = defineStore("password", () => {
  const passwords = localStorage.getItem(LocalStorageKeys.Records);

  const store: ParsedStorage = reactive({
    [LocalStorageKeys.Records]: passwords ? JSON.parse(passwords) : [],
  });

  const proxyStore = localStorageProxy(store);

  const addRecord = (value: PasswordRecord) => {
    proxyStore[LocalStorageKeys.Records] = [
      ...proxyStore[LocalStorageKeys.Records],
      value,
    ];
  };

  const deleteRecord = (id: string) => {
    proxyStore[LocalStorageKeys.Records] = proxyStore[
      LocalStorageKeys.Records
    ].filter(({ id: recordId }) => recordId !== id);
  };

  const updateRecord = (index: number, value: PasswordRecord) => {
    const newList = [...proxyStore[LocalStorageKeys.Records]];

    newList[index] = value;

    proxyStore[LocalStorageKeys.Records] = newList;
  };

  return {
    store: proxyStore,
    addRecord,
    deleteRecord,
    updateRecord,
  };
});
