import express from 'express';
import file from'./routes/file.js'
import test from './routes/test.js'
import auth from './routes/auth.js'
import users from './routes/users.js'
import notes from './routes/notes.js'
import photos from './routes/photos.js'
import cookieParser from 'cookie-parser';
import mongoose from 'mongoose'
// const env = import('dotenv')
// env.load();
var app = express();
app.use(express.json());
app.use(express.static('public'));
app.use(cookieParser());

mongoose.connect(process.env.mongoConnection)
  .then(() => console.log('Connected to MongoDB...'))
  .catch(err => console.error('Could not connect to MongoDB...', err));


app.use('/api/file', file)
app.use('/api/test', test)
app.use('/api/users', users);
app.use('/api/auth', auth);
app.use('/api/notes', notes);
app.use('/api/photos', photos);
app.get('/', (req,res) => {
    res.sendFile('index.html')
})

app.listen(3000,() => {
    console.log('streamer server started..... port 3000')
})