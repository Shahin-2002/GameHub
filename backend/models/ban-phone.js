const mongoose = require('mongoose');

const schema = new mongoose.Schema({
    email: {
        type: String,
        trim: true,
        lowercase: true
    },
    phone: {
        type: String,
        trim: true
    }
} , {
    timestamps: true
});

const BanUser = mongoose.model('BanUser', schema);

module.exports = BanUser;