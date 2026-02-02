
const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(express.json());

const file = "students.json";

function readData() {
    if (!fs.existsSync(file)) fs.writeFileSync(file, "[]");
    return JSON.parse(fs.readFileSync(file));
}

function writeData(data) {
    fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

app.post("/students", (req, res) => {
    const data = readData();
    data.push(req.body);
    writeData(data);
    res.status(201).json({ msg: "Student added" });
});

app.get("/students", (req, res) => {
    res.status(200).json(readData());
});

app.put("/students/:id", (req, res) => {
    let data = readData();
    const i = data.findIndex(x => x.id == req.params.id);
    if (i == -1) return res.status(404).json({ msg: "Not found" });
    data[i] = req.body;
    writeData(data);
    res.status(200).json({ msg: "Updated" });
});

app.delete("/students/:id", (req, res) => {
    let data = readData();
    const n = data.filter(x => x.id != req.params.id);
    writeData(n);
    res.status(200).json({ msg: "Deleted" });
});

app.listen(PORT, () => console.log("Server running on 3000"));