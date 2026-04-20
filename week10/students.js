const router = require("express").Router();
let students = [];
let nextId = 1;

router.post("/", (req, res) => {
    const s = { id: nextId++, name: req.body.name, age: req.body.age };
    students.push(s);
    res.json(s);
});

router.get("/", (req, res) => res.json(students));

router.get("/:id", (req, res) => {
    const s = students.find(s => s.id == req.params.id);
    s ? res.json(s) : res.status(404).json({ message: "Not found" });
});

router.put("/:id", (req, res) => {
    const s = students.find(s => s.id == req.params.id);
    if (!s) return res.status(404).json({ message: "Not found" });
    if (req.body.name) s.name = req.body.name;
    if (req.body.age)  s.age  = req.body.age;
    res.json(s);
});

router.delete("/:id", (req, res) => {
    students = students.filter(s => s.id != req.params.id);
    res.json({ message: "Deleted" });
});

module.exports = router;

//node server.js
//http://localhost:3000/students

