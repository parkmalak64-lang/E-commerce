import mongoose from "mongoose";

//collection string form mongoo

export const dbconnection = mongoose.connect("mongodb://localhost:27017/Backend")
  .then(() => {
    console.log("db connection successful");
  })
  .catch((err) => console.log("DB error:", err));