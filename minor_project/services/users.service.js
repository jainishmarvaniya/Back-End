const {getAll,getByID,insert,update,deleteById,getByUserName}= require("../models/users.model");
var jwt= require('jsonwebtoken');

async function getAllUsers() {
    const data= await getAll();
    if(data){
        return{
            error:false,
            data,
            message:"Users fetched successfully"
        }
    }
    else{
         return{
            error:true,
            message:"Some error occurred while fetching users"
         }
    }
}

async function getUserById(id) {
    const data= await getByID(id);
    if(data){
        return{
            error:false,
            data,
            message:"Users fetched successfully"
        }
    }
    else{
          return{
             error:true,
             message:"Some error occurred while fetching users"
          }
    }
}


async function checkLogin(formData) {
    const data= await getByUserName(formData.UserName);
    if(data){
        if(data.Password===formData.Password){
            var token= jwt.sign(data,'shhhhh')
           return{
            error:false,
            data:token,
            message:"Users fetched successfully"
           }
        }
        return{
             error:true,
             message:"Username or Password does not match"
          }
    }
    else{
          return{
             error:true,
             message:"Username or Password does not match"
          }
    }
}

async function insertUser(formData) {
    const data= await insert(formData);
    if(data){
        return{
            error:false,
            data,
            message:"User inserted successfully"
        }
    }
    else{
            return{
                error:true,
                message:"Some error occurred while inserting user"
            }
    }
}

async function updateUser(id,formData){
     const data= await update(id,formData);
    if(data){
        return{
            error:false,
            data,
            message:"User updated successfully"
        }
    }
    else{
            return{
                error:true,
                message:"Some error occurred while updating user"
            }
    }
}

async function deleteUser(id){
    const data= await deleteById(id);
    if(data){
        return{
            error:false,
            data,
            message:"User deleted successfully"
        }
    }
    else{
          return{
             error:true,
             message:"Some error occurred while deleting user"
          }
    }
}

module.exports={getAllUsers,getUserById,insertUser,updateUser,deleteUser,checkLogin};