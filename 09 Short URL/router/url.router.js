import express from 'express';
import { generateNewShortUrl } from '../controllers/url.controller.js';
import { redirectUrlFun } from '../controllers/urlRedirct.controller.js';


const app = express();

 export const route = express.Router()

route.post("/",generateNewShortUrl)
route.get("/:id" , redirectUrlFun)