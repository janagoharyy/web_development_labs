const http=required(http);

const server=http.createServer((req,res)=>{ //built in function to create a server
    console.log("Incoming request")


})
server.listen(5000, ()=> { //run server
    console.log("server listening on port 5000");
})