//Importamos el módulo readline y net
import net from 'net';
import readline from 'readline';

//Creamos la interfaz
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

//Creamos el cliente
const client = new net.Socket();

//Establecemos la conexión con el servidor
client.connect(8080, 'localhost', () => {
    console.log('Conectados al servidor TCP.');
    rl.question('Escribe un comando. \n-GET VEHICLES\n-ADD VEHICLE {}', (command) => {
        client.write(command); //Le enviamos el comando al servidor.
    });
});

//Manejo de la respuesta del servidor
client.on('data', (data) => {
    console.log('Respuesta del servidor: ');
    console.log(data.toString()); //Conevertimos los datos a una cadena de texto.
    
    rl.close(); //Cerramos la interfaz

    client.destroy();//Cerramos la conexión con el servidor.
});

//Manejo del evento close
client.on('close', () => {
    console.log('Conexión cerrada con el servidor.');
});










