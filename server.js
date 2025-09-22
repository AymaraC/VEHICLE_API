//Importamos los módulos necesarios
import net from 'net';
import { vehicleController } from './controllers/vehicleController.js';
import {v4 as uuidV4} from 'uuid';

//Funcion para validar si una cadena es un JSON
function isJSON(str){
    return str.startsWith('{') && str.endsWith('}')
};

//Creamos el servidor TCP
const server = net.createServer();
server.on('connection', (socket) => {
    console.log('Cliente conectado.');

    //Evento 'data': se dispara cuando el servidor recibe datos del cliente
    socket.on('data', (data) =>{
        const command = data.toString().trim()

        if(command === 'GET VEHICLES'){
            //Obtener todos los datos de los vehículos
            const response = vehicleController.getVehicles()
            socket.write(response);
        } else if(command.startsWith('ADD VEHICLE')){
            const vehicleDataString = command.replace('ADD VEHICLE', '');
            //Extraemos los datos del comando

            //Verifiación para saber si el comando es JSON
            if(isJSON(vehicleDataString)){

                //Convertimos los datos a un objeto JSON si la estructura es válida
                const vehicleData = JSON.parse(vehicleDataString);

                //Verficamos que los datos sean un objeto
                if(vehicleData && typeof vehicleData === 'object'){
                    //Creamos un nuevo vehiculo con ID único
                    const newVehicle = {id: uuidV4(), ...vehicleData}
                    const response = vehicleController.addVehicle(newVehicle);
                    socket.write(response)
                } else{
                    socket.write('Datos de vehículo inválidos')
                }

            } else {
                socket.write('ERROR: formato de JSON no válido')
            }
        } else {
            socket.write('Comando no reconocido.');
        }


    }); 
    
    socket.on('end', () =>{
        console.log(('🔌 Cliente desconectado.'));
        
    })
});

server.listen(8080, () => {
    console.log('Servidor TCP escuchando en el puerto 8080');
    
});











