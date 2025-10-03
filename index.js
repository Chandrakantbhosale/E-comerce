
const express = require(`express`);
const app = express();
const portNumber = 3000;

app.get("", (request, response) =>{
    response.status(200).send("Hello, This is e-commerse project backend and frontend")
});

app.listen(portNumber, () => {
    console.log("Project is working on this port: ", portNumber)
});
