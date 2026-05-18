const jobSchema = new mongoose.Schema(
  {
    submission: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Submission",
      required: true,
    },
    status: {
      type: String,
      enum: ["queued", "running", "completed", "failed"],
      default: "queued",
    },
    result: {
      type: mongoose.Schema.Types.Mixed, // flexible JSON
    },
    logs: String,
    startedAt: Date,
    completedAt: Date,
  },
  { timestamps: true },
);

module.exports = mongoose.model("ExecutionJob", jobSchema);
