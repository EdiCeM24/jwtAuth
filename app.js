const express = require("express");
const connectPgSimple = require("connect-pg-simple");
const flash = require("connect-flash");
const session = require("express-session");
const cookieParser = require("cookie-parser");
const pg = require("pg");
const jwt = require("jsonwebtoken");

const app = express();

const {
  PORT,
  JWT_SECRET_KEY,
  SESSION_SECRET_KEY,
  JWT_REFRESH_KEY,
  DATABASE_URL,
} = require("./config/env");
const sequelize = require("./database/connectDB");

const port = PORT || 3001;

// const pgPool = new pg.Pool({
//   user: process.env.DB_USER,
//   host: "localhost",
//   database: process.env.DB_NAME,
//   password: process.env.DB_PASS,
//   port: process.env.DB_PORT,
// });

const pgSimple = connectPgSimple(session);
const store = new pgSimple({
  // pool: pgPool,
  connectString: DATABASE_URL,
  tableName: "sessions",
  createTableIfMissing: true,
});

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(flash());
app.use(
  session({
    store: store,
    secret: SESSION_SECRET_KEY,
    resave: false,
    saveUninitialized: true,
    rolling: "silent",
  }),
);
app.use(cookieParser());

const users = [
  {
    id: "1",
    username: "John Doe",
    email: "johnDoe@gmail.com",
    password: "JohnDoe24@",
    isAdmin: true,
  },
  {
    id: "2",
    username: "Jane Donatus",
    email: "johnDone123@gmail.com",
    password: "JohnDone@",
    isAdmin: false,
  },
];

let refreshTokens = [];

// REFRESH TOKEN
app.post("/api/refresh-token", (req, res) => {
  // Take the refresh token from the user
  const refreshToken = req.body.token;
  // Send error if there is no token or it's invalid
  if (!refreshToken) {
    return res.status(401).json({ message: "You are not authenticated!" });
  }

  if (refreshTokens.includes(refreshToken)) {
    return res.status(400).json({ message: "Refresh token is invalid!" });
  }

  jwt.verify(refreshToken, JWT_REFRESH_KEY, (err, user) => {
    err && console.log(err);
    refreshTokens = refreshTokens.filter((token) => token !== refreshToken);

    const newAccessToken = generateAccessToken(user);
    const newRefreshToken = generateRefreshToken(user);

    refreshTokens.push(newRefreshToken);

    res.status(200).json({
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    });
  });
  // If everything is okay. create new access token or reffresh token and send to user.
});

app.post("/api/register", (req, res) => {
  const { username, email, password } = req.body;
});

const generateAccessToken = (user) => {
  // Generate an access token
  const accessToken = jwt.sign(
    { id: user.id, isAdmin: user.isAdmin },
    JWT_SECRET_KEY,
    {
      expiresIn: "1hr",
    },
  );

  return accessToken;
};
const generateRefreshToken = (user) => {
  // Generate a Refresh Token
  const refreshToken = jwt.sign(
    { id: user.id, isAdmin: user.isAdmin },
    JWT_REFRESH_KEY,
    {
      expiresIn: "1hr", // not allow to expire, but...
    },
  );

  return refreshToken;
};

app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  const user = users.find((u) => {
    return u.email === email && password === password;
  });

  if (user) {
    // Generate an Access Token:
    // const accessToken = jwt.sign(
    //   { id: user.id, isAdmin: user.isAdmin },
    //   JWT_SECRET_KEY,
    //   {
    //     expiresIn: "1hr",
    //   },
    // );
    const accessToken = generateAccessToken(user);
    // Create Refresh Token:
    // const refreshToken = jwt.sign(
    //   { id: user.id, isAdmin: user.isAdmin },
    //   JWT_REFRESH_KEY,
    //   {
    //     expiresIn: "1hr",
    //   },
    // );
    const refreshToken = generateRefreshToken(user);
    refreshTokens.push(refreshToken);
    res.json({
      email: user.email,
      isAdmin: user.isAdmin,
      accessToken,
      refreshToken,
    });
  } else {
    res.status(400).json({ message: "Email or password is invalid!" });
  }
});

const verify = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (authHeader) {
    const token = authHeader.split(" ")[1];
    jwt.verify(token, JWT_SECRET_KEY, (err, user) => {
      if (err) {
        return res.status(401).json({ message: "Token is not valid!" });
      }

      req.user = user;
      next();
    });
  } else {
    res.status(401).json({ message: "You are not authenticated!" });
  }
};

app.delete("/api/users/:userId", verify, (req, res) => {
  if (req.user.id === req.params.userId || req.user.isAdmin) {
    res.status(200).json({ message: "User was deleted successfully!" });
  } else {
    res
      .status(403)
      .json({ message: "You are not authorized to delete the user!" });
  }
});

app.post("/api/logout", verify, (req, res) => {
  const refreshToken = req.body.token;
  refreshTokens = refreshTokens.filter((token) => token !== refreshToken);
  res.status(200).json({ message: "You was logged out successfully! " });
});

// sequelize
//   .sync()
//   .then(() => {
//     console.log("DB synced!");
//     app.listen(port, () => {
//       console.log(`Application is running on port localhost:${port}`);
//     });
//   })
//   .catch((err) => {
//     console.log("Error connected to database: ", err);
//   });

app.listen(port, () => {
  console.log(`Application is running on port localhost:${port}`);
});
