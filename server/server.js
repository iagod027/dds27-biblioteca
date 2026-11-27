// IMPORTAÇÃO DO MÓDULO DO EXPRESS
const express = require("express");
const app = express();

// MÓDULO DO NODE PARA LIDAR COM CAMINHO DE ARQUIVOS
const path = require("path");

// IMPORTAR O MÓDULO DO DOTENV, LÊ O ARQUIVO .ENV, E JÁ CONFIGURA O BANCO
require('dotenv').config();

// DEFINE A PORTA DO SERVIDOR 
const port = process.env.PORT || 5000;

// CONFIGURAR O EJS COMO TEMPLATE ENGINE
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "../client/views"));

// MIDDLEWARE PARA ENTENDER O JSON E FORMULÁRIOS
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CONFIGURAÇÃO DO EXPRESS-SESSION
const session = require("express-session");
app.use(session({ 
    secret: 'cr7',
    resave: false,
    saveUninitialized: false
}));

// DISPONIBILIZA O USUÁRIO (TUTOR) DA SESSÃO PARA O EJS USAR NA NAV
app.use((req, res, next) => {
    res.locals.usuario = req.session?.usuario || null;
    req.usuario = req.session?.usuario || null;
    next();
});

// ROTA DE LOGIN / LOGOUT
app.get("/login", (req, res) => {
    if (req.session?.usuario) {
        req.session.destroy();
    }
    res.render('login');
});

// IMPORTAR AS ROTAS DE TUTORES
const tutorRoutes = require("./routes/tutorRoutes.js");
app.use("/tutores", tutorRoutes);

// IMPORTAR AS ROTAS DE PETS
const petsRoutes = require("./routes/petsRoutes.js");
app.use("/pets", petsRoutes);

// IMPORTAR AS ROTAS DE AGENDAMENTOS
const agendamentosRoutes = require("./routes/agendamentosRoutes.js");
app.use("/agendamentos", agendamentosRoutes);

// ROTA INICIAL
app.get("/", (req, res) => {
    res.render('login');
});

// TRAZ AS CONFIGURAÇÕES DO BANCO
const pool = require("./config/db.js");

// FORÇA A CONEXÃO COM O BANCO
(async () => {
    try {
        await pool.getConnection();
        console.log("Banco foi conectado");
        app.listen(port, () => {
            console.log(`Servidor na porta: ${port}`);
            console.log(`Link: http://localhost:${port}`);
        });
    } catch (erro) {
        console.log("Erro ao conectar com o banco");
        process.exit(1);
    }
})();