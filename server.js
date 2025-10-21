// server.js
const jsonServer = require('json-server');
const auth = require('json-server-auth');
const cors = require('cors');

const app = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

app.db = router.db;

// Enable CORS
app.use(cors());
app.use(middlewares);
app.use(auth); // adds /login, /register, JWT handling
app.use(router);

app.listen(4000, () => {
  console.log('JSON Server with Auth running on http://localhost:4000');
});
