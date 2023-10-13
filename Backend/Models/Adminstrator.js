const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const AdminstratorSchema = new Schema({
  username: { type: String, required: true },
  password: { type: String, required: true },
}, {
  timestamps: true,
});

const Adminstrator = mongoose.model('Adminstrator', AdminstratorSchema, 'Adminstrator');

module.exports = Adminstrator;