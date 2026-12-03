const User = require('./../models/User')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const registrar = async(peticion, respuesta) => {
    try{
        // const nombre = peticion.body.nombre
        // const email = peticion.body.email
        // const password = peticion.body.password

        //usando la sintaxis de desestructuracion 
        const { nombre, email, password } = peticion.body

        let user = await User.findOne({ email: email })

        if(user) return respuesta.status(400).json({
                msg: `El usuario ${ email } ya existe en la base de datos!`
            })  

        const passwordEncriptado = await bcrypt.hash(password, 10)

        user = new User({
            nombre,
            email,
            password: passwordEncriptado
        })

        await user.save()

        return respuesta.status(201).json({
            msg: 'El usuario fue crado exitosamente!!'
        })

    } catch(error) {
        
        return respuesta.status(500).json({
            msg: `Error al registrar usuario ${ error.messege }` //si el servidor llega a fallar nos va a debvolver un 500 y nos va a devolver un error generico con error.message
        })
    }
}

const login = async(peticion, respuesta) => {
    try{
        const { email, password } = peticion.body

        const user = await User.findOne({ email: email })

        if(!user) return respuesta.status(404).json({
            msg: `Hey! El usuario ${ email } no exite en la base de datos`
        })

        const passwordCoinciden = await bcrypt.compare(password, user.password)

        if(!passwordCoinciden) return respuesta.status(400).json({
            msg: 'Los password de la contraseña no coiciden'
        })

        const token = jwt.sign(
            { id: user._id },
            process.env.LLAVE_SECRETA, 
            { expiresIn: '1h' }
        )

        return respuesta.status(200).json({
            token
        })


    } catch{
        return respuesta.status(500).json({
            msg: `Error al iniciar sesion ${ error.messege }` //si el servidor llega a fallar nos va a debvolver un 500 y nos va a devolver un error generico con error.message
        })
    }
}

module.exports = {
    registrar,
    login
}