import { connectToDatabase, sequelize } from "./sequelize";
import { registerModels } from "../models/index";

export const initDatabase = async () => {
  await connectToDatabase();

  const { Project, Task } = registerModels();

  await sequelize.sync();
  console.log("Tablas sincronizadas");
};