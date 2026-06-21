const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const bodyParser = require('body-parser');
const path = require('path');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const { OAuth2Client } = require('google-auth-library');

// Setup Express app
const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, 'public')));

// MongoDB connection
const mongoURI = 'mongodb://localhost:27017/signup_signin';
mongoose.connect(mongoURI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.log(err));

// Session secret should come from environment variable in production
const SESSION_SECRET = process.env.SESSION_SECRET || 'cryptex-dev-secret-change-in-prod';

// Set up session middleware with MongoDB store
app.use(session({
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: mongoURI,
    collectionName: 'sessions',
  }),
  cookie: { secure: false, maxAge: 1000 * 60 * 60 }, // 1-hour session
}));

// User Schema
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

const User = mongoose.model('User', userSchema);

// Sign-up Route
app.post('/signup', async (req, res) => {
  const { username, email, password } = req.body;

  try {
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ message: 'Username already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ username, email, password: hashedPassword });

    await newUser.save();
    res.status(201).json({ message: 'User created successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Internal server error', error });
  }
});

// Sign-in Route
app.post('/signin', async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    req.session.userId = user._id;
    req.session.username = user.username;
    res.status(200).json({ message: 'Sign-in successful' });
  } catch (error) {
    res.status(500).json({ message: 'Internal server error', error });
  }
});

// Protected Route to Serve Main Dashboard
// Fix: path matched to where app.js redirects after login (/main)
app.get('/main', (req, res) => {
  if (!req.session.userId) {
    return res.redirect('/');
  }
  res.sendFile(path.join(__dirname, 'public', 'Main', 'index_main.html'));
});

// Session check endpoint — used by frontend to verify login status
app.get('/session-check', (req, res) => {
  if (req.session.userId) {
    res.status(200).json({ loggedIn: true, username: req.session.username });
  } else {
    res.status(401).json({ loggedIn: false });
  }
});

// Default Route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Google OAuth Client ID — use the same ID on both frontend and backend
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID || '221340987592-f6rqd5frd1jnvefsrv2ne5iq0evaqpuc.apps.googleusercontent.com';
const client = new OAuth2Client(GOOGLE_CLIENT_ID);

app.post('/auth/google', async (req, res) => {
  const { token } = req.body;
  try {
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    // Create or retrieve user from DB using Google account
    let user = await User.findOne({ email: payload.email });
    if (!user) {
      // Auto-register Google users with a placeholder password
      const placeholderPassword = await bcrypt.hash(payload.sub, 10);
      user = new User({
        username: payload.email,
        email: payload.email,
        password: placeholderPassword,
      });
      await user.save();
    }

    req.session.userId = user._id;
    req.session.username = user.username;

    res.status(200).json({ message: 'Authentication successful', user: payload });
  } catch (error) {
    res.status(400).json({ message: 'Authentication failed', error: error.message });
  }
});

// Handle favicon.ico
app.get('/favicon.ico', (req, res) => res.status(204).end());

// Handle 404 Errors
app.use((req, res) => {
  res.status(404).json({ message: 'Not Found' });
});

// Start the Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
