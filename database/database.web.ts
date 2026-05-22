export const database = {
  getAllSync: () => [],
  getFirstSync: () => null,
  runSync: () => {},
  execSync: () => {},
};

export function initializeDatabase() {
  console.log("SQLite deshabilitado en web");
}