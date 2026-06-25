import express from "express";
import cors from "cors";
import { createClient } from "@supabase/supabase-js";

const app = express();
app.use(cors());
app.use(express.json());

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

app.post("/search", async (req, res) => {

  const { query } = req.body;

  const { data } = await supabase
    .from("people")
    .select("*")
    .ilike("data->>nom", `%${query}%`)
    .limit(50);

  res.json(data);

});

app.listen(3000);