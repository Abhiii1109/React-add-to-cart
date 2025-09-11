const USERS_KEY = 'users';
const LOGGED_IN_USER_KEY = 'loggedInUser';

// Helper to get array of users from localStorage
const getUsers = () => {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
};

// Save users array to localStorage
const saveUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const signupUser = (username, password) => {
  const users = getUsers();
  const userExists = users.some(u => u.username === username);
  
  if (userExists) return false; // Username must be unique
  
  users.push({ username, password });
  saveUsers(users);
  return true;
};

export const loginUser = (username, password) => {
  const users = getUsers();
  const user = users.find(u => u.username === username && u.password === password);
  
  if (user) {
    localStorage.setItem(LOGGED_IN_USER_KEY, JSON.stringify(user));
    return true;
  }
  return false;
};

export const logoutUser = () => {
  localStorage.removeItem(LOGGED_IN_USER_KEY);
};

export const getLoggedInUser = () => {
  const user = localStorage.getItem(LOGGED_IN_USER_KEY);
  return user ? JSON.parse(user) : null;
};

// CRUD operations for users
export const getAllUsers = () => {
  return getUsers();
};

export const updateUser = (oldUsername, newUsername, newPassword) => {
  const users = getUsers();
  const userIndex = users.findIndex(u => u.username === oldUsername);
  
  if (userIndex !== -1) {
    users[userIndex] = { username: newUsername, password: newPassword };
    saveUsers(users);
    return true;
  }
  return false;
};

export const deleteUser = (username) => {
  const users = getUsers();
  const filteredUsers = users.filter(u => u.username !== username);
  saveUsers(filteredUsers);
  return true;
};
