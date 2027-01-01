import { Router } from "express";

import { getHelloWorld } from "../controllers/test.controller.js";

const router = Router();

router.get("/", getHelloWorld);

export { router as TEST_ROUTER };
