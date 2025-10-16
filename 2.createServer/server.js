const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;
    console.log(`La URL es: ${url} y el método es: ${method}`);

    // Escribir archivo de manera asíncrona
    fs.writeFile("data.txt", "Hola bb", (err) => {
        if (err) {
            console.error("Error al escribir el archivo:", err);
        } else {
            console.log("Archivo escrito correctamente");
        }
    });

    if (url === "/datos") {
        res.setHeader('Content-Type', 'text/html');
        res.write(`
            <html>
                <head><title>Hola Maria</title></head>
                <body>
                    <form action="/datos" method="POST">
                        <input type="text" name="nombre" placeholder="Introduce tu nombre">
                        <button type="submit">Enviar Datos</button>
                    </form>
                </body>
            </html>
        `);
        res.end();
    } else {
        // Respuesta por defecto para otras URLs
        res.setHeader('Content-Type', 'text/html');
        res.write("<h1>Página no encontrada</h1>");
        res.end();
    }

    if (url === "/datos") {
                res.setHeader('Content-Type', 'text/html');
        res.write(`
            <html>
                <head><title>Hola Maria</title></head>
                <body>
                    he llegado juan
                </body>
            </html>
        `);
        res.end();
    }
});

server.listen(3000, () => {
    console.log('Servidor escuchando en el puerto 3000');
});
