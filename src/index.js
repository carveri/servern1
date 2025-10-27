import http from "node:http";

const port = process.env.PORT ?? 3000

const server = http.createServer((req,res)=>{
    res.statusCode = 200
    res.setHeader('Content-Type', 'text-plain')

    res.end('esta funcionando ctm!!')
})

server.listen(port,()=>{
    console.log('server running in port:', port);
    
})
