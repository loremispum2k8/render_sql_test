const express = require('express')
const app = express()

const {Pool} = require('pg')
const pool = new Pool({
    connectionString: "postgresql://react_sql_user:kjzG5IKT9N5pcU2aAUVTgnn9YwJagkhQ@dpg-d5il9per433s73cfjsi0-a/react_sql",
    ssl: false,
})

app.get('/',async (req,res)=>{
    const {rows} = await pool.query('Select * FROM usernames')
    res.json(rows)
})

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));