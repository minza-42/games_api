import type { Request, Response } from "express";
export declare const getAllComments: (req: Request, res: Response) => Promise<void>;
export declare const getCommentsByPost: (req: Request, res: Response) => Promise<void>;
export declare const createComment: (req: Request, res: Response) => Promise<void>;
export declare const updateComment: (req: Request, res: Response) => Promise<void>;
export declare const deleteComment: (req: Request, res: Response) => Promise<void>;
