const Validator = require('fastest-validator');
const v = new Validator();

exports.registerValidator = v.compile({
    username: { type: "string", min: 3, max: 20, unique: true },
    name: { type: "string", min: 3, max: 50 },
    email: { type: "email", unique: true },
    password: { type: "string", max: 11 },
    confirmPassword: { type: "string", min: 6 , field : "password"},
    phone: { type: "string", min: 6 },
    $$strict: true
});
