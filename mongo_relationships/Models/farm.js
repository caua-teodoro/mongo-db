const mongoose = require('mongoose');
const { Schema } = mongoose;

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/relationshipDemo');
}

main().catch(err => {
    console.error(err);
    process.exitCode = 1;
});

// One to many
// The reference is stored at the parent document, in this case the farm document.
// The farm document has an array of ObjectIds that reference the product documents.

// Otherwise, One to Bajillions the reference is stored at the child document,
// in this case the product document.

const farmSchema = new Schema({
    name: String,
    city: String,
    products: [
        {type: Schema.Types.ObjectId, ref: 'Product'}
    ]
});


const productSchema = new Schema({
    name: String,
    price: Number,
    season: {
        type: String,
        enum: ['Spring', 'Summer', 'Fall', 'Winter']
    }
});

const Product = mongoose.model('Product', productSchema);
const Farm = mongoose.model('Farm', farmSchema);

const makeFarm =  async () => {
    const farm = new Farm({name: 'Fully Belly Farms', city: 'Gunda, CA'});
    const melon = await Product.findOne({name: 'Goddness Melon'});
    farm.products.push(melon);
    await farm.save()
    
    console.log(farm);
}

const addProduct = async () => {
    const farm = await Farm.findOne({name: 'Fully Belly Farms'});
    const watermelon = await Product.findOne({name: 'Sugar Baby Watermelon'});
    farm.products.push(watermelon);
    await farm.save();
}

//addProduct();
//makeFarm();

// Product.insertMany([
//     {name: 'Goddness Melon', price: 4.99, season: 'Summer'},
//     {name: 'Sugar Baby Watermelon', price: 4.99, season: 'Summer'},
//     {name: 'Asparagus', price: 3.99, season: 'Spring'}
// ]);
 
// here will return the farm with the products array containing only the ObjectIds of the products,]
// not the actual product documents. 
Farm.findOne({name: 'Fully Belly Farms'}).then(farm => console.log(farm));

// To populate the products field with the actual product documents, we can use the populate() method.
Farm.findOne({name: 'Fully Belly Farms'}).populate('products').then(farm => console.log(farm));
