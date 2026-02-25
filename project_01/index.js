const express=require("express");
const fs=require("fs");
const users=require("./MOCK_DATA.json");

const app=express();

//middleware---->plugin

app.use(express.urlencoded({extended:false}));
app.use(express.json());

//html doc
app.get("/users",(req,res)=>{
    const html=`
    <ul>
    ${users.map((users)=>`<li>${users.first_name}</li>`).join("")}
    </ul>
    `;
    res.send(html);

    
});

//dynamic path parameter

app.get("/api/users/:id" , (req,res)=>{
    const id=Number(req.params.id);
    const user = users.find((users)=>users.id==id);
    return res.json(user);
});


app.route("/api/users/:id")
.get((req,res)=>{
    const id=Number(req.params.id);
    const user = users.find((users)=>users.id==id);
    return res.json(user);
})
.patch((req,res)=>{
    return res.json({status:"pending"});
})
.delete((req,res)=>{
    return res.json({status:"pending"});
})

//rest api
app.get("/users",(req,res)=>{
    return res.json(users);
});

app.get("/api/users",(req,res)=>{
    return res.json(users);
});

app.post("/api/users",(req,res) => {        
    const body=req.body;                  
    users.push({ ...body, id: users.length + 1});          
    fs.writeFile("./project_01/MOCK_DATA.json", JSON.stringify(users),(err,data)=>{
    return res.json({status:"pending"});
    });
});




const PORT=7000;



//routers
app.listen(PORT,  ()=>console.log(`server start at port:${PORT}`));
