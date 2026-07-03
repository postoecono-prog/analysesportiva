const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

let users = {};
let codigos = {};

// 🔐 LOGIN / CRIAR USUÁRIO
app.post("/login", (req, res) => {
    const { user } = req.body;

    if (!users[user]) {
        users[user] = {
            premium: false,
            expira: null
        };
    }

    res.json(users[user]);
});

// 🔑 CRIAR CÓDIGO (ADMIN)
app.post("/admin/codigo", (req, res) => {
    const { tipo } = req.body;

    let codigo = Math.random().toString(36).substring(2, 8).toUpperCase();

    codigos[codigo] = {
        tipo,
        usado: false
    };

    res.json({ codigo });
});

// ✅ ATIVAR PREMIUM
app.post("/ativar", (req, res) => {
    const { user, codigo } = req.body;

    if (!codigos[codigo] || codigos[codigo].usado) {
        return res.json({ error: "Código inválido" });
    }

    let dias = codigos[codigo].tipo === "semanal" ? 7 : 30;

    users[user].premium = true;
    users[user].expira = Date.now() + dias * 86400000;

    codigos[codigo].usado = true;

    res.json({ success: true, dias });
});

// 🔍 VERIFICAR STATUS
app.post("/status", (req, res) => {
    const { user } = req.body;

    let data = users[user];

    if (!data) return res.json({ premium: false });

    if (data.expira && Date.now() > data.expira) {
        data.premium = false;
    }

    res.json(data);
});

app.listen(3000, () => console.log("API rodando"));