import fastify from "fastify"
import { STATUS } from "./utils/status-code.js"
import { APPLICATION } from "./utils/application-type.js"

const server = fastify({ logger: true })

const drivers = [
    { id: 1, name: "Lewis Hamilton", team: "Mercedes" },
    { id: 2, name: "Lando Norris", team: "Red Bul" },
]

server.get("/teams", async (request, response) => {
    response.type(APPLICATION.JSON).code(STATUS.OK)
    return { id: 1, teamName: "Mercedes" }
})

server.get("/driver", async (request, response) => {
    response.type(APPLICATION.JSON).code(STATUS.OK)
    return { drivers }
})

server.get("/driver/:id", async (request, response) => {
    const idParams = parseInt(request.params.id)

    const foundDriver = drivers.find((el) => el.id === idParams)
    if (foundDriver) {
        response.type(APPLICATION.JSON).code(STATUS.OK)
        return foundDriver
    }
    response.type(APPLICATION.JSON).code(STATUS.NOTFOUND)
    return { message: "Driver not Found" }
})

const port = process.env.PORT

server.listen({ port: port }, () => {
    console.log(`Servidor iniciado em: http://localhost:${port}`)
})