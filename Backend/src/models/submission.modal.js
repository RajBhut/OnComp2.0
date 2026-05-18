const submissionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    problem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Problem",
      required: true,
    },
    code: {
      type: String,
      required: true,
    },
    language: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "accepted", "wrong", "error"],
      default: "pending",
    },
    executionTime: Number,
    memoryUsed: Number,
  },
  { timestamps: true },
);

// important indexes
submissionSchema.index({ user: 1 });
submissionSchema.index({ problem: 1 });

module.exports = mongoose.model("Submission", submissionSchema);
