import { Request, Response } from "express";

import { createExpressResponse, HTTP_STATUS_CODE } from "../shared/api-response.js";

export function getHelloWorld(_: Request, res: Response) {
  return createExpressResponse(res, {
    status: HTTP_STATUS_CODE.OK,
    message: "Hello World"
  });
}
