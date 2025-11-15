interface IUserService {
    users: number;
    getUsersInDatabase(): number;
}

class UserService implements IUserService {
    users: number = 1000;

    @CatchError()
    getUsersInDatabase(): number {
        // throw new Error('Error getting users in Database');
        return this.users;
    }
}

function CatchError(rethrow: boolean = false) {
    return (
        target: Object,
        _: string | symbol,
        descriptor: PropertyDescriptor
    ): PropertyDescriptor | void => {
        const oldValue = descriptor.value;
        descriptor.value = function (...args: any[]) {
            try {
                return oldValue?.apply(this, args);
            } catch(e) {
                if(e instanceof Error) {
                    console.log(e.message);
                    if(rethrow) {
                        throw e;
                    }
                }
            }
        }
    }
}

const userService = new UserService();
console.log(userService.getUsersInDatabase());