const express = require("express");
const { ObjectId } = require("mongodb");
const {dbconn} = require("./dbconn"); // make sure filename is correct

const app = express();
app.use(express.json());

/* =========================
   SERVER TEST
========================= */
app.get("/", (req, res) => {
  res.send("Server is running");
});

/* =========================
   CREATE EMPLOYEE
========================= */
app.post("/empcreate", async (req, res) => {
  try {
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).send("Employee data is required");
    }

    const db = await dbconn();
    const empcollection = db.collection("employeetable");

    const result = await empcollection.insertOne(req.body);

    res.status(201).send({
      message: "Employee created",
      insertedId: result.insertedId,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

/* =========================
   READ ALL EMPLOYEES
========================= */
app.get("/empread", async (req, res) => {
  try {
    const db = await dbconn();
    const empcollection = db.collection("employeetable");

    const employees = await empcollection.find({}).toArray();
    res.send(employees);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

/* =========================
   READ EMPLOYEE BY ID
========================= */
app.get("/empread/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).send("Invalid employee ID");
    }

    const db = await dbconn();
    const empcollection = db.collection("employeetable");

    const employee = await empcollection.findOne({
      _id: new ObjectId(id),
    });

    if (!employee) {
      return res.status(404).send("Employee not found");
    }

    res.send(employee);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

/* =========================
   UPDATE EMPLOYEE
========================= */
app.put("/empupdate/:id", async (req, res) => {
  try {
    const db = await dbconn();
    const empcollection = db.collection("employeetable");
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).send("Invalid employee ID");
    }

    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).send("Update data is required");
    }

    

    const result = await empcollection.updateOne(
      { _id: new ObjectId(id) },
      { $set: req.body }
    );

    if (result.matchedCount === 0) {
      return res.status(404).send("Employee not found");
    }

    res.send({
      message: "Employee updated",
      modifiedCount: result.modifiedCount,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

/* =========================
   DELETE EMPLOYEE
========================= */
app.delete("/empdelete/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).send("Invalid employee ID");
    }

    const db = await dbconn();
    const empcollection = db.collection("employeetable");

    const result = await empcollection.deleteOne({
      _id: new ObjectId(id),
    });

    if (result.deletedCount === 0) {
      return res.status(404).send("Employee not found");
    }

    res.send({
      message: "Employee deleted",
      deletedCount: result.deletedCount,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

/* =========================
   START SERVER
========================= */
const PORT = 3004;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

