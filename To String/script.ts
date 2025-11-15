function toString<T>(arg: T): string | undefined {
    if(typeof arg === 'string') {
        return arg;
    }
    if(Array.isArray(arg)) {
        return arg.toString();
    }
    if(typeof arg === 'number' || typeof arg === 'boolean') {
        return arg.toString();
    }
    if(typeof arg === 'function' || typeof arg === 'object') {
        return JSON.stringify(arg);
    }
    return undefined;
}