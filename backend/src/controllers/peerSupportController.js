const crypto = require('crypto');
const PeerSupportConnection = require('../models/PeerSupportConnection');

const connectPeerSupport = async (req, res, next) => {
  try {
    const { message } = req.body;
    const randomSuffix = crypto.randomBytes(3).toString('hex');
    const anonymousAlias = `AnonymousUser_${randomSuffix}`;

    const connection = new PeerSupportConnection({
      userId: req.userId,
      anonymousAlias,
      message: message || '',
      status: 'pending'
    });

    await connection.save();

    return res.status(200).json({
      message: 'Connection initiated',
      anonymousAlias,
      status: 'pending'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  connectPeerSupport
};
