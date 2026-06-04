import db from "../config/db.js";
// GET ALL COMMENTS
export const getAllComments = async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM comments");
        res.json(rows);
    }
    catch (error) {
        const message = error instanceof Error ? error.message : "Unknown error";
        res.status(500).json({ error: message });
    }
};
// GET COMMENTS BY POST ID
export const getCommentsByPost = async (req, res) => {
    const post_id = req.params.post_id;
    try {
        const [rows] = await db.query("SELECT * FROM comments WHERE post_id = ?", [post_id]);
        res.json(rows);
    }
    catch (error) {
        const message = error instanceof Error ? error.message : "Unknown error";
        res.status(500).json({ error: message });
    }
};
// CREATE COMMENT
export const createComment = async (req, res) => {
    const { content, author } = req.body;
    const post_id = req.params.post_id;
    if (!content) {
        res.status(400).json({ error: "Content is required" });
        return;
    }
    try {
        const [result] = await db.query("INSERT INTO comments (post_id, content, author) VALUES (?, ?, ?)", [post_id, content, author]);
        res.status(201).json({ id: result.insertId, post_id, content, author });
    }
    catch (error) {
        const message = error instanceof Error ? error.message : "Unknown error";
        res.status(500).json({ error: message });
    }
};
// UPDATE COMMENT
export const updateComment = async (req, res) => {
    const id = req.params.id;
    const { content, author } = req.body;
    try {
        const [result] = await db.query("UPDATE comments SET content = ?, author = ? WHERE id = ?", [content, author, id]);
        if (result.affectedRows === 0) {
            res.status(404).json({ message: "Comment not found" });
            return;
        }
        res.json({ id, content, author });
    }
    catch (error) {
        const message = error instanceof Error ? error.message : "Unknown error";
        res.status(500).json({ error: message });
    }
};
// DELETE COMMENT
export const deleteComment = async (req, res) => {
    const id = req.params.id;
    try {
        const [result] = await db.query("DELETE FROM comments WHERE id = ?", [id]);
        if (result.affectedRows === 0) {
            res.status(404).json({ message: "Comment not found" });
            return;
        }
        res.json({ message: "Comment deleted" });
    }
    catch (error) {
        const message = error instanceof Error ? error.message : "Unknown error";
        res.status(500).json({ error: message });
    }
};
