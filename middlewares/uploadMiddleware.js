import multer from "multer";
import { UPLOADS_DIR } from "../utils/paths.js";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, UPLOADS_DIR);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "+" + file?.originalname);
  },
});

const uploadFile = multer({ storage: storage });

export default uploadFile;
