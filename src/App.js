import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import axios from "axios";
import Swal from "sweetalert2";


function Navigation() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <Link className="navbar-brand" to="/">
          <strong>ESPE - Gestión de Estudiantes</strong>
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">Inicio</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/registro">Registro de Estudiantes</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/gestion">Gestión de Estudiantes</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

// Página de Inicio
function HomePage() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 text-center">
          <h1 className="display-4 text-primary mb-4">Bienvenido a la ESPE</h1>
          <div className="card shadow-lg">
            <div className="card-body p-5">

              <h2 className="card-title text-primary">Universidad de las Fuerzas Armadas espe</h2>
              <p className="card-text lead">
                Sistema de Gestión Académica para el registro y seguimiento de estudiantes y sus calificaciones.
              </p>
              <div className="row mt-4">
                <div className="col-md-4">
                  <div className="card border-primary">
                    <div className="card-body">
                      <h5 className="card-title text-primary">Registro</h5>
                      <p className="card-text">Agregar nuevos estudiantes con sus notas</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card border-success">
                    <div className="card-body">
                      <h5 className="card-title text-success">Gestión</h5>
                      <p className="card-text">Administrar información de estudiantes</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card border-info">
                    <div className="card-body">
                      <h5 className="card-title text-info">Reportes</h5>
                      <p className="card-text">Visualizar promedios y estadísticas</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Componente de Registro de Estudiantes
