// src/App.jsx
import './App.css'
import './TarjetaGamer.css'

import TarjetaGamer from './TarjetaGamer'

export default function App() {
	return (
		<div>
			<h1 style={{textAlign: 'center'}}>Nuestro Equipo / Tarjetas</h1>
			<div style={{display: 'flex', justifyContent: 'center', padding: 16}}>
				<TarjetaGamer />
			</div>
		</div>
	)
}