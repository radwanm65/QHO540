import db from "../database/db.js";

export interface Student {
  id?: number;
  name: string;
  email: string;
  course: string;
}
export class StudentDAO {
  // CREATE
  create(student: Student): Student {
    const stmt = db.prepare(`
            INSERT INTO students (name, email, course)
            VALUES (?, ?, ?)
        `);

    const result = stmt.run(student.name, student.email, student.course);
    return {
      id: Number(result.lastInsertRowid),
      name: student.name,
      email: student.email,
      course: student.course,
    };
  }

  // READ - all students
  findAll(): Student[] {
    const stmt = db.prepare(`
            SELECT id, name, email, course
            FROM students
            ORDER BY id
        `);
    return stmt.all() as Student[];
  }

  // READ - one student
  findById(id: number): Student | undefined {
    const stmt = db.prepare(`
            SELECT id, name, email, course
            FROM students
            WHERE id = ?
        `);

    return stmt.get(id) as Student | undefined;
  }

  // UPDATE
  update(id: number, student: Student): boolean {
    const stmt = db.prepare(`
            UPDATE students
            SET name = ?,
                email = ?,
                course = ?
            WHERE id = ?
        `);

    const result = stmt.run(student.name, student.email, student.course, id);

    return result.changes > 0;
  }

  // DELETE
  delete(id: number): boolean {
    const stmt = db.prepare(`
            DELETE FROM students
            WHERE id = ?
        `);
    const result = stmt.run(id);
    return result.changes > 0;
  }
}

export default new StudentDAO();
