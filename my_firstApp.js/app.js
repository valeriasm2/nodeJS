const fs = require("fs")

// sirve para crear un archivo
// fs.writeFile
// sirve para crear un archivo de manera sincrona(hasta que no se cree el archivo no continua con la ejecucion del codigo)
fs.writeFileSync("data.txt", "Hola bb" )
