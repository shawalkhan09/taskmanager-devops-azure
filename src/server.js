const app = require("./app");
const store = require("./store");

const PORT = process.env.PORT || 3000;
store.seed();

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Task Manager running on port ${PORT}`);
});
