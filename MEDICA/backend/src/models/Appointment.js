import mongoose from 'mongoose';
const appointmentSchema = new mongoose.Schema({
  patient: {type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true},
  doctor: {type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true},
  date: {type: String, required: true}, time: {type: String, required: true},
  reason: {type: String, default: ''}, status: {type: String, enum: ['booked','cancelled','completed'], default: 'booked'}
}, {timestamps: true});
appointmentSchema.index({doctor:1,date:1,time:1,status:1});
export default mongoose.model('Appointment', appointmentSchema);
