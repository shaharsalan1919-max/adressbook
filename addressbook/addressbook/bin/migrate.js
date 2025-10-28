var db = require('../database.js');
db.sequelize.sync();
console.log("Migration run: synced database.");
