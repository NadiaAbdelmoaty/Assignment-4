const express = require("express");
const { resolve } = require("node:path");
const path = resolve("./users.json");
const fs = require("node:fs");
const { json } = require("node:stream/consumers");
const port = 3000;
const app = express();
app.use(express.json());
// -------------------------- [1]--------------------------

app.post("/user", (req, res, next) => {
  const oldUsers = JSON.parse(fs.readFileSync(path, "utf-8"));

  const { id, name, pass, email, age } = req.body;

  const exesting = oldUsers.find((user) => {
    return user.email == { id, name, pass, email, age }.email;
  });
  if (exesting) {
    return res.status(404).json({ message: "you are here already" });
  } else {
    oldUsers.push({ id, name, pass, email, age });
    fs.writeFileSync(path, JSON.stringify(oldUsers));
    res.status(201).json({ user: oldUsers });
  }
});
// -------------------------- [2]--------------------------
app.patch("/user/:id", (req, res, next) => {
  const oldUsers = JSON.parse(fs.readFileSync(path, "utf-8"));

  const exesting = oldUsers.find((user) => {
    return user.id == req.params.id;
  });
  if (exesting) {
    exesting.age = req.body.age;
    fs.writeFileSync(path, JSON.stringify(oldUsers));
    return res.status(202).json({ message: "age edeted" });
  } else {
    return res.status(404).json({ message: "you are not a user" });
  }
});
// -------------------------- [3]--------------------------

app.delete("/user{/:id}", (req, res, next) => {

  try {
    const oldUsers = JSON.parse(fs.readFileSync(path, "utf-8"));
    const userId = req.params.id || req.body.id;
    let index = oldUsers.findIndex((user) => {
      return user.id == userId;
    });
    if (index !== -1) {
      oldUsers.splice(index, 1);
      fs.writeFileSync(path, JSON.stringify(oldUsers));
      res.status(201).json({ message: "done", oldUsers });
    }
    else {
      return res.status(404).json({ message: "you are not a user" });
    }
  } catch (error) {
    return res.status(404).json({ message: "Id is Required" });
  }
});
// -------------------------- [4]--------------------------
// get user by name
app.get("/user/getByName", (req, res, next) => {
  const oldUsers = JSON.parse(fs.readFileSync(path, "utf-8"));
  const userName = req.query.name;
  const exists = oldUsers.find((user) => {
    return user.name == userName;
  });
  if (exists) {
    return res.status(201).json({ exists });
  } else {
    return res.status(404).json({ message: "you are not a user" });
  }
});
// -------------------------- [5]--------------------------
// get all yousers
app.get("/user", (req, res, next) => {
  const oldUsers = JSON.parse(fs.readFileSync(path, "utf-8"));
  return res.status(201).json({ oldUsers });
});
// -------------------------- [6]--------------------------
// minimum age 
app.get("/user/filter", (req, res, next) => {
  const oldUsers = JSON.parse(fs.readFileSync(path, "utf-8"));
  let minAge = Number(req.query.minage);
  if (!minAge) {
    return res.status(404).json({ message: "age is Required" });
  }
  const filteredUsers = oldUsers.filter((user) => {
    return user.age < minAge;
  });
  return res.status(201).json({ filteredUsers });
});
// -------------------------- [7]--------------------------
// get user by id
app.get("/user/:id", (req, res, next) => {
  const oldUsers = JSON.parse(fs.readFileSync(path, "utf-8"));
  const userId = req.params.id;
  const exesting = oldUsers.find((user) => {
    return user.id == userId;
  });
  if (!exesting) {
    return res.status(404).json({ message: "you are not a user" });
  }
  return res.status(201).json({ exesting });
});

app.use((req,res,next)=>{
res.status(404).json({message:"page not found"})
})

app.listen(port, () => {
  console.log("hi from server");
});
