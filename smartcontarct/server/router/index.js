const { register, Login } = require("../controller/auth");
const router = require("express").Router();

router.post("/register", async (req, res) => {
  const data = req.body;
  const result = await register(data);
  res.statusCode = 200;
  res.send(result);
  res.end();
});

router.post("/login", async (req, res) => {
  const data = req.body;
  const result = await Login(data);
  if (result) {
    res.statusCode = 200;
    res.send(result);
    res.end();
  }
});

module.exports = router;
