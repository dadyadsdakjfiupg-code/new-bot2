import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  balance: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  xp: { type: Number, default: 0 },
  warns: { type: Array, default: [] },
  profile: { type: Object, default: {} },
  afk: { type: Boolean, default: false },
  afkReason: { type: String, default: '' },
});

export default mongoose.model('User', userSchema);