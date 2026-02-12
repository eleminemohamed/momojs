// Import DAOFactory pour récupére rnotre dao de manière abstraite
const DAOFactory = require("../dao/dao-factory");

module.exports = {

    // Un fonction du metier
    createGame : async () => {
        const monNewGame = await DAOFactory.getDAOGame().insert();

        return { code: "200", message: "Un message", data: monNewGame };
    },

    getAll : async () => {
        // Select all
        const toutMesGames = await DAOFactory.getDAOGame().selectAll();

        return { code: "200", message: "Un message", data: toutMesGames};
    }
}