
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
      minlength: [2, "Company name must contain at least 2 characters"]
    },

    role: {
      type: String,
      required: [true, "Job role is required"],
      trim: true,
      minlength: [2, "Job role must contain at least 2 characters"]
    },

    jobType: {
      type: String,
      enum: ["Full-time", "Internship", "Part-time", "Contract"],
      default: "Full-time"
    },

    location: {
      type: String,
      trim: true,
      default: ""
    },

    workMode: {
      type: String,
      enum: ["On-site", "Remote", "Hybrid"],
      default: "On-site"
    },

    applicationDate: {
      type: Date,
      default: Date.now
    },

    deadline: {
      type: Date,
      default: null
    },

    assessmentDate: {
      type: Date,
      default: null
    },

    interviewDate: {
      type: Date,
      default: null
    },

    status: {
      type: String,
      enum: [
        "Interested",
        "Applied",
        "Assessment",
        "Interview",
        "Offer",
        "Rejected",
        "Withdrawn"
      ],
      default: "Interested"
    },

    jobUrl: {
      type: String,
      trim: true,
      default: "",
      validate: {
        validator: function (value) {
          if (!value) return true;

          try {
            const url = new URL(value);
            return url.protocol === "http:" || url.protocol === "https:";
          } catch {
            return false;
          }
        },
        message: "Please enter a valid HTTP or HTTPS job URL"
      }
    },

    notes: {
      type: String,
      trim: true,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Application", applicationSchema);
