import { watch } from "runed";

/**
 * Helper for forms where the content is a file that is either a url for
 * an already stored object or a in memory File object that needs a object URL
 * to be consumed
 *
 * @param source The source data
 * @returns The state object
 */
export function createFileObjectURL(source: () => string | File | undefined) {
  let objectURL: string | undefined = $state(undefined);

  watch(source, (value) => {
    if (!(value instanceof File)) {
      objectURL = value;
      return;
    }

    objectURL = URL.createObjectURL(value);

    // Ensure the object is cleaned up
    return () => {
      if (objectURL === undefined) return;
      URL.revokeObjectURL(objectURL);
      objectURL = undefined;
    };
  });

  return {
    get current() {
      return objectURL;
    },
  };
}
