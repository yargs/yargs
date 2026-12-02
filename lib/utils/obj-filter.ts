import {objectKeys} from '../typings/common-types.js';

export function objFilter<T extends object>(
  original = Object.create(null) as T,
  filter: (k: keyof T, v: T[keyof T]) => boolean = () => true
) {
  const obj = Object.create(null) as T;
  objectKeys(original).forEach(key => {
    if (filter(key, original[key])) {
      obj[key] = original[key];
    }
  });
  return obj;
}
