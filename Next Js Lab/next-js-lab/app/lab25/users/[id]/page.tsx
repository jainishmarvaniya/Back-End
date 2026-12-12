import React from 'react' 

async function user(id:string){ 
  const data = await fetch("https://687e1d6bc07d1a878c315a6c.mockapi.io/student/"+id,{cache:"no-store"});
   return data.json(); 
}

export default async function userpage({params}:{params:Promise<{id:string}>}) { 
  const {id} = await params 
  const userData = await user(id); 
  return ( 
        <> <h1>Student Details:</h1> 
        <p>Name: {userData.StudentName}</p>
        <p>Stu Phone: {userData.PhoneNumber}</p> 
        <p>Stu City: {userData.City}</p> </> 
   ) 
}