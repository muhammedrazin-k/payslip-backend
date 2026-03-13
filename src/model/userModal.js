const { mongoose } = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  userId: {
    type: String,
    required: true,
    unique: true,
  },
  designation: {
    type: String,
    required: true,
  },
  joiningDate: {
    type: Date,
    required: true,
  },
  basicSalary: {
    type: Number,
    required: true,
  },
  hraPercentage: {
    type: Number,
  },
  daPercentage: {
    type: Number,
  },
  otherAllowancePercentage: {
    type: Number,
  },
  pfPercentage: {
    type: Number,
  },
  esiPerscentage: {
    type: Number,
  },
});

module.exports = mongoose.model("User", userSchema);
