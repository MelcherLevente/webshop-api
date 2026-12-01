
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcrypt');

const config = require('../config');
const sequelize = require('../db/sequelize');
const { User, Product, Customer } = require('../models');

const loadJson = (fileName) => {
    const filePath = path.join(__dirname, '../../seed-data', fileName);
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
};

const seed = async () => {
    let newUsers = 0;
    let newProducts = 0;
    let newCustomers = 0;

    try {
        const users = loadJson('users.json');
        const products = loadJson('products.json');
        const customers = loadJson('customers.json');

        // Felhasználók feltöltése
        for (const user of users) {
            const hashedPassword = await bcrypt.hash(
                user.password,
                config.bcryptRounds
            );

            const [, created] = await User.findOrCreate({
                where: {
                    email: user.email
                },
                defaults: {
                    ...user,
                    password: hashedPassword
                }
            });

            if (created) {
                newUsers++;
            }
        }

        // Termékek feltöltése
        for (const product of products) {
            const [, created] = await Product.findOrCreate({
                where: {
                    name: product.name
                },
                defaults: product
            });

            if (created) {
                newProducts++;
            }
        }

        // Vevők feltöltése
        for (const customer of customers) {
            const [, created] = await Customer.findOrCreate({
                where: {
                    email: customer.email
                },
                defaults: customer
            });

            if (created) {
                newCustomers++;
            }
        }

        console.log('Seed sikeresen lefutott!');
        console.log(`Új felhasználók: ${newUsers}`);
        console.log(`Új termékek: ${newProducts}`);
        console.log(`Új vevők: ${newCustomers}`);

    } catch (error) {
        console.error('Hiba a seed futtatása során:', error);
        process.exitCode = 1;

    } finally {
        await sequelize.close();
        console.log('Adatbázis-kapcsolat lezárva.');
    }
};

seed();
