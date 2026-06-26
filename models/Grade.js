// Import mongoose so we can create a schema and model
const mongoose = require("mongoose");

// This schema describes the shape of one grade document in MongoDB
const gradeSchema = new mongoose.Schema({
  learner_id: {
    type: Number,
    required: true,
  },

  class_id: {
    type: Number,
    required: true,
  },

  scores: [
    {
      type: {
        type: String,
        required: true,
      },
      score: {
        type: Number,
        required: true,
      },
    },
  ],
});

// Export the Grade model so routes can use it
module.exports = mongoose.model("Grade", gradeSchema);