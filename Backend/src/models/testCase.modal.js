const testCaseSchema = new mongoose.Schema({
  problem: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Problem",
    required: true,
  },
  input: String,
  output: String,
  isHidden: {
    type: Boolean,
    default: false,
  },
});

module.exports = mongoose.model("TestCase", testCaseSchema);
