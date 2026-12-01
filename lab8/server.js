const express = require('express'); //import express module

const app = express(); //create an instance of express application
const PORT = 5000;

app.use(express.json()); //ashan yfham el json data eli gya ml client w y3mlha parse ashan yestkhdmha
let books=[]; //created our books array
let nextid=1;

//Homepage
app.get('/', (req, res) => { //send a get request to homepage / and reply with hello world
    res.send('Hello World!');
});

//Books
app.get('/books',(req,res)=> {
    res.json(books);
})

//books by id
app.get('/books/:id' , (req,res)=> { //:id is for dynamic id(parameter)
    const id=Number(req.params.id); //convert the id to number
    const book =books.find(b=> b.id== id); //find js array method htla2i elbook with this id

    if (!book) {
    return res.status(404).json({ message: "Book not found" });
}
    res.json(book);
})


//Post
app.post('/books',(req,res)=>{
    const newbook = req.body; //req.body recieves book information ML CLIENT

    if (!req.body.title || !req.body.author) {
    return res.status(400).json({ message: "Title and author are required" }); //400: bad request.missing info
}
    newbook.id =nextid++; 
  

    books.push(newbook);
    res.status(201).json(newbook);//send new book to client
})

//Delete
app.delete('/books/:id',(req,res)=>{
    const id=Number(req.params.id);
    const bookid=books.findIndex(b=> b.id== id);
    

    if(bookid===-1)
        return res.status(404).json({message:" id not found" });

    books.splice(bookid,1); //splice deletes by index msh zy pop deletes akhr wahd , 1:deletecount , how many elements to remove
    res.json({message:"Book deleted successfully"});
})


app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});