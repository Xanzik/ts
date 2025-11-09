interface Request {
    sum: number;
    from: number;
    to: number;
}

enum Status {
    Success = 'success',
    Failed = 'failed',
}

interface DataSuccess extends Request {
    databaseId: number;
}

interface DataFailed {
    errorMessage: string;
    errorCode: number;
}

interface ResponseSuccess {
    status: Status.Success;
    data: DataSuccess;
}

interface ResponseFailed {
    status: Status.Failed;
    data: DataFailed;
}

function isResponseSuccess(response: ResponseSuccess | ResponseFailed) : number {
    if (response.status === Status.Success) {
        return response.data.databaseId;
    } else {
        return response.data.errorCode;
    }
}