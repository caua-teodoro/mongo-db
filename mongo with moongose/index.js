const mongoose = require('mongoose');

main()
    .then(() => {
        console.log("CONNECTION OPEN!");
    })
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/movieApp');

    // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

// Schema
// what is a schema? 
// A schema is a blueprint for our data.
//  It defines the structure of the documents within a collection in MongoDB.
//  In Mongoose, we use schemas to define the shape of our data,
//  including the fields and their types, as well as any validation rules or default values.

const movieSchema = new mongoose.Schema({
    title: String,
    year: Number,
    score: Number,
    rating: String
});

// Moongose Models
// A model is a class that we can use to create and read documents from a specific collection in the database.
// In Mongoose, we create models based on schemas, which define the structure of the documents in that collection.  

// The first argument is the name of the collection in the database,
//  and the second argument is the schema that defines the structure of the documents in that collection.
const Movie = mongoose.model('Movie', movieSchema);
const amadeus = new Movie({ title: 'Amadeus', year: '1986', score: 9.2, rating: 'R' });
// amadeus.save()

// Insert Many  
//we dont need use the save method to insert many documents into the database.
Movie.insertMany([
    { title: 'Amelie', year: 2001, score: 8.3, rating: 'R' },
    { title: 'Alien', year: 1979, score: 8.1, rating: 'R' },
    { title: 'The Iron Giant', year: 1999, score: 7.5, rating: 'PG' },
    { title: 'Stand By Me', year: 1986, score: 8.6, rating: 'R' },
    { title: 'Moonrise Kingdom', year: 2012, score: 7.3, rating: 'PG-13' }
])
    .then(data => {
        console.log("IT WORKED!");
        console.log(data);
    })
    .catch(err => {
        console.log("OH NO ERROR!");
        console.log(err);
    });

// Querying for Documents
// find all movies with a score greater than or equal to 8.5
Movie.find({ score: { $gte: 8.5 } })
    .then(data => {
        console.log("MOVIES WITH SCORE >= 8.5");
        console.log(data);
    })
    .catch(err => {
        console.log("OH NO ERROR!");
        console.log(err);
    });

// find all movies with a rating of 'R'
Movie.find({ rating: 'R' })
    .then(data => {
        console.log("MOVIES WITH RATING 'R'");
        console.log(data);
    })
    .catch(err => {
        console.log("OH NO ERROR!");
        console.log(err);
    });     

Movie.findById('6b310144d9841a8c4a4e9443')
    .then(m => console.log(m));


// UPDATE
Movie.updateOne({title: 'Amadeus'}, {year: 1984}).then(res => console.log(res));

// DELETE
Movie.deleteOne({title: 'Amelie'})
    .then(msg => console.log(msg));

// Movie.deleteMany