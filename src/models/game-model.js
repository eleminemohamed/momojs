const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')

const Game = sequelize.define('Game', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
    }
})

module.exports = Game