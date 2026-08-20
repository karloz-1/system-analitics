// Se importan las funciones que integran las practicas 1, 2, 3.
import cliTool from "./modules/cli-tool.js";
import registroSistema from "./modules/registro-sistema.js";
import systemMonitor from "./modules/system-monitor.js";

// Mensaje inicial
console.log("Bienvenido a la herramienta CLI");
console.log(
  "Comandos disponibles: [cli-tool], [registro-sistema], [system-monitor]",
);

// Configura la entrada de la terminal para recibir strings
process.stdin.setEncoding("utf-8");

process.stdin.on("data", (data) => {
  const input = data.trim().toLowerCase();

  switch (input) {
    case "cli-tool":
      cliTool();
      break;
    case "registro-sistema":
      registroSistema();
      break;
    case "system-monitor":
      systemMonitor();
      break;
    default:
      console.log("Comando no reconocido");
  }

  // process.stdout.write("Ingresa un nuevo comando: ");
  // process.stdout.write(
  //   "Comandos disponibles: [cli-tool], [registro-sistema], [system-monitor]",
  // );
});
