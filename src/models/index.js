const { Sequelize, DataTypes } = require("sequelize");
const dbConfig = require("../config/dataBase");
console.log(dbConfig);
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  operatorsAliases: 0,
  logging: console.log, // 配置日志输出函数

  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle,
  },
});
const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.User = require("./user")(sequelize, DataTypes);
db.Resume = require("./resume")(sequelize, DataTypes);

sequelize
  .authenticate()
  .then(() => console.log("数据库连接成功"))
  .catch((err) => console.error("无法连接到数据库:", err));

sequelize.sync({ alter: true }).catch((err) => {
  console.error("同步数据库表失败:", err);
});

module.exports = db;