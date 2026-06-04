import db from "../config/db.js";
// GET ALL POSTS
export const getAllPosts = async (req, res) => {
    const search = req.query.search;
    const sort = req.query.sort;
    let query = "SELECT * FROM posts";
    const params = [];
    if (search) {
        query += " WHERE title LIKE ? OR content LIKE ? OR author LIKE ?";
        params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }
    if (sort === "asc") {
        query += " ORDER BY title ASC";
    }
    else if (sort === "desc") {
        query += " ORDER BY title DESC";
    }
    try {
        const [rows] = await db.query(query, params);
        res.json(rows);
    }
    catch (error) {
        const message = error instanceof Error ? error.message : "Unknown error";
        res.status(500).json({ error: message });
    }
};
// GET ONE POST med comments
export const getPost = async (req, res) => {
    const id = req.params.id;
    try {
        const [postRows] = await db.query("SELECT * FROM posts WHERE id = ?", [id]);
        if (postRows.length === 0) {
            res.status(404).json({ message: "Post not found" });
            return;
        }
        const [commentRows] = await db.query("SELECT * FROM comments WHERE post_id = ?", [id]);
        const post = {
            ...postRows[0],
            comments: commentRows
        };
        res.json(post);
    }
    catch (error) {
        const message = error instanceof Error ? error.message : "Unknown error";
        res.status(500).json({ error: message });
    }
};
// CREATE POST
export const createPost = async (req, res) => {
    const { title, content, author } = req.body;
    try {
        const [result] = await db.query("INSERT INTO posts (title, content, author) VALUES (?, ?, ?)", [title, content, author]);
        res.status(201).json({ id: result.insertId, title, content, author });
    }
    catch (error) {
        const message = error instanceof Error ? error.message : "Unknown error";
        res.status(500).json({ error: message });
    }
};
// UPDATE POST
export const updatePost = async (req, res) => {
    const id = req.params.id;
    const { title, content, author } = req.body;
    try {
        const [result] = await db.query("UPDATE posts SET title = ?, content = ?, author = ? WHERE id = ?", [title, content, author, id]);
        if (result.affectedRows === 0) {
            res.status(404).json({ message: "Post not found" });
            return;
        }
        res.json({ id, title, content, author });
    }
    catch (error) {
        const message = error instanceof Error ? error.message : "Unknown error";
        res.status(500).json({ error: message });
    }
};
// DELETE POST
export const deletePost = async (req, res) => {
    const id = req.params.id;
    try {
        const [result] = await db.query("DELETE FROM posts WHERE id = ?", [id]);
        if (result.affectedRows === 0) {
            res.status(404).json({ message: "Post not found" });
            return;
        }
        res.json({ message: "Post deleted" });
    }
    catch (error) {
        const message = error instanceof Error ? error.message : "Unknown error";
        res.status(500).json({ error: message });
    }
};
