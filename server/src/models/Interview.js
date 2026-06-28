const mongoose = require('mongoose')

const interviewSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['technical', 'hr'], required: true },
    score: { type: Number, default: 0 },
    duration: { type: Number, default: 0 },
  },
  { timestamps: true },
)

module.exports = mongoose.model('Interview', interviewSchema)
