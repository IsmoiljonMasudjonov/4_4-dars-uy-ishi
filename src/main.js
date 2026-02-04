import express from "express";
import { config } from "dotenv";
config();

import { getData, addData } from "./utils/file-manage.js";

const app = express();
const PORT = Number(process.env.PORT);

app.use(express.json());

const students = await getData();

app.get("/students", async (_req, res) => {
    return res.status(200).json(students);
});

app.get("/students/:id", async (req, res) => {
    const id = Number(req.params.id);
    const student = students.find(el => el.id === id);
    if (!student){
        return res.status(404).json({message: "Student not found"});
    }
    return res.status(200).json(student);
});

app.post("/students", async (req, res) => {
    const id = students.length ? students.at(-1).id + 1 : 1;
    const newStudent = {id, ...req.body};
    students.push(newStudent);
    await addData(students);
    return res.status(201).json(newStudent);
});

app.patch("/students/:id", async (req, res) => {
    const id = Number(req.params.id);
    const index = students.findIndex(el => el.id === id);
    if (index === -1){
        return res.status(404).json({message: "Student not found"});
    }
    students[index] = {id, ...req.body};
    await addData(students);
    return res.status(200).json(students[index]);
});

app.delete("/students/:id", async (req, res) => {
    const id = Number(req.params.id);
    const index = students.findIndex(el => el.id === id);
    if (index === -1){
        return res.status(404).json({message: "Student not found"});
    }

    students.splice(index, 1);
    await addData(students);
    return res.status(200).json({});
});

app.listen(PORT, ()=>console.log("Server running on port", PORT));