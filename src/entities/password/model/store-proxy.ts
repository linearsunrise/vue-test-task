export const localStorageProxy = <T extends object>(target: T) => {
  return new Proxy(target, {
    set(target, prop, newValue) {
      const status = Reflect.set(target, prop, newValue);

      localStorage.setItem(prop.toString(), JSON.stringify(newValue));

      return status;
    },
    get(target, prop) {
      return Reflect.get(target, prop);
    },
  });
};
