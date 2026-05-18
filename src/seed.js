const { sequelize, User, Wallet } = require('./models');
const { runMigrations } = require('./db/migrator');
const { hashPassword } = require('./utils/passwords');
require('dotenv').config(); // Load env

async function seed() {
  try {
    await sequelize.authenticate();
    await runMigrations({ allowLegacyBaselineAdoption: true });

    const passwordHash = await hashPassword('password123');
    const tayoPasswordHash = await hashPassword('tayo');

    // Seed user gamer1
    const [user, created] = await User.findOrCreate({
      where: { username: 'gamer1' },
      defaults: {
        email: 'gamer1@example.com',
        password_hash: passwordHash,
        role: 'user',
        is_active: true,
      },
    });

    if (created) {
      await Wallet.create({
        user_id: user.id,
        balance: 500000, // Bonus awal 500rb
        currency: 'IDR',
      });
      console.log('User "gamer1" created with password "password123"');
    } else {
      console.log('User "gamer1" already exists');
    }

    // Seed user tayo
    const [tayoUser, tayoCreated] = await User.findOrCreate({
      where: { username: 'tayo' },
      defaults: {
        email: 'tayo@example.com',
        password_hash: tayoPasswordHash,
        role: 'admin',
        is_active: true,
      },
    });

    if (tayoCreated) {
      await Wallet.create({
        user_id: tayoUser.id,
        balance: 1000000, // Bonus awal 1jt untuk admin
        currency: 'IDR',
      });
      console.log('User "tayo" created with password "tayo" (Admin role)');
    } else {
      console.log('User "tayo" already exists');
    }
  } catch (err) {
    console.error('Seed error:', err);
  } finally {
    await sequelize.close(); // Close connection so script exits
  }
}

seed();
