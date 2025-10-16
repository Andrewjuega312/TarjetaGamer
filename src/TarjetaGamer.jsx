import "./TarjetaGamer.css";

export default function TarjetaGamer() {
  return (
    <div className="tarjeta-fondo">
      {/* Fondo con partículas */}
      <div className="particulas">
        {[...Array(25)].map((_, i) => (
          <span key={i} className="punto"></span>
        ))}
      </div>

      <div className="tarjeta">
        <div className="tarjeta-brillo"></div>

        <div className="tarjeta-contenido">
          <div className="tarjeta-top">
            {/* Avatar con resplandor */}
            <div className="avatar">
              <div className="resplandor"></div>
              <img
                src="https://static.wikia.nocookie.net/clashroyale/images/7/7b/MiniPEKKACard.png/revision/latest/thumbnail/width/360/height/450?cb=20250908165647"
                alt="Mini P.E.K.K.A"
              />
            </div>

            <div className="info">
              <div className="nombre">
                Andrewjuega312 <span className="tag">#ING</span>
              </div>
              <div className="rol">Asesino • Nivel 56</div>
              <div className="badges">
                <span className="badge">Clan: Ingenieros</span>
                <span className="badge">Copas: 9,855</span>
              </div>

              <div className="xp">
                <div className="xp-barra">
                  <div className="xp-llenado"></div>
                </div>
                <div className="xp-texto">
                  <span>117,953 XP</span>
                  <span>Faltan 57,047 para subir</span>
                </div>
              </div>
            </div>
          </div>

          <div className="stats">
            <div className="stat">
              <div className="num">4,250</div>
              <div className="lbl">Batallas Ganadas</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}