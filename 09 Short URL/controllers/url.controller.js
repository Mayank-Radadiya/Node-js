import { nanoid } from "nanoid";
import { UrlShort } from "../models/url.model.js";

export const generateNewShortUrl = async (req, res) => {
  const body = req.body;
  if (!body.url) {
    return res.status(400).json({ message: "Please provide a URL" });
  }

  const shortId = nanoid(8);
  await UrlShort.create({
    shortId: shortId,
    redirectUrl: body.url,
    visitHistory: [],
  });

  return res
    .status(200)
    .json({ id: shortId, message: "Success created short url" });
};
