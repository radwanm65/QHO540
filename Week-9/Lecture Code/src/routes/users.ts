import { Router, Request, Response } from "express";

const router = Router();

// GET /users/all
router.get("/all", (req: Request, res: Response) => {
  res.json([
    {
      id: 1,
      name: "John Smith",
      email: "john@example.com",
    },
    {
      id: 2,
      name: "Sarah Jones",
      email: "sarah@example.com",
    },
  ]);
});

// GET /users/:id
router.get("/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);

  res.json({
    id,
    name: "John Smith",
    email: "john@example.com",
  });
});

// POST /users
router.post("/", (req: Request, res: Response) => {
  const { name, email } = req.body;

  res.status(201).json({
    message: "User created successfully",
    user: {
      id: 3,
      name,
      email,
    },
  });
});

// DELETE /users/:id
router.delete("/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);

  res.json({
    message: `User ${id} deleted successfully`,
  });
});

export default router;
