'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable("chats", {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      title: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      type: {
        type: Sequelize.ENUM("DIRECT", "GROUP"),
        allowNull: false,
        defaultValue: "DIRECT",
      },
      directKey: {
        type: Sequelize.STRING,
        allowNull: true,
        unique: true,
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
      },
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable("chats");
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_chats_type";');
  }
};
