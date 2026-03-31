import figlet from 'figlet'

const server = Bun.serve({
    port: 4000,
    fetch(req){
        const body = figlet.textSync("I am testing reaload me!!")
        return new Response(body)
    }
})

console.log(`Listening on PORT http://localhost:${server.port}`)