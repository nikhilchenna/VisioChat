import mongoose from 'mongoose';

const AnalysisSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  mode: { type: String, required: true },
  imageUrl: { type: String }, // optional, for real app we'd store in S3
  confidence: { type: Number },
  objects: { type: [String] },
  details: { type: String },
  isSaved: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Analysis || mongoose.model('Analysis', AnalysisSchema);
