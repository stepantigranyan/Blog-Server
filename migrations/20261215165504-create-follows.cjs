'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable("follows", {
      followerId: {
        type: Sequelize.UUID,
        allowNull: false,
        primaryKey: true,
        references: {
          model: "users",
          key: "id",
        },
        onDelete: "CASCADE",
      },
      followingId: {
        type: Sequelize.UUID,
        allowNull: false,
        primaryKey: true,
        references: {
          model: "users",
          key: "id",
        },
        onDelete: "CASCADE",
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn("NOW"),
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn("NOW"),
      },
    });

    await queryInterface.addConstraint("follows", {
      fields: ["followerId", "followingId"],
      type: "check",
      name: "prevent_self_follow",
      where: {
        followerId: {
          [Sequelize.Op.ne]: Sequelize.col("followingId"),
        },
      },
    });

    await queryInterface.addIndex("follows", ["followingId"]);
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable("follows");
  }
};
