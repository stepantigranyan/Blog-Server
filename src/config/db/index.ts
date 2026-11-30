import 'dotenv/config';
import { Sequelize } from 'sequelize';

const sequelize = new Sequelize(process.env.DB_URL!, {
    dialect: 'postgres',
    host: process.env.DATABASE_HOST!,
    port: Number(process.env.DATABASE_PORT!),
    logging: false,
});

export default sequelize;
