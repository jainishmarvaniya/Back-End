import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    RecipientID: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      refPath: 'RecipientModel'
    },
    RecipientModel: {
      type: String,
      required: true,
      enum: ['Students', 'Staffs']
    },
    Message: {
      type: String,
      required: true,
      trim: true
    },
    Type: {
      type: String,
      enum: ['Info', 'Success', 'Warning', 'Danger'],
      default: 'Info'
    },
    IsRead: {
      type: Boolean,
      default: false
    },
    ActionUrl: {
      type: String,
      trim: true
    }
  },
  {
    timestamps: {
      createdAt: "Created",
      updatedAt: "Modified",
    },
    collection: "notifications",
  }
);

const Notification = mongoose.model("Notification", notificationSchema);

export default Notification;
