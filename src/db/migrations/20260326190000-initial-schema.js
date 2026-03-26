const { Sequelize } = require('sequelize');

const TOPUP_STATUS_VALUES = [
  'pending',
  'paid',
  'granting',
  'success',
  'failed',
  'cancelled',
  'needs_manual_review',
  'expired',
];

const dropEnumIfPostgres = async (queryInterface, enumName) => {
  if (queryInterface.sequelize.getDialect() !== 'postgres') {
    return;
  }

  await queryInterface.sequelize.query(`DROP TYPE IF EXISTS "${enumName}";`);
};

async function up({ context: queryInterface }) {
  await queryInterface.createTable('users', {
    id: {
      type: Sequelize.INTEGER,
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
    },
    email: {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true,
    },
    username: {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true,
    },
    password_hash: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    game_uid: {
      type: Sequelize.STRING,
      allowNull: true,
    },
    game_uid_verified: {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    game_uid_verified_at: {
      type: Sequelize.DATE,
      allowNull: true,
    },
    game_uid_link_method: {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: 'challenge',
    },
    role: {
      type: Sequelize.STRING,
      allowNull: true,
      defaultValue: 'user',
    },
    is_active: {
      type: Sequelize.BOOLEAN,
      allowNull: true,
      defaultValue: true,
    },
    createdAt: {
      type: Sequelize.DATE,
      allowNull: false,
    },
    updatedAt: {
      type: Sequelize.DATE,
      allowNull: false,
    },
  });

  await queryInterface.createTable('wallets', {
    id: {
      type: Sequelize.INTEGER,
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
    },
    user_id: {
      type: Sequelize.INTEGER,
      allowNull: false,
      unique: true,
      references: {
        model: 'users',
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    balance: {
      type: Sequelize.DECIMAL(15, 2),
      allowNull: false,
      defaultValue: 0,
    },
    gems: {
      type: Sequelize.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    currency: {
      type: Sequelize.STRING(3),
      allowNull: false,
      defaultValue: 'IDR',
    },
    is_locked: {
      type: Sequelize.BOOLEAN,
      allowNull: true,
      defaultValue: false,
    },
    createdAt: {
      type: Sequelize.DATE,
      allowNull: false,
    },
    updatedAt: {
      type: Sequelize.DATE,
      allowNull: false,
    },
  });

  await queryInterface.createTable('topup_transactions', {
    id: {
      type: Sequelize.INTEGER,
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
    },
    user_id: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    order_id: {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true,
    },
    amount: {
      type: Sequelize.DECIMAL(15, 2),
      allowNull: false,
    },
    currency: {
      type: Sequelize.STRING(3),
      allowNull: true,
      defaultValue: 'IDR',
    },
    status: {
      type: Sequelize.ENUM(...TOPUP_STATUS_VALUES),
      allowNull: true,
      defaultValue: 'pending',
    },
    payment_method: {
      type: Sequelize.STRING,
      allowNull: true,
    },
    external_ref: {
      type: Sequelize.STRING,
      allowNull: true,
    },
    game_uid: {
      type: Sequelize.STRING,
      allowNull: true,
    },
    metadata: {
      type: Sequelize.TEXT,
      allowNull: true,
    },
    createdAt: {
      type: Sequelize.DATE,
      allowNull: false,
    },
    updatedAt: {
      type: Sequelize.DATE,
      allowNull: false,
    },
  });

  await queryInterface.addIndex('topup_transactions', ['order_id'], {
    name: 'topup_transactions_order_id_unique',
    unique: true,
  });
  await queryInterface.addIndex('topup_transactions', ['user_id', 'status'], {
    name: 'topup_transactions_user_id_status_idx',
  });

  await queryInterface.createTable('grant_ledger', {
    id: {
      type: Sequelize.INTEGER,
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
    },
    transaction_id: {
      type: Sequelize.INTEGER,
      allowNull: false,
      unique: true,
      references: {
        model: 'topup_transactions',
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    wallet_id: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: 'wallets',
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    amount: {
      type: Sequelize.DECIMAL(15, 2),
      allowNull: false,
    },
    type: {
      type: Sequelize.ENUM('credit', 'debit'),
      allowNull: false,
    },
    reference: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    description: {
      type: Sequelize.STRING,
      allowNull: true,
    },
    createdAt: {
      type: Sequelize.DATE,
      allowNull: false,
    },
  });

  await queryInterface.createTable('audit_logs', {
    id: {
      type: Sequelize.INTEGER,
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
    },
    user_id: {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL',
    },
    action: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    entity_type: {
      type: Sequelize.STRING,
      allowNull: true,
    },
    entity_id: {
      type: Sequelize.STRING,
      allowNull: true,
    },
    changes: {
      type: Sequelize.TEXT,
      allowNull: true,
    },
    ip_address: {
      type: Sequelize.STRING,
      allowNull: true,
    },
    user_agent: {
      type: Sequelize.STRING,
      allowNull: true,
    },
    createdAt: {
      type: Sequelize.DATE,
      allowNull: false,
    },
  });
}

async function down({ context: queryInterface }) {
  await queryInterface.dropTable('audit_logs');
  await queryInterface.dropTable('grant_ledger');
  await queryInterface.dropTable('topup_transactions');
  await queryInterface.dropTable('wallets');
  await queryInterface.dropTable('users');

  await dropEnumIfPostgres(queryInterface, 'enum_grant_ledger_type');
  await dropEnumIfPostgres(queryInterface, 'enum_topup_transactions_status');
}

module.exports = { up, down };
