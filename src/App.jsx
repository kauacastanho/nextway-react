import nextway from './assets/nextway.png'

import './App.css'

function App() {
    return (
        <main className="container">

            <section className="login-card">

                <div className="hero">
                    <img
                        src={nextway}
                        className="base"
                        alt="Next Way"
                    />
                </div>

                <div className="title-area">
                    <h1>Next Way</h1>
                    <p>Faça login para continuar</p>
                </div>

                <div className="input-box">
                    <label>CPF</label>

                    <input
                        type="cpf"
                        placeholder="Digite seu CPF"
                    />
                </div>

                <div className="input-box">
                    <label>Senha</label>

                    <input
                        type="password"
                        placeholder="Digite sua senha"
                    />
                </div>

                <div className="forgot-password">
                    <a href="#">Esqueceu sua senha?</a>
                </div>

                <button
                    type="button"
                    className="entrar"
                >
                    Entrar
                </button>

            </section>

        </main>
    )
}

export default App