const express = require('express');
const session = require('express-session');
const cookieParser = require('cookie-parser');

const app = express();
app.use(express.json());
app.use(cookieParser());

app.use(session({
  secret: 'mySecretKey',
  resave: false,
  saveUninitialized: true,
  cookie: { maxAge: 60000 }
}));

// Home page with login form
app.get('/', (req, res) => {
  res.send(`
    <h2>Login Page</h2>
    <form method="POST" action="/login">
      <label>Username: </label>
      <input type="text" name="username" required/><br><br>
      <button type="submit">Login</button>
    </form>
  `);
});

// Login - creates session + cookie
app.post('/login', express.urlencoded({ extended: true }), (req, res) => {
  const username = req.body.username;

  // Create Session
  req.session.user = username;

  // Create Cookie
  res.cookie('username', username, { maxAge: 60 * 60 * 1000 }); // 1 hour

  res.redirect('/dashboard');
});

// Dashboard - reads session + cookie
app.get('/dashboard', (req, res) => {
  const sessionUser = req.session.user;
  const cookieUser = req.cookies['username'];

  if (!sessionUser) {
    return res.redirect('/');
  }

  res.send(`
    <h2>Welcome, ${sessionUser}!</h2>
    <p><b>Session User:</b> ${sessionUser}</p>
    <p><b>Cookie User:</b> ${cookieUser}</p>
    <br>
    <a href="/logout">Logout</a>
  `);
});

// Logout - destroys session
app.get('/logout', (req, res) => {
  req.session.destroy();
  res.clearCookie('username');
  res.send(`
    <h2>You are logged out!</h2>
    <a href="/">Login Again</a>
  `);
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});

//node server.js
