const graphql = require("graphql");
const User = require("../models/User");
const UserType = require("./types/UserType");
const {GraphQLObjectType, GraphQLNonNull, GraphQLList, GraphQLID, GraphQLString} = require("graphql/type");

const RootQuery = new GraphQLObjectType({
    name: "RootQueryType",
    fields: {
        users: {
            type: new GraphQLList(UserType),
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
        userByEmail: {
            type: UserType,
            email: {email: {type: GraphQLString}},
            resolve(parent, args) {
                return User.find({email: {$regex: args.email, $options: 'i'}});
            },
        },
    },
});

module.exports = RootQuery;