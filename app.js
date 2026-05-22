if (process.env.NODE_ENV !== 'production') {
    require('dotenv').config();
}




const express = require('express');
const app = express();
const mongoose = require('mongoose');
const path = require('path');
const methodOverride = require('method-override');
const ejsMate = require('ejs-mate');
const ExpressError = require('./utils/ExpressError.js');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const flash = require('connect-flash');
const passport = require('passport');
const LocalStrategy = require('passport-local');
const User = require('./models/user.js');

const listingRouter = require('./routes/listing.js');
const reviewRouter = require('./routes/review.js');
const userRouter = require('./routes/user.js');

//const MONGO_URL = 'mongodb://127.0.0.1:27017/wanderlust';
const dbUrl = process.env.ATLASDB_URL;

if (!dbUrl) {
    console.error('ERROR: ATLASDB_URL environment variable is not set!');
    process.exit(1);
}

async function connectDB() {
    try {
        await mongoose.connect(dbUrl , {
            serverSelectionTimeoutMS: 30000,
            socketTimeoutMS: 45000,
            bufferCommands: false
        });
        console.log('Connected to DB');
    } catch (err) {
        console.log('DB Connection Error:', err);
    }
}

connectDB();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname, 'public')));

const store = MongoStore.create({
    mongoUrl: dbUrl,
    touchAfter: 24 * 3600 // time period in seconds
});

store.on("error", (err) => {
    console.log(" ERROR in MONGO SESSION STORE", err);
});   

const sessionOptions = {
    store,
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
        httpOnly: true,
        expires: Date.now() + 1000 * 60 * 60 * 24 * 7, // 1 week
        maxAge: 1000 * 60 * 60 * 24 * 7
    }
};





//app.get ('/', (req, res) => {
  //  res.send('Hello World!');
//});

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


app.use((req, res, next) => {
    res.locals.success = req.flash('success');
    res.locals.error = req.flash('error');
    res.locals.currUser = req.user;
    
    
    next();
});


// app.get('/demoUser', async (req, res) => {
//     let fakeUser = new User({ email: 'student@gmail.com' , username: 'delta-student'});

//     let registeredUser = await User.register    (fakeUser, 'helloworld');
//     res.send(registeredUser);



// })





app.use('/listings',   listingRouter);
app.use('/listings/:id/reviews', reviewRouter);
app.use('/', userRouter);












//app.get('/testListing', async (req, res) => {
    //let sampleListing = new Listing({
    //    title: "My New Villa",
    //    description: "By the beach ",
    //    price: 1200,
    //    location: "Calangute , Goa", 
    //    country: "India"
    //});

   // await sampleListing.save();
   // console.log("sample was saved");
  //  res.send("successful testing");
//});

app.use((req, res, next) => {
    next(new ExpressError(404, 'Page Not Found'));
});


app.use((err, req, res, next) => {
    let { statusCode = 500, message = "Something went wrong!" } = err;
    res.status(statusCode).render('error.ejs' ,{message});
});

// Export app for Vercel
module.exports = app;

// Start server only after DB is connected (for local development)
if (process.env.NODE_ENV !== 'production') {
    const startServer = () => {
        let attempts = 0;
        const maxAttempts = 60; // 30 seconds with 500ms intervals
        
        const checkConnection = setInterval(() => {
            attempts++;
            if (mongoose.connection.readyState === 1) {
                clearInterval(checkConnection);
                const PORT = process.env.PORT || 8080;
                app.listen(PORT, () => {
                    console.log(`Server is running on port ${PORT}`);
                    console.log('Database connection established');
                });
            } else if (attempts >= maxAttempts) {
                clearInterval(checkConnection);
                console.error('Failed to connect to database within 30 seconds');
                process.exit(1);
            }
        }, 500);
    };

    startServer();
}

