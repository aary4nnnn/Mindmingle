const mongoose = require('mongoose');

const peerSupportConnectionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required']
  },
  anonymousAlias: {
    type: String,
    required: [true, 'Anonymous alias is required']
  },
  message: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    default: 'pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const PeerSupportConnection = mongoose.model('PeerSupportConnection', peerSupportConnectionSchema);

module.exports = PeerSupportConnection;
