// src/components/Perfil.jsx
import React from 'react'
import './Perfil.css'

export default function Perfil({ nombre, rol, descripcion, imagen }) {
  return (
    <div className="perfil">
      <img src={imagen} alt={nombre} className="perfil-imagen" />
      <h3 className="perfil-nombre">{nombre}</h3>
      <p className="perfil-rol">{rol}</p>
      <p className="perfil-descripcion">{descripcion}</p>
    </div>
  )
}
