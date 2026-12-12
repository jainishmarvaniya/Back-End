const db= require("../db/mysql");


async function getAll() {
    try{
       const [data,fields]= await db.query("SELECT * FROM users");
        return data;
    }
    catch{
         return false;
    }
}

async function getByID(id) {
    try{
       const [data,fields]= await db.query("SELECT * FROM users where UserID="+id);
        return data[0];
    }
    catch{
         return false;
    }
}

async function getByUserName(un) {
    try{
       const [data,fields]= await db.query(`SELECT * FROM users where UserName='${un}'`);
        return data[0];
    }
    catch{
         return false;
    }
}

async function insert(formData) {
    try{
       const [data,fields]= await db.query(`INSERT INTO users (UserID,UserName,Password) VALUES (NULL, '${formData.UserName}', '${formData.Password}');`);
        return data;
    }
    catch{
         return false;
    }
}

async function update(id,formData) {
    try{
       const [data,fields]= await db.query(`UPDATE users SET UserName='${formData.UserName}', Password='${formData.Password}' WHERE UserID=${id};`);
        return data;
    }
    catch{
         return false;
    }
}

async function deleteById(id) {
    try{
       const [data,fields]= await db.query(`DELETE FROM users WHERE UserID=${id};`);
        return data;
    }
    catch{
         return false;
    }
}
module.exports= {getAll,getByID,insert,update,deleteById,getByUserName};