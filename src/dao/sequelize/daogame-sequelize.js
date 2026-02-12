const Game = require("./game-model");
const IDAOGame = require("../idaogame");

class DAOGameSequelize extends IDAOGame {
    /**
     * Override explicitement si la methode existe dans le parent
     */
    async insert() {
        return await Game.create({
            title: 'Un jeu'
        })
    }

    /**
     * Override explicitement si la methode existe dans le parent
     */
    async selectAll() {
        return await Game.findAll();
    }
}

module.exports = DAOGameSequelize;