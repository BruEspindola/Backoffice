export const TOKEN_KEY = '&app-token';
export const ID_USER = '&id-user';
export const NAME_USER = '&name-user';

export const login = (token: string): void => {
  localStorage.setItem(TOKEN_KEY, token);
};

export const logout = (): void => {
  localStorage.clear();
};

export const setIdUser = (id: string): void => {
  localStorage.setItem(ID_USER, id);
};

export const getIdUser = (): string | null => {
  return localStorage.getItem(ID_USER);
};

export const setNameUser = (name: string): void => {
  localStorage.setItem(NAME_USER, name);
};

export const getNameUser = (): string | null => {
  return localStorage.getItem(NAME_USER);
};

export const getToken = (): string | null => {
  return localStorage.getItem(TOKEN_KEY);
};