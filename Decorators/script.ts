interface IUserService {
    users: number;
    getUsersInDb(): number;
}

@createdAt
class UserService implements IUserService {
    users: number = 1000;

    getUsersInDb(): number {
        return this.users;
    }
}

function createdAt<T extends { new (...args: any[]): {} }>(constructor: T) {
    return class extends constructor {
        createdAt = new Date();
    };
}

console.log(new UserService());