'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable("chatMembers", {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      userId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onDelete: "CASCADE",
      },
      chatId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "chats",
          key: "id",
        },
        onDelete: "CASCADE",
      },
      lastReadMessageId: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: "messages",
          key: "id",
        },
        onDelete: "SET NULL",
      },
    });

    await queryInterface.addIndex("chatMembers", ["chatId", "userId"], {
      unique: true,
      name: "idx_chat_members_chat_user_unique",
    });

    await queryInterface.addIndex("chatMembers", ["userId"], {
      name: "idx_chat_members_user_id",
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable("chatMembers")
  }
};
