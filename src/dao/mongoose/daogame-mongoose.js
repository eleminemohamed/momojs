const Game = require("./game-model");
const IDAOGame = require("../idaogame");

class DaogameMongoose extends IDAOGame {
    /**
     * Override explicitement si la methode existe dans le parent
     */
    async insert() {
        // intancier l'objet
        const newGame = new Game({title: "velocipastor"})
        // Save
        return await newGame.save()
    }

    /**
     * Override explicitement si la methode existe dans le parent
     */
    async selectAll() {
        return await Game.findAll();
    }
}

module.exports = DaogameMongoose;