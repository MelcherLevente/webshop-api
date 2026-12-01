
const sequelize = require('../db/sequelize');
const { User, Product, Customer } = require('../models');

const syncDatabase = async () => {
    try {
        await sequelize.authenticate();
        console.log('Adatbázis-kapcsolat sikeres!');

        await sequelize.sync();

        console.log('Adatbázistáblák sikeresen létrehozva!');
    } catch (error) {
        console.error('Hiba az adatbázis szinkronizálása során:', error);
        process.exitCode = 1;
    } finally {
        await sequelize.close();
        console.log('Adatbázis-kapcsolat lezárva.');
    }
};

syncDatabase();
