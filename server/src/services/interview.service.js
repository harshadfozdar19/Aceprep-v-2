function createInterviewDraft({ type }) {
  return {
    type,
    questions: [],
  }
}

module.exports = { createInterviewDraft }
