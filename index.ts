const server = Bun.serve({
    port: 3000,
    fetch(req){
        return new Response("Hello World My name is Shalom and i have started learning bun and i am loving it")
    }
})

console.log(`Listening on PORT http://localhost:${server.port}`)