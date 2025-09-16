import { transporter } from "../../nodemailer";


interface IEmail {
        email : string;
        name : string;
        token : string;

}

export class AuthEmail {
        
        static sendConfirmationEmail = async ( user : IEmail) => {
        const info = await transporter.sendMail ({
                from : 'sw <admin@sw.com>',
                to : user.email ,
                subject : 'sw - Confirmación de cuenta',
                text : 'Por favor confirma tu cuenta',
                html : `<p> Hola : ${user.name}, Has creado tu cuenta en sw , y casi esta todo listo solo debes confirmar tu cuenta</p>
                <p>Visita el siguiente enlace : </p>
                <a href = "" > Confirma tu cuenta</a>
                <p>E ingresa el codigo: <b>${user.token}  </b> <p>
                <p>Este token expira en 10 min.</p>`

        })
        console.log ('Mensaje enviado: %s', info.messageId);
        }

}