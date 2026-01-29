const express = require("express");
const {dbconn} = require("./dbconn");

const app = express();
app.use(express.json());

app.get("/empread", async (req, res) => {
  let mydb = await dbconn();
  let empcollecion =mydb.collection("employeetable");
  let emparr = await empcollecion.find({}).toArray();
  console.log(emparr);
  res.send(emparr);
});

app.post("/empcreate", async (req, res) => {
    let mydb = await dbconn();
    let empcollecion =mydb.collection("employeetable");

    const result = await empcollecion.insertOne(req.body);

    res.send({
      message: "Employee data created",
      insertedId: result.insertedId
    })
});

const port = 3004;
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
