import jwt from "jsonwebtoken";
import { config } from "../config";

export function createKlingJwt() {
  const now = Math.floor(Date.now() / 1000);
  // 按实际测试成功的参数，只包含Kling要求的字段
  const payload = {
    iss: config.accessKey,
    exp: now + 1800,  // 有效时间：30分钟
    nbf: now - 30     // 开始生效时间：提前30秒
  };

  // 禁止jsonwebtoken自动添加iat字段
  return jwt.sign(payload, config.secretKey, {
    algorithm: "HS256",
    header: {
      alg: "HS256",
      typ: "JWT"
    },
    noTimestamp: true  // 不添加iat字段
  });
}