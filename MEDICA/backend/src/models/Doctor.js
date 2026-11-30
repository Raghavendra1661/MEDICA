import mongoose from 'mongoose';
const doctorSchema = new mongoose.Schema({
  name: {type: String, required: true}, specialty: {type: String, required: true},
  experience: {type: Number, default: 1}, fee: {type: Number, default: 500},
  clinic: {type: String, default: 'MEDICA Clinic'}, available: {type: Boolean, default: true},
  image: {type: String, default: ''}, bio: {type: String, default: ''}
}, {timestamps: true});
export default mongoose.model('Doctor', doctorSchema);
