import { useState } from "react";
import { useNavigate } from "react-router-dom";

const tabs = [
  { label: "Token Digital", icon: "▤" },
  { label: "Retiro sin Tarjeta", icon: "▣" },
  { label: "CVV Digital", icon: "▱" },
  { label: "CoDi®", icon: "CoDi" },
];

const LoginScreenBancoppel=()=>{
    const [showLogin, setShowLogin] = useState(false);
      const [password, setPassword] = useState("");
      const [showPassword, setShowPassword] = useState(false);
      const [message, setMessage] = useState("");
      const navigate = useNavigate();

      function handleLogin(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
    
        if (!password.trim()) {
          setMessage("Ingresa tu contraseña para continuar.");
          return;
        }
    
        setMessage("Inicio de sesión simulado correctamente.");
      }
    
    return(
         <main className="phone">
  

      <section className="app-screen">
        <header className="top-header">
          <div className="brand">
            <span className="brand-dots">
              <i />
              <i />
              <i />
            </span>
            <span>BanCoppel</span>
          </div>

          <button className="menu-button" aria-label="Menú">
            <span />
            <span />
            <span />
          </button>
        </header>

        <section className="welcome">
          <div>

            <h1
              style={{marginInline:'auto',width:'fit-content'}}
            >¡Buenos días!</h1>

            <p className="customer-name">ANGEL ORTEGA</p>
          </div>

          <div className="profile-symbol">
            <svg viewBox="0 0 100 100">
              <path d="M17 25V15h10M73 15h10v10M17 75V85h10M73 85h10V75" />
              <path d="M50 19c-11 0-19 9-19 21 0 8 4 14 10 18v8c0 5-4 8-11 10-9 3-14 7-14 13h68c0-6-5-10-14-13-7-2-11-5-11-10v-8c6-4 10-10 10-18 0-12-8-21-19-21Z" />
              <path d="M22 42h56" />
            </svg>
          </div>

          <button
            className="password-button"
          onClick={() => navigate("/home")}
          >
            Ingresa con tu contraseña
          </button>
        </section>
           <div
            style={{width:'90%',display:'flex',justifyContent:'center',alignItems:'center',height:'20%'}}
           >
            <section className="promotion">
          <div className="promo-person">
            <div className="person-head" />
            <div className="person-body">
              <span className="credit-card">✦</span>
            </div>
          </div>

          <div className="promo-copy">
            <strong>Solicita tu tarjeta de crédito</strong>

            <p>
              Disfruta de compras a Meses Sin Intereses y promociones especiales.
            </p>

            <button onClick={() => setMessage("Promoción de demostración.")}>
              Solicitar
            </button>
          </div>
        </section>
            </div> 
        

        <nav className="bottom-nav">
          {tabs.map((tab) => (
            <button
              className="nav-item"
              key={tab.label}
              onClick={() => setMessage(`${tab.label}: opción de demostración.`)}
            >
              <span className={tab.label === "CoDi®" ? "nav-codi" : "nav-icon"}>
                {tab.icon}
              </span>

              <span>{tab.label}</span>
            </button>
          ))}
        </nav>

        {message && !showLogin && (
          <div className="toast">
            <span>{message}</span>
            <button onClick={() => setMessage("")}>×</button>
          </div>
        )}
      </section>

      {showLogin && (
        <div
          className="modal-backdrop"
          onClick={() => setShowLogin(false)}
        >
          <section
            className="login-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-modal"
              onClick={() => setShowLogin(false)}
            >
              ×
            </button>

            <div className="modal-brand">BanCoppel</div>

            <h2>Ingresa tu contraseña</h2>

            <p className="modal-subtitle">
              Hola, ANGEL ORTEGA
            </p>

            <form onSubmit={handleLogin}>
              <label htmlFor="password">Contraseña</label>

              <div className="password-field">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setMessage("");
                  }}
                  placeholder="Escribe tu contraseña"
                  autoComplete="off"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Ocultar" : "Mostrar"}
                </button>
              </div>

              {message && (
                <p className="form-message">{message}</p>
              )}

              <button className="submit-button" type="submit">
                Continuar
              </button>
            </form>

            <button
              className="forgot-button"
              onClick={() => setMessage("Recuperación de demostración.")}
            >
              ¿Olvidaste tu contraseña?
            </button>

            <p className="security-note">
              Simulación de interfaz. No ingreses credenciales bancarias reales.
            </p>
          </section>
        </div>
      )}
    </main>
    )
}

export default LoginScreenBancoppel