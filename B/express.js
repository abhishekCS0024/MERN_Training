import express from "express";
import axios from "axios";
import cors from "cors";

const app1 = express();
const PORT = 3000;

app1.use(cors());
// Route
app1.get("/", async (request, response) => {
    try {
        // fetch data using axios
        const data = await axios.get("https://fakestoreapi.com/products");

        // axios stores response inside .data
        const ofdata = data.data;

        // send back to client
        response.json(ofdata);
    } catch (error) {
        response.status(500).json({ error: error.message });
    }
});

// Start server
app1.listen(PORT)