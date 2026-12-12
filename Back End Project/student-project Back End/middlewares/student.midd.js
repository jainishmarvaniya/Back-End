import Student from "../models/student.model.js";

export async function getByStuName(studentName) {

  try {

    const data = await Student.findOne({
      StudentName: studentName
    });

    return data;

  } catch (error) {
    console.log(error);
    return null;
  }

}