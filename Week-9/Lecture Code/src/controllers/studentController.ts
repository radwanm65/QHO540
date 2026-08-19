export default class StudentController {
    private db: any;

    constructor(db: any) {
        this.db = db;
    }

    // Method to find a student by ID
    public findStudentById(req: any, res: any) {
        const id = req.params.id;
        const stmt = this.db.prepare('SELECT * FROM students WHERE id = ?');
        const student = stmt.get(id);
        if (student) {
            res.json(student);
        } else {
            res.status(404).json({ error: 'Student not found' });
        }
    }

    // Method to find students by course
    public findStudentByCourse(req: any, res: any) {
        const course = req.params.course;
        const stmt = this.db.prepare('SELECT * FROM students WHERE course = ?');
        const students = stmt.all(course);
        res.json(students);
    }

    // Method to add a new student
    public addStudent(req: any, res: any) {
        const { name, email, course } = req.body;
        const stmt = this.db.prepare('INSERT INTO students (name, email, course) VALUES (?, ?, ?)');
        const info = stmt.run(name, email, course);
        res.status(201).json({ id: info.lastInsertRowid, name, email, course });
    }
};