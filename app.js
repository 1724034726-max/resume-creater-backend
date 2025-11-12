const express = require("express");
const Router = require("./src/routes/index");
const cors = require("cors");
const app = express();
const morgan = require("morgan");
const logger = morgan("tiny");
const { secretKey } = require("./src/config/config");
const { expressjwt: jwt } = require("express-jwt");

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors());
app.use(logger);
app.use(
  jwt({ secret: secretKey, algorithms: ["HS256"] }).unless({
    path: ["/api/user/login", "/api/user/register"],
  })
);
app.use((err, req, res, next) => {
  if (err.name === "UnauthorizedError") {
    return res.send({
      code: 401,
      message: "无效的token",
    });
  }
  res.send({
    code: 500,
    message: "未知的错误",
  });
});
app.use("/api", Router);
async function bootstrap() {
  app.listen(4000, "0.0.0.0", () => {
    console.log("启动成功");
  });
}
bootstrap();
