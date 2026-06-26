export const DB_NAME = process.env.DB_NAME || "subhx";

export const USER_TYPES = {
  User: 1,
  ADMIN: 2,
  MANAGER: 3,
};

export const USER_TYPE_LABELS = {
  [1]: "Employee",
  [2]: "Admin",
  [3]: "Manager",
};

export const PLATFORM = {
  USERAPP: 1,
  ADMIN: 2,
  MANAGER: 3,
};

export let LOGIN_ACCESS = {
  [USER_TYPES.User]: [PLATFORM.USERAPP],
  [USER_TYPES.ADMIN]: [PLATFORM.USERAPP, PLATFORM.ADMIN],
  [USER_TYPES.MANAGER]: [PLATFORM.MANAGER],
};

export const MAX_LOGIN_RETRY_LIMIT = 5;
export const LOGIN_REACTIVE_TIME = 2;

export const JWT = {
  USERAPP_SECRET: process.env.ACCESS_TOKEN_SECRET || "change_me_access_secret",
  REFRESH_SECRET: process.env.REFRESH_TOKEN_SECRET || "change_me_refresh_secret",
  ACCESS_EXPIRES_IN: process.env.ACCESS_TOKEN_EXPIRY || "15m",
  REFRESH_EXPIRES_IN: process.env.REFRESH_TOKEN_EXPIRY || "7d",
};

const ROOT_KEY = "@subhx";
export const LS_KEY = {
  refresh_token: `${ROOT_KEY}:refresh`,
};
