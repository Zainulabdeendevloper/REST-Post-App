const express = require("express");
const app = express();
const uuid = require("uuid");
const methodOverride = require('method-override')
const { v4: uuidv4 } = require("uuid");
const path = require("path");

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'))
app.use(express.json());
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

let posts = [
    { id: uuidv4(), username: "zain-ul-abdeen", content: "I am learning backend development" },
    { id: uuidv4(), username: "zain", content: "I am a backend developer" },
    { id: uuidv4(), username: "Moiz", content: "Hi I am a frontend developer" },
    { id:uuidv4(), username: "lareb sister", content: "Hi I am a website designer" }
];


app.get("/posts", (req, res) => {
    res.render("index.ejs", { posts });
});


app.get("/posts/new", (req, res) => {
    res.render("new.ejs");
});


app.post("/posts", (req, res) => {
    let {  username, content } = req.body;
    let id = uuidv4()
    posts.push({ id, username, content });
    res.redirect("/posts");
});


app.get("/posts/:id", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => p.id === id);
    if (!post) {
        return res.send("Post not found");
    }
    res.render("show.ejs", { post });
});

app.patch("/posts/:id", (req, res) => {
    let { id } = req.params;
    let newContent = req.body.content;
    let post = posts.find((p) => p.id === id);
    post.content = newContent;
    res.redirect("/posts")
});

app.get("/posts/:id/edit" , (req  , res) => {
        let { id } = req.params;
    let post = posts.find((p) => p.id === id);
    res.render("edit.ejs" , {post});
})


app.delete("/posts/:id", (req, res) => {
    let { id } = req.params;
    posts = posts.filter((p) => p.id !== id);
    res.redirect("/posts");
});
 

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`App is listening on http://localhost:${PORT}/posts`);
});
