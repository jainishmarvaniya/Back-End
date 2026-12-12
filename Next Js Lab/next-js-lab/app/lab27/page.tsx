import React from 'react'
import {Prisma} from "@/lib/prisma";
import {employee} from "..generated/prisma/browser";

async function lab27homepage() {
  const data= await Prisma.employee.findMany();
  return (
    <>
       <ul>
        {data.map((employee:employee)=>(
          <li key={employee.id}>{employee.Emp_name}</li>
        ))}
       </ul>
    </>
  )
}

export default lab27homepage
