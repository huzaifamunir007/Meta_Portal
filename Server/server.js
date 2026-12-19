/* export express & initialize*/
import express from "express";
import dbConfig from "./config/dbConnect.js";

const app = express();
const port = process.env.PORT || 8088;


/* 3.Show the default output*/
app.get("/api", (_req, res) => {
    res.send("API is up and running");
});


/* 4. pass routes into middleware */
import productR from "./routes/products.js";
app.use("/api/products",productR)





await dbConfig();

app.listen(port, () => {
    console.log(`Express server is running at http://localhost:${port}/api`);
});

