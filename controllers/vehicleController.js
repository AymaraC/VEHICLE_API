//Vincula el modelo con la vista. Importamos el modelo y la vista.
import { vehicleModel } from "../models/vehicleModel.js";
import { responseView } from "../view/vehicleView.js";

const vehicleController = {
    //Obtener todos los vehículos
    getVehicles : () => {
        const vehicles = vehicleModel.readVehicle(); //llamamos a la funcion del modelo
        return responseView.formatResponse(vehicles)    //llamamos a la funcion de la vista
    },

    //Método para agregar vehículo
    addVehicle : (newVehicle) => {
        const vehicles = vehicleModel.readVehicle()
        vehicles.push(newVehicle);
        vehicleModel.writeVehicles(vehicles)
        return responseView.formatResponse({message: 'Vehículo agregado con éxito.'})
    }
}

export {vehicleController};











