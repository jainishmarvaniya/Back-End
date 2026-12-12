import mongoose from "mongoose";

const staffSchema = new mongoose.Schema(
  {
    StaffID: {
      type: Number,
      unique: true,
      index: true,
    },

    StaffName: {
      type: String,
      required: true,
      trim: true,
    },

    Phone: {
      type: String,
      trim: true,
    },

    Email: {
      type: String,
      trim: true,
      lowercase: true,
    },

    Password: {
      type: String,
      required: true,
    },

    Description: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: {
      createdAt: "Created",
      updatedAt: "Modified",
    },
    collection: "staffs"
  }
);

staffSchema.pre("save", async function () {
  if (!this.StaffID) {
    try {
      const lastStaff = await mongoose.model("Staffs").findOne({}, {}, { sort: { StaffID: -1 } });
      this.StaffID = lastStaff && lastStaff.StaffID ? lastStaff.StaffID + 1 : 1;
    } catch (error) {
       throw error;
    }
  }
});

const Staff = mongoose.model("Staffs", staffSchema);

export default Staff;
