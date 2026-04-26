const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/user');

const router = express.Router();

// Validações
const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

const validatePassword = (password) => {
    return password && password.length >= 8;
};

router.post('/signup', async (req, res) => {
    try {
        const { nome, email, senha, telefones } = req.body;

        // Validações
        if (!nome || typeof nome !== 'string' || nome.trim().length === 0) {
            return res.status(400).json({ mensagem: 'Nome inválido' });
        }

        if (!email || !validateEmail(email)) {
            return res.status(400).json({ mensagem: 'E-mail inválido' });
        }

        if (!validatePassword(senha)) {
            return res.status(400).json({ mensagem: 'Senha deve ter no mínimo 8 caracteres' });
        }

        if (telefones && !Array.isArray(telefones)) {
            return res.status(400).json({ mensagem: 'Telefones deve ser um array' });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ mensagem: 'E-mail já existente' });
        }

        const hashedPassword = await bcrypt.hash(senha, 12);

        const newUser = new User({
            nome: nome.trim(),
            email: email.toLowerCase(),
            senha: hashedPassword,
            telefones: telefones || [],
        });

        const savedUser = await newUser.save();

        const token = jwt.sign({ id: savedUser._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

        res.status(201).json({
            id: savedUser._id,
            data_criacao: savedUser.data_criacao,
            data_atualizacao: savedUser.data_atualizacao,
            ultimo_login: savedUser.ultimo_login,
            token,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensagem: 'Erro interno do servidor' });
    }
});

router.post('/signin', async (req, res) => {
    try {
        const { email, senha } = req.body;

        // Validações
        if (!email || !validateEmail(email)) {
            return res.status(400).json({ mensagem: 'E-mail inválido' });
        }

        if (!senha) {
            return res.status(400).json({ mensagem: 'Senha é obrigatória' });
        }

        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user || !(await bcrypt.compare(senha, user.senha))) {
            return res.status(401).json({ mensagem: 'Usuário e/ou senha inválidos' });
        }

        user.ultimo_login = new Date();
        await user.save();

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

        res.json({
            id: user._id,
            data_criacao: user.data_criacao,
            data_atualizacao: user.data_atualizacao,
            ultimo_login: user.ultimo_login,
            token,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensagem: 'Erro interno do servidor' });
    }
});

module.exports = router;
