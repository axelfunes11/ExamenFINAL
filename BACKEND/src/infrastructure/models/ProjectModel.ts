import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/sequelize";

export class Project extends Model {
  public id!: number;
  public nombre!: string;
  public descripcion!: string | null;
}

Project.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    nombre: {
      type: DataTypes.STRING(150),
      allowNull: false
    },
    descripcion: {
      type: DataTypes.STRING(255),
      allowNull: false
    }
  },
  {
    sequelize,
    tableName: "projects",
    timestamps: true
  }
);