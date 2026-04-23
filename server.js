// server.js — mock backend for mini-crm-dashboard
// Run with: npm run mock   (i.e. node server.js)
// Serves on http://localhost:4000

const jsonServer = require('json-server');
const auth = require('json-server-auth');
const path = require('path');

const app    = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, 'db.json'));

// json-server-auth needs access to the router db
app.db = router.db;

const middlewares = jsonServer.defaults();
app.use(middlewares);
app.use(jsonServer.bodyParser);

// Route guards (numbers = permission bitmask for json-server-auth)
// 660 = authenticated users can read/write their own resources
const rules = auth.rewriter({
  users:     660,
  contacts:  660,
  companies: 660,
  me:        660,
});

app.use(rules);
app.use(auth);    // adds POST /register and POST /login → returns { accessToken }
app.use(router);

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`🚀  Mock CRM API running at http://localhost:${PORT}`);
  console.log(`    POST /login     { email, password }  → { accessToken }`);
  console.log(`    POST /register  { email, password, name }`);
  console.log(`    GET  /contacts  (Bearer token required)`);
  console.log(`    GET  /companies (Bearer token required)`);
  console.log(`    GET  /me        (Bearer token required)`);
});