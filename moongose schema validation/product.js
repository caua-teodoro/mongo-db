const mongoose = require('mongoose');

main().catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/shopApp');

    // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        maxlength: [20, 'Name is too long!']
    },
    price: {
        type: Number,
        required: true,
        min: [0, 'Price must be positive!']
    },
    onSale: {
        type: Boolean,
        default: false
    },
    categories: {
        type: [String]
    },
    qty: {
        online: {
            type: Number,
            default: 0
        },
        inStore: {
            type: Number,
            default: 0
        }
    },
    size: {
        type: String,
        enum: ['S', 'M', 'L']
    }
});


// Instance methods are methods that can be called on an instance of a model.
// In this case, we are adding a method called greet to the productSchema.
// This method will log a greeting message to the console, including the name of the product.
productSchema.methods.greet = function () {
    console.log('Hello!');
    console.log(`- from ${this.name}`);
}

// Static methods are methods that can be called on the model itself,
// rather than on an instance of the model.
productSchema.static.fireSale = function () {
    return this.updateMany({}, { onSale: true, price: 0 });
}


const Product = mongoose.model('Product', productSchema);



// const bike = new Product({name: 'Bike Helmet', price: 100, categories: ['Cycling', 'Safety']});
// bike.save()
//     .then(data => {
//         console.log('IT WORKED');
//         console.log(data);
//     })
//     .catch(err => {
//         console.log('ERROR');
//         console.log(err);
//     })

// Product.findOneAndUpdate(
//     { name: 'Mountain bike' },
//     { price: 500 },
//     { returnDocument: 'after', runValidators: true })
//     .then(data => {
//         console.log('IT WORKED');
//         console.log(data);
//     })
//     .catch(err => {
//         console.log('ERROR');
//         console.log(err);
//     })

const product = new Product({ name: 'Tire Pump', price: 19.50, categories: ['Cycling'], size: 'S' });
console.log(product.greet());