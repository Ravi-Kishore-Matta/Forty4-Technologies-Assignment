const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const User = sequelize.define("User", {
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, validate: { isEmail: true } },
  phone: { type: DataTypes.STRING, allowNull: false },
  company: { type: DataTypes.STRING },

  // Address fields
  street: { type: DataTypes.STRING },
  city: { type: DataTypes.STRING },
  zip: { type: DataTypes.STRING },
  lat: { type: DataTypes.STRING }, 
  lng: { type: DataTypes.STRING }
}, {
  timestamps: true
});

module.exports = User;
