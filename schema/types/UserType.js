const graphql = require("graphql");
const {GraphQLObjectType, GraphQLID, GraphQLString} = require("graphql/type");

const UserType = new GraphQLObjectType({
    name: "User",
    fields: () => {
        return {
            id: {type: GraphQLID},
            name: {type: GraphQLString},
            email: {type: GraphQLString},
            password: {type: GraphQLString},
        }
    }
});

module.exports = UserType;