import { Request, Response } from "express";

import { getDefaultPerson, Person } from "../services/person.service.js";
import { createExpressResponse, HTTP_STATUS_CODE } from "../shared/api-response.js";

export function getPerson(_: Request, res: Response) {
  const person: Person = getDefaultPerson();

  return createExpressResponse<Person>(res, {
    status: HTTP_STATUS_CODE.OK,
    message: person
  });
}
