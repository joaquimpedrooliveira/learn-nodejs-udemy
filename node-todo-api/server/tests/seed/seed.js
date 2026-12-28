const {ObjectId} = require('mongodb');
const { Todo } = require('../../models/todo');
const { User } = require('../../models/user');
const jwt = require('jsonwebtoken');

const userOneId = new ObjectId();
const userTwoId = new ObjectId();

const users = [{
    _id: userOneId,
    email: 'user1@example.com',
    password: 'user1pass',
    tokens: [{
            access: 'auth',
            token: jwt.sign({_id: userOneId.toHexString(), access:'auth'}, process.env.JWT_SECRET).toString()
    }]
}, {
    _id: userTwoId,
    email: 'user2@example.com',
    password: 'user2pass',
    tokens: [{
        access: 'auth',
        token: jwt.sign({_id: userTwoId.toHexString(), access:'auth'}, process.env.JWT_SECRET).toString()
    }]
}];

const todos = [
    { _id: new ObjectId() , text: 'First text todo', _creator: userOneId },
    { _id: new ObjectId(), text: 'Second text todo', completed: true, completedAt: 2905, _creator: userTwoId}
];

const populateTodos = (done) => {
    Todo.deleteMany({}).then(() => {
        Todo.insertMany(todos).then(() => done());
    });
};

const populateUsers = (done) => {
    User.deleteMany({}).then(() => {
        var userOne = new User(users[0]).save();
        var userTwo = new User(users[1]).save();

        return Promise.all([userOne, userTwo]);
    }).then(() => done());
}

module.exports = {todos, populateTodos, users, populateUsers};