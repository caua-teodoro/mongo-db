const mongoose = require('mongoose');

main().catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/personDB');

    // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

// Virtuals are a way to add properties to your schema that are not stored in the database.

const personSchema = new mongoose.Schema({
    first: String,
    last: String
});

// Virtuals are defined on the schema, and can be accessed on instances of the model.
personSchema.virtual('fullName').get(function () {
    return `${this.first} ${this.last}`;
});

// What is Middleware in Mongoose?
// Middleware are functions that run during the lifecycle of a document.
// Middleware is specified on the schema level, and can be defined for different types of operations (e.g. save, validate, remove, etc.).

personSchema.pre('save', async function () {
    console.log('About to save');
});

personSchema.post('save', async function () {
    console.log('Just saved');
});

const Person = mongoose.model('Person', personSchema);

// const p1 = new Person({first: 'Jose', last: 'Freites'});
// p1.save()
//     .then(data => {
//         console.log('IT WORKED');
//         console.log(data)
//     })

Person.findOne({ first: 'Jose' })
    .then(person => {
        if (person) console.log(person.fullName);
    });