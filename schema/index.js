const graphql = require("graphql");
const RootQuery = require("./queries");
const Mutation = require("./mutations");
const {GraphQLID, GraphQLSchema} = require("graphql/type");

module.exports = new GraphQLSchema({
    query: RootQuery,
    mutation: Mutation,
});