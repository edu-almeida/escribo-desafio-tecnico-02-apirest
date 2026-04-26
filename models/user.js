const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    nome: { 
        type: String, 
        required: true,
        trim: true,
        maxlength: 255
    },
    email: { 
        type: String, 
        unique: true, 
        required: true,
        lowercase: true,
        trim: true,
        match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },
    senha: { 
        type: String, 
        required: true,
        minlength: 8
    },
    telefones: [{
        numero: {
            type: String,
            match: /^\d{1,15}$/
        },
        ddd: {
            type: String,
            match: /^\d{2}$/
        }
    }],
    data_criacao: { 
        type: Date, 
        default: Date.now,
        immutable: true
    },
    data_atualizacao: { 
        type: Date, 
        default: Date.now
    },
    ultimo_login: { 
        type: Date, 
        default: null
    },
});

// Adicionar timestamp automático na atualização
userSchema.pre('save', function(next) {
    if (!this.isNew) {
        this.data_atualizacao = new Date();
    }
    next();
});

module.exports = mongoose.model('User', userSchema);
