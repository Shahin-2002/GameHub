const mongoose = require('mongoose');

const schema = new mongoose.Schema({

    phone:{
        type: String,
        required: true
    }
   
} , {
    timestamps: true
});

const BanUser = mongoose.model('BanUser', schema);

module.exports = BanUser ;