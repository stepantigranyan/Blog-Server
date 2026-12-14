'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.addColumn(
          "users",
          "firstName",
          {
            type: Sequelize.STRING,
            allowNull: false,
          },
          { transaction }
      );

      await queryInterface.addColumn(
          "users",
          "lastName",
          {
            type: Sequelize.STRING,
            allowNull: false,
          },
          { transaction }
      );
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn("users", "lastName", { transaction });
    await queryInterface.removeColumn("users", "firstName", { transaction });
  }
};
