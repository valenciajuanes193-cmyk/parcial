const sql = require('mssql');
const path = require('path');

require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

const dbConfig = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER,
    database: process.env.DB_DATABASE,
    options: {
        instanceName: process.env.DB_INSTANCE,
        encrypt: false, 
        trustServerCertificate: true, 
        cryptoCredentialsDetails: {
            minVersion: 'TLSv1'
        }
    },
    port: 1433 
};

const getConnection = async () => {
    try {
        const pool = await sql.connect(dbConfig);
        return pool;
    } catch (error) {
        console.error(" Error de conexión con SQL Server: ", error.message);
        throw error;
    }
};

module.exports = {
    sql,
    getConnection
};