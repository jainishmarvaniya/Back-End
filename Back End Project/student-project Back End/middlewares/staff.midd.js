import Staff from "../models/staff.model.js";

export async function getStaffName(staffName) {
  try {

    const data = await Staff.findOne({
      StaffName: staffName
    });

    return data;

  } catch (error) {
    console.log(error);
    return null;
  }
}