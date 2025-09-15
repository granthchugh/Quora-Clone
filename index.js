const express= require("express");
const app= express();
const port=8080;
const path=require("path");
const {v4: uuidv4}=require('uuid');
const methodOverride= require("method-override");

uuidv4()// whenever we will use this function now, it will get us a unique id

app.use(express.urlencoded({extended:true}));
app.use(methodOverride('_method'));

app.set("view engine","ejs")
app.set("views", path.join(__dirname,"views"))

app.use(express.static(path.join(__dirname,"public")));

let posts=[
    {
        id: uuidv4(),
        username: "Peter-1",
        content: "I Love You Guys!!"
    },
    {
        id: uuidv4(),
        username: "Peter-2",
        content: "You Love What?!"
    },
]

app.get("/posts",(req,res)=>{
    res.render("index",{posts}) 
})

app.get("/posts/new",(req,res)=>{
    res.render("new.ejs")
})

app.post("/posts", (req,res)=>{
    let {username, content}=req.body
    let id= uuidv4()
    posts.push({id, username, content});
    res.redirect("/posts");//replace the above statement by this.
})

app.get("/posts/:id", (req,res)=>{
    let {id}=req.params;    
    let post=posts.find((p)=>p.id===id)
    res.render("show.ejs",{ post })
})

app.patch("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((p)=>p.id===id) 
    let newContent=req.body.content;//the new content that we want to replace the old one with
    if(post){
        post.content = newContent;
    }
    res.redirect("/posts");
})

app.get("/posts/:id/edit",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((p)=>p.id===id)
    res.render("edit.ejs",{ post } );
})

 app.delete("/posts/:id",(req,res)=>{
    let {id}=req.params;
    posts=posts.filter((p)=>p.id !=id)
    res.redirect("/posts");
 })

app.listen(port,()=>{
    console.log(`listening to port ${port} `);
})

app.get("/",(req,res)=>{
    res.send("Server working!") 
}) 