import express from "express";
import mysql from "mysql";
import cors from "cors";

const app = express();
const PORT = 3001;


app.use(cors());
app.use(express.json());


const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "registro_estudiantes", 
});


db.connect((err) => {
  if (err) {
    console.error("Error al conectar a la base de datos:", err);
    return;
  }
  console.log("Conectado a la base de datos MySQL.");
});


const createTableQuery = `
  CREATE TABLE IF NOT EXISTS estudiantes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    materia VARCHAR(100) NOT NULL,
    nota_1p DECIMAL(4,2) NOT NULL,
    nota_2p DECIMAL(4,2) NOT NULL,
    promedio DECIMAL(4,2) GENERATED ALWAYS AS ((nota_1p + nota_2p) / 2) STORED
  )
`;

db.query(createTableQuery, (err) => {
  if (err) {
    console.error("Error al crear la tabla:", err);
  } else {
    console.log("Tabla de estudiantes creada o verificada.");
  }
});


app.get("/estudiantes", (req, res) => {
  const sql = "SELECT * FROM estudiantes ORDER BY id DESC";
  db.query(sql, (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});


app.post("/estudiantes", (req, res) => {
  const { nombre, apellido, materia, nota_1p, nota_2p } = req.body;
  
  
  if (!nombre || !apellido || !materia || nota_1p === undefined || nota_2p === undefined) {
    return res.status(400).json({ error: "Todos los campos son requeridos" });
  }
  
  if (nota_1p < 0 || nota_1p > 20 || nota_2p < 0 || nota_2p > 20) {
    return res.status(400).json({ error: "Las notas deben estar entre 0 y 20" });
  }

  const sql = "INSERT INTO estudiantes (nombre, apellido, materia, nota_1p, nota_2p) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [nombre, apellido, materia, nota_1p, nota_2p], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ 
      message: "Estudiante registrado con éxito.",
      id: result.insertId 
    });
  });
});


app.get("/estudiantes/:id", (req, res) => {
  const { id } = req.params;
  const sql = "SELECT * FROM estudiantes WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).send(err);
    if (result.length === 0) return res.status(404).json({ error: "Estudiante no encontrado" });
    res.json(result[0]);
  });
});


app.put("/estudiantes/:id", (req, res) => {
  const { id } = req.params;
  const { nombre, apellido, materia, nota_1p, nota_2p } = req.body;
  
  
  if (!nombre || !apellido || !materia || nota_1p === undefined || nota_2p === undefined) {
    return res.status(400).json({ error: "Todos los campos son requeridos" });
  }
  
  if (nota_1p < 0 || nota_1p > 20 || nota_2p < 0 || nota_2p > 20) {
    return res.status(400).json({ error: "Las notas deben estar entre 0 y 20" });
  }

  const sql = "UPDATE estudiantes SET nombre = ?, apellido = ?, materia = ?, nota_1p = ?, nota_2p = ? WHERE id = ?";
  db.query(sql, [nombre, apellido, materia, nota_1p, nota_2p, id], (err, result) => {
    if (err) return res.status(500).send(err);
    if (result.affectedRows === 0) return res.status(404).json({ error: "Estudiante no encontrado" });
    res.json({ message: "Estudiante actualizado correctamente." });
  });
});


app.delete("/estudiantes/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM estudiantes WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error al eliminar:", err);
      return res.status(500).send("Error al eliminar el estudiante.");
    }
    if (result.affectedRows === 0) return res.status(404).json({ error: "Estudiante no encontrado" });
    res.json({ message: "Estudiante eliminado correctamente." });
  });
});

app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});
