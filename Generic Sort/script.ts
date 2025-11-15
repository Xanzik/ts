enum SortType {
    asc = "asc",
    desc = "desc",
}

interface IObj {
    id: number;
    [key: string]: any;
}

const data: Array<IObj> = [
    {id: 2, name: 'Micha'},
    {id: 1, name: 'Nick'},
    {id: 3, name: 'Jack'},
]

const data2: Array<IObj> = [
    {id: 2, check: 'Micha'},
    {id: 1, test: 'Nick'},
    {id: 3, name: 'Jack'},
    {id: 4, name: 'Jack'},
]

function sortObject<T extends IObj>(objArray: Array<T>, type: SortType): Array<T> {
    if(type === SortType.asc) {
        return objArray.sort((a, b) => a.id > b.id ? 1 : -1);
    } else if(type === SortType.desc) {
        return objArray.sort((a, b) => a.id < b.id ? 1 : -1);
    } else {
        return objArray;
    }
}

sortObject(data, SortType.asc);
sortObject(data2, SortType.desc);

console.log(data);
console.log(data2);