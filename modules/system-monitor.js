// Se importa el modulo [os] usando la sintaxis moderna de ES6
import os from "node:os";

export default function systemMonitor() {
  // Función principal que se encarga de mostrar la información del equipo en pantalla
  function mostrarInformacion() {
    // Limpia todo el texto anterior de la consola
    console.clear();

    console.log("🖥️  Monitor de Sistema");
    console.log("========================");
    console.log(`Sistema: ${os.platform()} (${os.arch()})`);
    console.log(`CPU: ${os.cpus()[0].model}`);
    console.log(`Cores: ${os.cpus().length}`);
    console.log(
      `Memoria Libre: ${(os.freemem() / (1024 * 1024)).toFixed(2)} MB`,
    );
    console.log(
      `Memoria Total: ${(os.totalmem() / (1024 * 1024)).toFixed(2)} MB`,
    );
    console.log(`Uptime: ${(os.uptime() / 60).toFixed(2)} minutos`);
    console.log(`Usuario: ${os.userInfo().username}`);
    console.log("========================\n");
  }

  // Ejecuta la función principal cada 5 segundos (5000ms)
  const intervalId = setInterval(() => {
    mostrarInformacion();
  }, 5000);
}
