# 🔒 Atualizações de Segurança da API REST

## 📋 Resumo das Melhorias

Este documento descreve todas as melhorias de segurança implementadas no projeto.

### 🚨 Vulnerabilidades Corrigidas

#### 1. **Vulnerabilidades de Dependências (npm audit)**
- ✅ **ip-address** (GHSA-mwp4-54f8-5fhr / CVE-2026-69192): Corrigido parsing octal/decimal de octetos com zero à esquerda via atualização para `ip-address@10.5.0` (em `express-rate-limit@8.7.0`)
- ✅ **path-to-regexp**: Corrigido ReDoS via múltiplos parâmetros de rota
- ✅ **minimatch**: Corrigido ReDoS com backtracking combinatorial
- ✅ **mongoose**: Atualizado (vulnerabilidade de injeção de busca e prototype pollution)
- ✅ **jws**: Corrigido verificação de assinatura HMAC
- ✅ **bcrypt**: Atualizado para 6.0.0
- ✅ **qs, cookie, body-parser, send, tar, brace-expansion**: Todas atualizadas

**Resultado**: **0 vulnerabilidades** no `npm audit`

### 🔐 Melhorias de Código Implementadas

#### 1. **Gestão de Segredos com Variáveis de Ambiente**
- ✅ Removido JWT_SECRET hardcoded (`'secretpassword'`)
- ✅ Implementado `dotenv` para carregar variáveis de ambiente
- ✅ Arquivo `.env.example` para documentação
- ✅ Validação que JWT_SECRET está sempre definido

**Arquivos afetados**: `index.js`, `routes/auth.js`, `.env`, `.env.example`

#### 2. **Headers de Segurança com Helmet**
- ✅ Implementado `helmet` para proteção de headers HTTP
- ✅ Proteção contra XSS, clickjacking, e outros ataques comuns

#### 3. **Rate Limiting**
- ✅ Implementado `express-rate-limit`
- ✅ Limite: 100 requisições por 15 minutos por IP
- ✅ Proteção contra brute force e DoS

#### 4. **Validação de Entrada Robusta**
- ✅ Validação de email com regex
- ✅ Validação de senha (mínimo 8 caracteres)
- ✅ Sanitização de campos (trim, lowercase)
- ✅ Validação de tipos de dados
- ✅ Array de telefones validado

**Implementação**: `routes/auth.js`

#### 5. **Melhorias no Modelo de Dados**
- ✅ Validações em campoSchema Mongoose
- ✅ Limites de tamanho (maxlength)
- ✅ Regex para email e telefone
- ✅ Campo `data_criacao` imutável
- ✅ Atualização automática de `data_atualizacao`
- ✅ `ultimo_login` padrão como null

**Arquivo**: `models/user.js`

#### 6. **Melhorias na Autenticação**
- ✅ Tratamento específico para token expirado
- ✅ Melhor feedback de erro na autenticação
- ✅ Rota `/user` retorna usuário sem password (`.select('-senha')`)
- ✅ Status HTTP 201 para signup (recurso criado)

#### 7. **Melhorias na Conexão MongoDB**
- ✅ Configuração com timeout
- ✅ Eventos de conexão/erro no console
- ✅ MONGODB_URI via variável de ambiente

#### 8. **Melhorias gerais**
- ✅ Better error handling
- ✅ Email normalizado (lowercase)
- ✅ Salt rounds aumentado (10 → 12) para bcrypt
- ✅ Arquivo `.gitignore` atualizado
- ✅ Limite de tamanho de payload (10MB)

## 📦 Dependências Atualizadas

```json
{
  "dependencies": {
    "bcrypt": "^6.0.0",
    "dotenv": "^17.4.2",
    "express": "^4.22.2",
    "express-rate-limit": "^8.7.0",
    "helmet": "^8.1.0",
    "jsonwebtoken": "^9.0.3",
    "mongoose": "^8.24.4"
  }
}
```

## 🚀 Como Usar

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar variáveis de ambiente
```bash
cp .env.example .env
# Editar .env com suas configurações
```

### 3. Definir JWT_SECRET seguro
```bash
# Gere uma string segura, por exemplo:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Coloque o resultado em .env:
# JWT_SECRET=<resultado_do_comando_acima>
```

### 4. Iniciar o servidor
```bash
npm start
# ou para desenvolvimento com nodemon:
npm run dev
```

## 📝 Práticas Recomendadas

1. **Nunca commit o arquivo `.env`** - Use `.env.example` para documentação
2. **Gere um JWT_SECRET forte** - Use `crypto.randomBytes` ou ferramentas similares
3. **Em produção**:
   - Use `NODE_ENV=production`
   - Aumente o `max` em rate limiting conforme necessário
   - Use HTTPS obrigatoriamente
   - Configure CORS apropriadamente
4. **Monitoramento**: Configure logs e alertas para tentativas de brute force

## ✅ Checklist de Segurança

- [x] Vulnerability audit: 0 vulnerabilidades
- [x] Secrets em variáveis de ambiente
- [x] Rate limiting ativo
- [x] Headers de segurança (Helmet)
- [x] Validação de entrada robusta
- [x] Bcrypt com salt adequado
- [x] JWT com expiração
- [x] Erro handling apropriado
- [x] HTTPS ready (usar reverse proxy em produção)
- [x] .gitignore configurado

## 📚 Referências

- [OWASP Top 10](https://owasp.org/Top10/)
- [Helmet.js Docs](https://helmetjs.github.io/)
- [Rate Limiting Best Practices](https://cheatsheetseries.owasp.org/cheatsheets/Nodejs_Security_Cheat_Sheet.html)
- [JWT Best Practices](https://tools.ietf.org/html/rfc8725)