function StudentRegistration() {
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    materia: '',
    nota_1p: '',
    nota_2p: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validaciones
    if (!formData.nombre || !formData.apellido || !formData.materia || 
        formData.nota_1p === '' || formData.nota_2p === '') {
      Swal.fire({
        icon: "error",
        title: "Campos incompletos",
        text: "Por favor complete todos los campos.",
        confirmButtonColor: "#d33",
      });
      return;
    }

    const nota1 = parseFloat(formData.nota_1p);
    const nota2 = parseFloat(formData.nota_2p);

    if (nota1 < 0 || nota1 > 20 || nota2 < 0 || nota2 > 20) {
      Swal.fire({
        icon: "error",
        title: "Notas inválidas",
        text: "Las notas deben estar entre 0 y 20.",
        confirmButtonColor: "#d33",
      });
      return;
    }

    try {
      const response = await axios.post("http://localhost:3001/estudiantes", formData);
      
      Swal.fire({
        icon: "success",
        title: "¡Registro exitoso!",
        text: "El estudiante ha sido registrado correctamente.",
        confirmButtonColor: "#3085d6",
      });
      
      // Limpiar formulario
      setFormData({
        nombre: '',
        apellido: '',
        materia: '',
        nota_1p: '',
        nota_2p: ''
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.response?.data?.error || "Hubo un error al registrar el estudiante.",
        confirmButtonColor: "#d33",
      });
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow-lg">
            <div className="card-header bg-primary text-white">
              <h3 className="card-title mb-0">Registro de Estudiantes</h3>
            </div>
            <div className="card-body p-4">
              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-bold">Nombre:</label>
                    <input
                      type="text"
                      className="form-control"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-bold">Apellido:</label>
                    <input
                      type="text"
                      className="form-control"
                      name="apellido"
                      value={formData.apellido}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                
                <div className="mb-3">
                  <label className="form-label fw-bold">Materia:</label>
                  <input
                    type="text"
                    className="form-control"
                    name="materia"
                    value={formData.materia}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-bold">Nota Primer Parcial:</label>
                    <input
                      type="number"
                      className="form-control"
                      name="nota_1p"
                      value={formData.nota_1p}
                      onChange={handleChange}
                      min="0"
                      max="20"
                      step="0.01"
                      required
                    />
                    <div className="form-text">Valor entre 0 y 20</div>
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-bold">Nota Segundo Parcial:</label>
                    <input
                      type="number"
                      className="form-control"
                      name="nota_2p"
                      value={formData.nota_2p}
                      onChange={handleChange}
                      min="0"
                      max="20"
                      step="0.01"
                      required
                    />
                    <div className="form-text">Valor entre 0 y 20</div>
                  </div>
                </div>
                
                <div className="mb-3">
                  <label className="form-label fw-bold">Promedio Calculado:</label>
                  <input
                    type="text"
                    className="form-control bg-light"
                    value={
                      formData.nota_1p && formData.nota_2p 
                        ? ((parseFloat(formData.nota_1p) + parseFloat(formData.nota_2p)) / 2).toFixed(2)
                        : 'Se calculará automáticamente'
                    }
                    readOnly
                  />
                </div>
                
                <div className="d-grid">
                  <button type="submit" className="btn btn-primary btn-lg">
                    Registrar Estudiante
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Componente de Gestión de Estudiantes
function StudentManagement() {
  const [estudiantes, setEstudiantes] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [editForm, setEditForm] = useState({
    nombre: '',
    apellido: '',
    materia: '',
    nota_1p: '',
    nota_2p: ''
  });

  useEffect(() => {
    fetchEstudiantes();
  }, []);

  const fetchEstudiantes = async () => {
    try {
      const response = await axios.get("http://localhost:3001/estudiantes");
      setEstudiantes(response.data);
    } catch (error) {
      console.error("Error fetching estudiantes:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No se pudieron cargar los estudiantes.",
        confirmButtonColor: "#d33",
      });
    }
  };

  const handleEdit = (estudiante) => {
    setEditingStudent(estudiante);
    setEditForm({
      nombre: estudiante.nombre,
      apellido: estudiante.apellido,
      materia: estudiante.materia,
      nota_1p: estudiante.nota_1p,
      nota_2p: estudiante.nota_2p
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    
    try {
      await axios.put(`http://localhost:3001/estudiantes/${editingStudent.id}`, editForm);
      
      Swal.fire({
        icon: "success",
        title: "¡Actualización exitosa!",
        text: "El estudiante ha sido actualizado correctamente.",
        confirmButtonColor: "#3085d6",
      });
      
      setEditingStudent(null);
      setEditForm({
        nombre: '',
        apellido: '',
        materia: '',
        nota_1p: '',
        nota_2p: ''
      });
      fetchEstudiantes();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.response?.data?.error || "Hubo un error al actualizar el estudiante.",
        confirmButtonColor: "#d33",
      });
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: '¿Estás seguro?',
      text: "¡No podrás revertir esta acción!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(`http://localhost:3001/estudiantes/${id}`);
        
        Swal.fire({
          icon: "success",
          title: "¡Eliminado!",
          text: "El estudiante ha sido eliminado correctamente.",
          confirmButtonColor: "#3085d6",
        });
        
        fetchEstudiantes();
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Hubo un problema al eliminar el estudiante.",
          confirmButtonColor: "#d33",
        });
      }
    }
  };

  const cancelEdit = () => {
    setEditingStudent(null);
    setEditForm({
      nombre: '',
      apellido: '',
      materia: '',
      nota_1p: '',
      nota_2p: ''
    });
  };

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-12">
          <div className="card shadow-lg">
            <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">
              <h3 className="card-title mb-0">Gestión de Estudiantes</h3>
              <span className="badge bg-light text-dark fs-6">
                Total: {estudiantes.length} estudiantes
              </span>
            </div>
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead className="table-dark">
                    <tr>
                      <th>ID</th>
                      <th>Nombre</th>
                      <th>Apellido</th>
                      <th>Materia</th>
                      <th>1er Parcial</th>
                      <th>2do Parcial</th>
                      <th>Promedio</th>
                      <th>Estado</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {estudiantes.map((estudiante) => (
                      <tr key={estudiante.id}>
                        <td>{estudiante.id}</td>
                        <td>{estudiante.nombre}</td>
                        <td>{estudiante.apellido}</td>
                        <td>{estudiante.materia}</td>
                        <td>{estudiante.nota_1p}</td>
                        <td>{estudiante.nota_2p}</td>
                        <td>
                          <span className={`badge ${
                            estudiante.promedio >= 14 ? 'bg-success' : 
                            estudiante.promedio >= 10 ? 'bg-warning' : 'bg-danger'
                          }`}>
                            {estudiante.promedio}
                          </span>
                        </td>
                        <td>
                          <span className={`badge ${
                            estudiante.promedio >= 14 ? 'bg-success' : 
                            estudiante.promedio >= 10 ? 'bg-warning' : 'bg-danger'
                          }`}>
                            {estudiante.promedio >= 14 ? 'Aprobado' : 
                             estudiante.promedio >= 10 ? 'Supletorio' : 'Reprobado'}
                          </span>
                        </td>
                        <td>
                          <div className="btn-group" role="group">
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              onClick={() => handleEdit(estudiante)}
                            >
                              <i className="bi bi-pencil"></i> Editar
                            </button>
                            <button
                              type="button"
                              className="btn btn-danger btn-sm"
                              onClick={() => handleDelete(estudiante.id)}
                            >
                              <i className="bi bi-trash"></i> Eliminar
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {estudiantes.length === 0 && (
                <div className="text-center py-5">
                  <h5 className="text-muted">No hay estudiantes registrados</h5>
                  <p className="text-muted">Registra el primer estudiante para comenzar</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal de Edición */}
      {editingStudent && (
        <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title">Editar Estudiante</h5>
                <button type="button" className="btn-close btn-close-white" onClick={cancelEdit}></button>
              </div>
              <form onSubmit={handleUpdate}>
                <div className="modal-body">
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-bold">Nombre:</label>
                      <input
                        type="text"
                        className="form-control"
                        name="nombre"
                        value={editForm.nombre}
                        onChange={(e) => setEditForm({...editForm, nombre: e.target.value})}
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-bold">Apellido:</label>
                      <input
                        type="text"
                        className="form-control"
                        name="apellido"
                        value={editForm.apellido}
                        onChange={(e) => setEditForm({...editForm, apellido: e.target.value})}
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <label className="form-label fw-bold">Materia:</label>
                    <input
                      type="text"
                      className="form-control"
                      name="materia"
                      value={editForm.materia}
                      onChange={(e) => setEditForm({...editForm, materia: e.target.value})}
                      required
                    />
                  </div>
                  
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-bold">Nota Primer Parcial:</label>
                      <input
                        type="number"
                        className="form-control"
                        name="nota_1p"
                        value={editForm.nota_1p}
                        onChange={(e) => setEditForm({...editForm, nota_1p: e.target.value})}
                        min="0"
                        max="20"
                        step="0.01"
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-bold">Nota Segundo Parcial:</label>
                      <input
                        type="number"
                        className="form-control"
                        name="nota_2p"
                        value={editForm.nota_2p}
                        onChange={(e) => setEditForm({...editForm, nota_2p: e.target.value})}
                        min="0"
                        max="20"
                        step="0.01"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <label className="form-label fw-bold">Promedio Calculado:</label>
                    <input
                      type="text"
                      className="form-control bg-light"
                      value={
                        editForm.nota_1p && editForm.nota_2p 
                          ? ((parseFloat(editForm.nota_1p) + parseFloat(editForm.nota_2p)) / 2).toFixed(2)
                          : 'Se calculará automáticamente'
                      }
                      readOnly
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={cancelEdit}>
                    Cancelar
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Actualizar
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Componente principal App
function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/registro" element={<StudentRegistration />} />
          <Route path="/gestion" element={<StudentManagement />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;