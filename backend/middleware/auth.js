const jwt = require('jsonwebtoken');

function autenticar(req, res, next) {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith('Bearer ')) {
        return res.status(401).json({
            erro: 'Token de acesso não informado.'
        });
    }

    const token = authorization.split(' ')[1];

    try {
        const dados = jwt.verify(token, process.env.JWT_SECRET);
        req.usuario = dados;
        next();
    } catch (error) {
        return res.status(401).json({
            erro: 'Token inválido ou expirado.'
        });
    }
}

function autorizar(...perfis) {
    return (req, res, next) => {
        if (!req.usuario || !perfis.includes(req.usuario.perfil)) {
            return res.status(403).json({
                erro: 'Você não tem permissão para acessar este recurso.'
            });
        }

        next();
    };
}

module.exports = { autenticar, autorizar };