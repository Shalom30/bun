import figlet from 'figlet'

const server = Bun.serve({
    port: 4000,
    fetch(req){
        const url = new URL(req.url)

        if(url.pathname === '/'){
            const body = figlet.textSync("I am now in the routing!!")
        return new Response(body)
        }
        if(url.pathname === '/about'){
            return new Response("This is About Me!!")
        }
        
        if(url.pathname === '/contact'){
            return new Response("Contact Us!!")
        }
        if(url.pathname === '/greet'){
            return new Response(Bun.file('./greet.txt'))
        }
        //handeling error
        if(url.pathname === '/feed'){
            throw new Error('Could not fetch the feed')
        }
        return new Response('404')
    },
    error(error){
        return new Response(`<pre> ${error} \n ${error.stack} </prev>`, {
                    headers: {
                        'Content-Type': 'text/html'
                }
            })
    }

})

console.log(`Listening on PORT http://localhost:${server.port}`)