import { nanoid } from "nanoid";
import URLSData from "../models/urlModel.js";
import { getScopedQuery } from "../utils/rbac.js";

export const handleGenerateShortUrl = async (req, res) => {
  try {
    const url = req?.body?.url;

    if (!url) {
      return res.status(400).json({ error: "URL is required" });
    }

    const shortId = nanoid(8);
    const { id: userId } = req?.userData || {};

    const newUrl = await URLSData.create({
      shortId: shortId,
      redirectURL: url,
      visitHistory: [],
      createdBy: userId,
    }).populate("createdBy");

    return res.status(201).json({ id: shortId, url: newUrl });
  } catch (error) {
    console.error("Error generating short URL:", error);
    return res.status(500).json({ error: "Server error" });
  }
};

export const handleGetAllUrls = async (req, res) => {
  try {
    const findObj = getScopedQuery(req.userData);

    const allUrls = await URLSData.find(findObj).populate("createdBy");
    return res.json(allUrls);
  } catch (error) {
    console.error("Error fetching URLs:", error);
    return res.status(500).json({ error: "Server error" });
  }
};

export const handleGetURL = async (req, res) => {
  try {
    const shortId = req?.params?.id;

    if (!shortId) {
      return res.status(400).json({ error: "Short ID is required" });
    }

    const updatedData = await URLSData.findOneAndUpdate(
      { shortId },
      { $push: { visitHistory: { timeStamp: Date.now() } } },
      { new: true },
    ).populate("createdBy");

    if (!updatedData) {
      return res.status(404).json({ error: "URL not found" });
    }

    return res.redirect(updatedData.redirectURL);
  } catch (error) {
    console.error("Error redirecting URL:", error);
    return res.status(500).json({ error: "Server error" });
  }
};

export const handleGetURLAnalytics = async (req, res) => {
  try {
    const shortId = req?.params?.id;

    if (!shortId) {
      return res.status(400).json({ error: "Short ID is required" });
    }

    const findObj = getScopedQuery(req.userData, { shortId });

    const shortIdData = await URLSData.findOne(findObj).populate("createdBy");

    if (!shortIdData) {
      return res.status(404).json({ error: "URL not found or unauthorized to view analytics" });
    }

    const anaData = {
      totalClicks: shortIdData.visitHistory?.length || 0,
      visitHistory: shortIdData.visitHistory,
    };

    return res.json(anaData);
  } catch (error) {
    console.error("Error fetching URL analytics:", error);
    return res.status(500).json({ error: "Server error" });
  }
};

export const handleDeleteUrl = async (req, res) => {
  try {
    const shortId = req?.params?.id;

    if (!shortId) {
      return res.status(400).json({ error: "Short ID is required" });
    }

    const findObj = getScopedQuery(req.userData, { shortId });

    const deletedUrl = await URLSData.findOneAndDelete(findObj);

    if (!deletedUrl) {
      return res.status(404).json({ error: "URL not found or unauthorized" });
    }

    return res.json({ message: "URL deleted successfully" });
  } catch (error) {
    console.error("Error deleting URL:", error);
    return res.status(500).json({ error: "Server error" });
  }
};
