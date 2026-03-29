import { upload } from "../middleware/multer.js";
import { uploadFile } from "../services/fileService.js"
import express from "express"
import { File } from "../models/file.js";
const router = express().router

router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    const save = await uploadFile(req.file)
    if(save)
    res.status(200).json({ status: "ok", message: "File uploaded" });
    else
    res.status(500).json({ status: "fail", message: "File upload failed" });
  } catch (error) {
    res.status(500).json({ status: "fail", message: "File upload failed", error: error });
  }
});

router.get('/',async (req,res) => {
  try {
    const files = await File.find({},'filename fileUniqueName')
    res.status(200).json({status:'OK', files: files})
  } catch (error) {
    res.status(500).json({ status: "fail", message: "File retrieval failed", error: error });
  }
})
router.get('/:id',async (req,res) => {
  try {
    const files = await File.find({_id:req.params['id']},'filename fileUniqueName')
    res.status(200).json({status:'OK', files: files})
  } catch (error) {
    res.status(500).json({ status: "fail", message: "File retrieval failed", error: error });
  }
})

export default router;
