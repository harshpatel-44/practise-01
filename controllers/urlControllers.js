import { nanoid } from "nanoid";
import URLSData from "../models/urlModel.js";

export const handleGenerateShortUrl = async (req, res) => {
  const url = req?.body?.url;

  if (!url) return res.status(400).send("url is not valid");

  const shortId = nanoid(8);

  await URLSData.create({
    shortId: shortId,
    redirectURL: url,
    visitHistory: [],
  });

  return res.json(shortId);
};

export const handleGetURL = async (req, res) => {
  const shortId = req?.params?.id;

  if (!shortId) return res.status(400).send("short id is not valid");

  const updatedData = await URLSData.findOneAndUpdate(
    {
      shortId,
    },
    {
      $push: {
        visitHistory: [{ timeStamp: Date.now() }],
      },
    },
  );

  console.log(updatedData);

  return res.redirect(updatedData?.redirectURL);
};

export const handleGetURLAnalytics = async (req, res) => {
  const shortId = req?.params?.id;

  if (!shortId) return res.status(400).send("shprt id is not valid");

  const shortIdData = await URLSData.findOne({
    shortId,
  });
  const anaData = {
    totalClicks: shortIdData?.visitHistory?.length || 0,
    visitHistory: shortIdData?.visitHistory,
  };

  return res.json(anaData);
};
