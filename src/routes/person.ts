import { Router } from "express";

import { getPerson } from "../controllers/person.controller.js";

const router = Router();

router.get("/api/person", getPerson);

export { router as PERSON_ROUTER };
