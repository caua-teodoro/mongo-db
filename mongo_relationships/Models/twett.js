const mongoose = require('mongoose');
const { Schema } = mongoose;

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/relationshipDemo');
}

main().catch(err => {
    console.error(err);
    process.exitCode = 1;
});

// One to Bajillions the reference is stored at the child document,
// in this case the product document.

const userSchema = new Schema({
    username: String,
    age: Number
});

const tweetSchema = new Schema({
    text: String,
    likes: Number,
    user: {type: Schema.Types.ObjectId, ref: 'User'}
});

const User = mongoose.model('User', userSchema);
const Tweet = mongoose.model('Tweet', tweetSchema);

const makeTweets = async () => {
    const u = new User({username: 'Harry Potter', age: 20});
    const t1 = new Tweet({text: 'I love magic', likes: 100});
    const t2 = new Tweet({text: 'I love Hogwarts', likes: 200});

    t1.user = u;
    t2.user = u;

    await u.save();
    await t1.save();
    await t2.save();
}

const findTweets = async () => {
    // populate the user field with the actual user document
    // const tweets = await Tweet.find({}).populate('user');
    const tweets = await Tweet.find({}).populate('user', 'username');
    console.log(tweets);
}

//makeTweets();
findTweets();