interface IForm {
    name: string;
    password: string;
}

type FieldResult = { isValid: true } | { isValid: false; errorMessage: string };

type ValidationResultType<T> = {
    [Property in keyof T]: FieldResult;
};

const form: IForm = {
    name: 'Nick',
    password: '12345678',
};

const formValidation : ValidationResultType<IForm> = {
    name: { isValid: true },
    password: { isValid: false, errorMessage: 'Password is required' },
};

