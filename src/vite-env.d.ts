/// <reference types="svelte" />
/// <reference types="vite/client" />
/// <reference types="unplugin-icons/types/svelte" />

declare type Item = import("svelte-dnd-action").Item;
declare type DndEvent<ItemType = Item> =
  import("svelte-dnd-action").DndEvent<ItemType>;
declare namespace svelteHTML {
  interface HTMLAttributes<T> {
    onconsider?: (
      event: CustomEvent<DndEvent<ItemType>> & { target: EventTarget & T },
    ) => void;
    onfinalize?: (
      event: CustomEvent<DndEvent<ItemType>> & { target: EventTarget & T },
    ) => void;
  }
}
