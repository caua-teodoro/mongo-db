const express = require('express');
const app = express();
const path = require('path');
const methodOverride = require('method-override');

const PORT = 3000;

const mongoose = require('mongoose');

const Product = require('./models/product');

main()
    .then(() => { console.log('MONGO CONNECTION OPEN') })
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/farmStand');

    // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}


app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: true })); // Middleware to parse URL-encoded bodies
app.use(express.json()); // Middleware to parse JSON bodies
app.use(methodOverride('_method'));

app.get('/', (req, res) => {
    res.send('WELCOME FARMSTAND')
});

app.get('/products', async (req, res) => {

    try {
        const {category} = req.query;
        if(category) {
            const products = await Product.find({category: category});
            res.render('products/index', { products, category});
        } else {
            const products = await Product.find({});
            res.render('products/index', { products, category: 'All' });
        }
        
    } catch (err) {
        console.log(err);
    }

});

app.get('/products/new', (req, res) => {
    res.render('products/new');
});

app.post('/products', async (req, res) => {
    try {
        const { name, price, category } = req.body;
        //console.log(req.body);
        const product = new Product({ name: name, price: price, category: category });
        await product.save()
        res.redirect('products')
    } catch (err) {
        console.log(err);
    }
})

app.get('/products/:id', async (req, res) => {

    try {
        const { id } = req.params;
        const product = await Product.findById({ _id: id });
        //res.send('details page');
        //console.log(product);
        res.render('products/show', { product });
    } catch (err) {

    }
});

app.get('/products/:id/edit', async (req, res) => {
    const { id } = req.params;
    const product = await Product.findById(id);
    res.render('products/edit', { product });
});

app.patch('/products/:id', async(req, res) => {
    try {
        const {name, price, category} = req.body;
        const {id} = req.params;
        await Product.findByIdAndUpdate(id, {$set: {name: name, price: price, category: category}})
        res.redirect('/products')
    } catch (err) {
        
    }
});

app.delete('/products/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findByIdAndDelete(id);
        if (!product) {
            return res.sendStatus(404);
        }
        res.redirect('/products');
    } catch (err) {
        console.error(err);
        res.sendStatus(500);
    }
});



app.listen(PORT, (req, res) => {
    console.log("APP IS LISTENING ON PORT " + PORT);
});