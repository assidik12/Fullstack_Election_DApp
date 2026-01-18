const express = require("express");
const app = express();
const cors = require("cors");
const port = process.env.PORT || 5000;

const auth = require("./router/index");

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use("/auth", auth);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
