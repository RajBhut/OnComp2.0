const commentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    problem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Problem",
    },
    content: String,
  },
  { timestamps: true },
);

module.exports = mongoose.model("Comment", commentSchema);
