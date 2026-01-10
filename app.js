const express = require('express');
const connectDB = require('./config/db');
const cors = require("cors");
const {graphqlHTTP} = require("express-graphql");
const schema = require("./schema/index");

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.use(
    "/graphql",
    graphqlHTTP({
        schema,
        graphiql: true,
    })
);

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {console.log(`Server started on port ${PORT}`)});