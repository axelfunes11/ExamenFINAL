import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/sequelize";

export class Task extends Model {
  public id!: number;
  public titulo!: string;
  public descripcion!: string | null;
  public estado!: "pendiente" | "en_progreso" | "completada";
  public project_id!: number;
}

Task.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    titulo: {
      type: DataTypes.STRING(150),
      allowNull: false
    },
    descripcion: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    estado: {
      type: DataTypes.ENUM("pendiente", "en_progreso", "completada"),
      allowNull: false,
      defaultValue: "pendiente"
    },
    project_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  },
  {
    sequelize,
    tableName: "tasks",
    timestamps: true
  }
);