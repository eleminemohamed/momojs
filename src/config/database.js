const { Sequelize } = require('sequelize')
const sequelize = new Sequelize(
    'db_back',
    'root',
    'abcd',
    {
        host: 'localhost',
        dialect: 'mysql'
    }
)
module.exports = sequelize