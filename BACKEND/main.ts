import { app } from "./app";
import { initDatabase } from "./src/infrastructure/database/initdatabase";

const PORT = Number(process.env.PORT || 3000);

async function start() {
  try {
    await initDatabase();

    app.listen(PORT, () => {
      console.log(`Servidor corriendo en puerto ${PORT}`);
    });
  } catch (error) {
    console.error("Error al iniciar la aplicación:", error);
  }
}

start();