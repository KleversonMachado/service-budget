import { Status } from "@/types/status";
import AsyncStorage from "@react-native-async-storage/async-storage";

const ITEMS_STORAGE_KEY = "@service-budget:items";

export type ItemStorage = {
  id: number;
  title: string;
  value: number;
  status: Status;
  client: string;
  creationDate: string;
  lastUpdateDate: string;
  services: ServicesType[];
  discountPercentage: number;
};

export type ServicesType = {
  id: number;
  title: string;
  description: string;
  value: number;
  quantity: number;
};

async function get(
  search: string,
  status: Status[],
  order: "Mais recente" | "Mais antigo" | "Maior valor" | "Menor valor",
): Promise<ItemStorage[]> {
  try {
    const storage = await AsyncStorage.getItem(ITEMS_STORAGE_KEY);

    let items = storage ? JSON.parse(storage) : [];

    if (search) {
      items = items.filter((item: ItemStorage) =>
        item.title.toLowerCase().includes(search.toLowerCase()),
      );
    }

    if (status.length > 0) {
      items = items.filter((item: ItemStorage) => status.includes(item.status));
    }

    if (order === "Mais recente") {
      items.sort((a: ItemStorage, b: ItemStorage) => b.id - a.id); // IDs maiores primeiro
    } else if (order === "Mais antigo") {
      items.sort((a: ItemStorage, b: ItemStorage) => a.id - b.id); // IDs menores primeiro
    } else if (order === "Maior valor") {
      items.sort((a: ItemStorage, b: ItemStorage) => b.value - a.value); // Valores maiores primeiro
    } else if (order === "Menor valor") {
      items.sort((a: ItemStorage, b: ItemStorage) => a.value - b.value); // Valores menores primeiro
    }

    return items;
  } catch (error) {
    throw new Error("ITEMS_GET: " + error);
  }
}

async function getById(id: number): Promise<ItemStorage> {
  try {
    const items = await get("", [], "Mais recente");

    const item = items.find((item) => item.id === id) || null;

    if (item) {
      return item;
    }

    throw new Error("Item not found");
  } catch (error) {
    throw new Error("ITEMS_GET_BY_ID: " + error);
  }
}

async function save(items: ItemStorage[]): Promise<void> {
  try {
    await AsyncStorage.setItem(ITEMS_STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    throw new Error("ITEMS_SAVE: " + error);
  }
}

async function add(newItem: ItemStorage): Promise<ItemStorage[]> {
  const items = await get("", [], "Mais recente");

  const updatedItems = [...items, newItem];

  await save(updatedItems);

  return updatedItems;
}

async function remove(id: number) {
  const items = await get("", [], "Mais recente");
  const updatedItems = items.filter((item) => item.id !== id);

  await save(updatedItems);
}

async function clear() {
  try {
    await AsyncStorage.removeItem(ITEMS_STORAGE_KEY);
  } catch (error) {
    throw new Error("ITEMS_CLEAR: " + error);
  }
}

async function changeStatus(id: number, newStatus: Status) {
  const items = await get("", [], "Mais recente");

  const updatedItems = items.map((item) => {
    return item.id === id
      ? {
          ...item,
          status: newStatus,
        }
      : item;
  });

  await save(updatedItems);
}

async function duplicate(id: number) {
  const item = await getById(id);

  const newItem = {
    ...item,
    id: Date.now(),
    title: item.title + " - Cópia",
    creationDate: new Date().toLocaleDateString(),
    lastUpdateDate: new Date().toLocaleDateString(),
  };

  await add(newItem);
}

async function update(id: number, newItem: ItemStorage) {
  const items = await get("", [], "Mais recente");

  const updatedItems = items.map((item) => {
    return item.id === id ? newItem : item;
  });

  await save(updatedItems);
}

export const itemsStorage = {
  get,
  getById,
  add,
  clear,
  remove,
  changeStatus,
  duplicate,
  update,
};
