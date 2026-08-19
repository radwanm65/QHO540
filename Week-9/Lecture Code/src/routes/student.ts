import { Router, Request, Response } from "express";
import studentDAO from "../dao/StudentDAO.js";

const router = Router();

// GET /students
router.get("/", (req: Request, res: Response) => {
  try {
    const students = studentDAO.findAll();
    res.json(students);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Unable to retrieve students",
    });
  }
});

// GET /students/:id
router.get("/:id", (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const student = studentDAO.findById(id);
    if (!student) {
      res.status(404).json({
        error: "Student not found",
      });
      return;
    }

    res.json(student);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Unable to retrieve student",
    });
  }
});

// POST /students/create
router.post("/create", (req: Request, res: Response) => {
  try {
    const { name, email, course } = req.body;

    const student = studentDAO.create({
      name,
      email,
      course,
    });

    res.status(201).json(student);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Unable to create student",
    });
  }
});

// PUT /students/:id
router.put("/:id", (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    const { name, email, course } = req.body;

    const updated = studentDAO.update(id, {
      name,
      email,
      course,
    });

    if (!updated) {
      res.status(404).json({
        error: "Student not found",
      });
      return;
    }

    res.json({
      message: "Student updated successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Unable to update student",
    });
  }
});

// DELETE /students/:id
router.delete("/:id", (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    const deleted = studentDAO.delete(id);

    if (!deleted) {
      res.status(404).json({
        error: "Student not found",
      });
      return;
    }

    res.json({
      message: "Student deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Unable to delete student",
    });
  }
});

export default router;
