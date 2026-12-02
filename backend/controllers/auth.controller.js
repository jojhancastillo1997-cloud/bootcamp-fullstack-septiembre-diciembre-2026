const User = require('./../models/User')

const registrar = async(peticion, respuesta) => {
    try{
        // const nombre = peticion.body.nombre
        // const email = peticion.body.email
        // const password = peticion.body.password

        const { nombre, email, password } = peticion.body

        let user = await User.findOne({ email: email })

        if(user) return respuesta.status(400).json({
                msg: 'El usuario ya existe en la base de datos!'
            })  

        user = new User({
            nombre,
            email,
            password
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
            msg: 'Hey! el usuario no aparece en la base de datos'
        })

        if(password !== user.password) return respuesta.status(400).json({
            msg: 'Los password de la contraseña no coiciden'
        })

        return respuesta.status(200).json({
            msg: 'inicio de sesion exitoso'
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