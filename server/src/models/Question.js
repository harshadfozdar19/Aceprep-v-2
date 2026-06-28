const mongoose = require('mongoose')

const questionSchema = new mongoose.Schema(
  {
    interviewId: { type: mongoose.Schema.Types.ObjectId, ref: 'Interview', required: true },
    question: { type: String, required: true },
    answer: { type: String, default: '' },
    feedback: { type: String, default: '' },
    rating: { type: Number, default: 0 },
    followUp: { type: String, default: '' },
    category: { type: String, default: '' },
  },
  { timestamps: true },
)

module.exports = mongoose.model('Question', questionSchema)
