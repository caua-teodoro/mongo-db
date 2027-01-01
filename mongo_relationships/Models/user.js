const mongoose = require('mongoose');

// one to few
const userSchema = new mongoose.Schema({
    first: String,
    last: String,
    // embedded schema for addresses
    addresses: [
        {
            //tun-off _id for addresses
            _id: { _id: false },
            street: String,
            city: String,
            state: String,
            country: String
        }
    ]
});

const User = mongoose.model('User', userSchema);

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/relationshipDemo');
}

main().catch(err => {
    console.error(err);
    process.exitCode = 1;
});

const makeUser = async () => {
    try {
        const u = new User({
            first: 'Harry',
            last: 'Potter'
        });

        u.addresses.push({
            street: '123 Sesame St.',
            city: 'New York',
            state: 'NY',
            country: 'USA'
        });

        const res = await u.save();
        console.log(res);
    } finally {
        await mongoose.disconnect();
    }
}

const addAdress = async (userId) => {
    try {
        const user = await User.findById(userId);
        user.addresses.push({
            street: '456 Sesame St.',
            city: 'New York',
            state: 'NY',
            country: 'USA'
        });
        const res = await user.save();
        console.log(res);
    } finally {
        await mongoose.disconnect();
    }
}

// makeUser();
addAdress('6b37a07e8c511e5362f9b5e1');