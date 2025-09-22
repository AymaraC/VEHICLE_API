//Importar los modulos necesarios
import fs from 'fs';
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';

//Al estar trabajando con EMS, no podemos utilizar variables globales
//(como lo serían "__dirname"), por lo que tenemos que "recrearlas".
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename)

//Guardamos en una variable la ruta a la base de datos
const filePath = path.join(__dirname, '../data/vehicles.json');

const vehicleModel = {
    //Para leer el archivo JSON y obtenemos los vehículos
    readVehicle: () => {
        const data = fs.readFileSync(filePath);
        return JSON.parse(data);
    },
    //Escribir el archivo JSON con nueva data
    writeVehicles: (vehicles) => {
        const jsonData = JSON.stringify(vehicles, null, 2)
        fs.writeFileSync(filePath, jsonData) //Re-escribimos la informacion nueva en nuestro archivo
    }
}

export {vehicleModel};






