const { body } = require('express-validator')

const validacionRegistrar = [
    body('nombre')
        .notEmpty().withMessage('Hey! El nombre es obligatorio!!')
        .isLength({min: 3}).withMessage('Hey! El nombre debe contener minimo 3 caracteres'),
    body('email')
        .notEmpty().withMessage('Hey! El email no puede estar vacio')
        .isEmail().withMessage('Hey! debes enviar un email valido'),
    body('password')
        .notEmpty().withMessage('Hey! la contraseña es obligatoria')
        .isStrongPassword().withMessage('Hey! la contraseña debe contener como minimo 8 caracteres, mayúsculas, minúsculas, numeros y al menos un caracter especial')
]

const validacionLogin =[
    body('email')
        .notEmpty().withMessage('Hey! El email no puede estar vacio'),
    body('password')
        .notEmpty().withMessage('Hey! la contraseña es obligatoria')
]

module.exports = {
    validacionRegistrar,
    validacionLogin
}