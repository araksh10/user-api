const graphql = require("graphql");
const User = require("../models/User");
const UserType = require("./types/UserType");
const {GraphQLObjectType, GraphQLNonNull, GraphQLList, GraphQLID} = require("graphql/type");

const RootQuery = new GraphQLObjectType({
    name: "RootQueryType",
    fields: {
        users: {
            type: GraphQLList(UserType),
            resolve(parent, args) {
                return User.find();
            },
        },
        user: {
            type: UserType,
            args: {id: {type: GraphQLID}},
            resolve(parent, args) {
                return User.findById(args.id);
            },
        },
    }
});

module.exports = RootQuery;