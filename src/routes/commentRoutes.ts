import express from "express"
import {
  getAllComments,
  getCommentsByPost,
  createComment,
  updateComment,
  deleteComment
} from "../controller/commentsController.js"

const router = express.Router()

router.get("/", getAllComments)
router.get("/post/:post_id", getCommentsByPost)
router.post("/post/:post_id", createComment)
router.patch("/:id", updateComment)
router.delete("/:id", deleteComment)

export default router