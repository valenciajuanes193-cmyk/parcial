const { sql, getConnection } = require('../config/db');

// GET
const getEstudiantes = async (req, res) => {
    try {
        const pool = await getConnection(); 
        const result = await pool.request().query('SELECT * FROM Estudiantes');
        res.json(result.recordset);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

// POST 
const createEstudiante = async (req, res) => {
    
    const { nombre, edad, matricula, prioridad } = req.body;
    try {
        const pool = await getConnection();
        await pool.request()
            .input('nombre', sql.VarChar, nombre)
            .input('edad', sql.Int, edad)
            .input('matricula', sql.VarChar, matricula)
            .input('prioridad', sql.VarChar, prioridad) 
            .query('INSERT INTO Estudiantes (nombre, edad, matricula, prioridad) VALUES (@nombre, @edad, @matricula, @prioridad)');
        
        res.status(201).json({ message: 'Estudiante creado con éxito' });
    } catch (error) {
        res.status(500).send(error.message);
    }
};

// PUT 
const updateEstudiante = async (req, res) => {
    const { id } = req.params;
    
    const { nombre, edad, matricula, prioridad } = req.body;
    try {
        const pool = await getConnection();
        await pool.request()
            .input('id', sql.Int, id)
            .input('nombre', sql.VarChar, nombre)
            .input('edad', sql.Int, edad)
            .input('matricula', sql.VarChar, matricula)
            .input('prioridad', sql.VarChar, prioridad) 
            .query('UPDATE Estudiantes SET nombre = @nombre, edad = @edad, matricula = @matricula, prioridad = @prioridad WHERE id = @id'); // 👈 Modificamos el query
        
        res.json({ message: 'Estudiante actualizado con éxito' });
    } catch (error) {
        res.status(500).send(error.message);
    }
};

// DELETE 
const deleteEstudiante = async (req, res) => {
    const { id } = req.params;
    try {
        const pool = await getConnection();
        await pool.request()
            .input('id', sql.Int, id)
            .query('DELETE FROM Estudiantes WHERE id = @id');
        
        res.json({ message: 'Estudiante eliminado con éxito' });
    } catch (error) {
        res.status(500).send(error.message);
    }
};

module.exports = {
    getEstudiantes,
    createEstudiante,
    updateEstudiante,
    deleteEstudiante
};