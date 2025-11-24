import express from "express";
import bodyParser from "body-parser";
import methodOverride from "method-override";

var et=[];
var eb=[];
var count=0;
var path;
function logger(req,res,next){
  path=req.url;
  console.log(path);
  console.log(req.method);
    next();}
const app=express();
const port=3000;
app.use(bodyParser.urlencoded({ extended : true}));
app.use(logger);
app.use(express.static("public"));
app.use(methodOverride('_method'));
app.listen(port,()=>{console.log("Listenning at port: "+port);});
app.get("/about",(req,res)=>{
    res.render("index.ejs",{form : "about"});
});
app.get("/contact",(req,res)=>{
    res.render("index.ejs",{form : "contact"});
});
app.get("/",(req,res)=>{
    res.render("index.ejs",{form : 0,
                             topic : et,
                             essay : eb });
}); 
app.get("/compose",(req,res)=>{
    res.render("index.ejs",{form : 1});

});
app.post("/post",(req,res)=>{
    
    var essayBody=req.body["Essay"];
    var essayTopic=req.body["topic"];
   

    et.push(essayTopic);
    eb.push(essayBody);
    count++;
    

    res.render("index.ejs",{ topic : et,
                             essay : eb,
                             form : 2
    });
    
});

app.get("/essays/:essayId",(req,res)=>{
    console.log(req.params.userId);
    res.render("index.ejs",{ topic : et,
                             essay : eb,
                             form : 3,
                             c    : Number(req.params.essayId )
    });

});
app.get("/edit/:editId",(req,res)=>{
    res.render("index.ejs",{l : Number(req.params.editId),
                            topic : et,
                            essay : eb
    });
});
app.put("/update/:updateId",(req,res)=>{
    et.splice(req.params.updateId,1,req.body["topic"]);
    eb.splice(req.params.updateId,1,req.body["Essay"]);
    console.log(et);
    res.render("index.ejs",{form  :  0,
                            topic : et,
                             essay : eb });
});
app.delete("/delete/:deleteId",(req,res)=>{
    et.splice(req.params.deleteId,1);
    eb.splice(req.params.deleteId,1);
    res.render("index.ejs",{form  :  0,
                            topic : et,
                             essay : eb });
});