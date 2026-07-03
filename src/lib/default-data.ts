export {
  createInitialStore,
  defaultUsersData,
  getDefaultDataForUser,
  LEGACY_STORAGE_KEY,
  loadStoreFromStorage,
  MULTI_STORAGE_KEY,
  USER_LIST,
  type MultiUserStore,
  type UserId,
  type UserMeta,
} from "./users";

/** @deprecated Use getDefaultDataForUser("lovelyn") instead */
export { defaultUsersData as defaultData } from "./users";
