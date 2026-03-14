const { DataTypes } = require("sequelize");
const sequelize = require("../database/connection");

const JobApplication = sequelize.define("JobApplication",{
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },
    job_title: {
        type: DataTypes.STRING(150),
        allowNull: false
    },
    location: {
        type: DataTypes.STRING(150),
        allowNull: false
    },
    about: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    description: {
        type: DataTypes.TEXT('long'),
        allowNull: true
    },
    status: {
        type: DataTypes.ENUM('ACTIVE', 'INACTIVE'),
        defaultValue: 'ACTIVE'
    },
    created_by: {
        type: DataTypes.BIGINT,
        allowNull: true,
        defaultValue: 0
    },
  },
  {
    tableName: "job_applications",
    underscored: true,
    timestamps: true,
  }
);

module.exports = JobApplication;
