const graphql = require("graphql");
const UserType = require("./types/UserType");
const User = require("../models/User");
const {GraphQLObjectType, GraphQLNonNull, GraphQLString, GraphQLIncludeDirective, GraphQLID, GraphQLInt} = require("graphql/type");

const Mutation = new GraphQLObjectType({
    name: "Mutation",
    fields: {
    //     Adding user:
        addUser: {
            type: UserType,
            args: {
                name: {type: new GraphQLNonNull(GraphQLString)},
                email: {type: new GraphQLNonNull(GraphQLString)},
                password: {type: new GraphQLNonNull(GraphQLString)},
            },
            resolve(parent, args) {
                const user = new User({
                    ...args,
                });
                return user.save();
            }
        },

    //     Delete user:
        deleteUser: {
            type: UserType,
            args: {
                id: {type: GraphQLID}
            },
            resolve(parent, args) {
                return User.findByIdAndDelete(args.id);
            },
        },

    //     Update user:
        updateUser: {
            type: UserType,
            args: {
                id: {type: new GraphQLNonNull(GraphQLID)},
                name: {type: new GraphQLNonNull(GraphQLString)},
                email: {type: new GraphQLNonNull(GraphQLString)},
                password: {type: new GraphQLNonNull(GraphQLString)},
            },
            async resolve(parent, args) {
                const updateData = {...args};
                Object.keys(updateData).forEach((key) => {
                    if(updateData[key] === undefined) {
                        delete updateData[key];
                    };
                });
                return User.findByIdAndUpdate(args.id, updateData);
            },
        },
    },
});

module.exports = Mutation;