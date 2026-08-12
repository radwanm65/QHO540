import express, { Request, Response, NextFunction } from "express";
import session from "express-session";
import Database from 'better-sqlite3';
import expressSession from 'express-session';
import betterSqlite3Session from 'express-session-better-sqlite3';


const app = express();
const PORT = 3000;

const sessDb = new Database('session.db');

// create on object for creating the session store
// SqliteStore is similar in concept to a class
const SqliteStore = betterSqlite3Session(expressSession, sessDb);

// Allow Express to process form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Configure sessions
app.use(
    session({
        store: new SqliteStore(),
        secret: "my-secret-key",
        resave: false,
        saveUninitialized: false,
        cookie: {
            maxAge: 1000 * 60 * 30 // 30 minutes
        }
    })
);


// Extend the Express session type
declare module "express-session" {
    export interface SessionData {
        username?: string;
        loggedIn?: boolean;
    }
}

declare module 'express-session-better-sqlite3' {
    interface SqliteStoreOptions {
        db: Database;
        dir?: string;
        tableName?: string;
    }
}

// Home page
app.get("/", (req: Request, res: Response) => {
    if (req.session.loggedIn) {
        res.send(`
            <h1>Session Demo</h1>
            <p>Welcome, ${req.session.username}.</p>
            <p>You are logged in.</p>
            <a href="/profile">View Profile</a>
            <br><br>
            <a href="/logout">Logout</a>
        `);
    } else {
        res.send(`
            <h1>Session Demo</h1>
            <p>You are not logged in.</p>
            <a href="/login">Login</a>
        `);
    }
});


// Login form
app.get("/login", (req: Request, res: Response) => {
    res.send(`
        <h1>Login</h1>
        <form method="POST" action="/login">
            <label>Username:</label>
            <input type="text" name="username" required>
            <br><br>
            <label>Password:</label>
            <input type="password" name="password" required>
            <br><br>
            <button type="submit">Login</button>
        </form>
    `);
});


// Process login
app.post("/login", (req: Request, res: Response) => {
    const { username, password } = req.body;
    // Demonstration credentials
    if (username === "student" && password === "1234") {
        req.session.username = username;
        req.session.loggedIn = true;
        res.redirect("/profile");
    } else {
        res.send(`
            <h1>Login failed</h1>
            <p>Invalid username or password.</p>
            <a href="/login">Try again</a>
        `);
    }
});

app.use( (req,res,next) => {
    console.log(`Received a request at ${new Date().toLocaleString()}`);
    next();
});



// Middleware to protect pages
function requireLogin(
    req: Request,
    res: Response,
    next: NextFunction
) {
    if (req.session.loggedIn) {
        next();
    } else {
        res.redirect("/login");
    }
}


// Protected profile page
app.get(
    "/profile",
    requireLogin,
    (req: Request, res: Response) => {
        res.send(`
            <h1>User Profile</h1>
            <p>You are Logged in as Username: ${req.session.username}</p>
            <p>This page is protected by a session.</p>
            <a href="/">Home</a>
            <br><br>
            <a href="/logout">Logout</a>
        `);
    }
);


// Logout
app.get("/logout", (req: Request, res: Response) => {
    req.session.destroy((err) => {
        if (err) {
            res.status(500).send("Unable to logout");
            return;
        }
        res.redirect("/");
    });
});



// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});