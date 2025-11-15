interface Data {
    group: number;
    name: string;
}

const data: Data[] = [
    { group: 1, name: 'a' },
    { group: 1, name: 'b' },
    { group: 3, name: 'c' },
]

function groupingFunction<T>(data: T[], key: keyof T): Record<string, T[]> {
    return data.reduce<Record<string, T[]>>((acc, cur) => {
        const value = String(cur[key]);
        if(!acc[value]) {
            acc[value] = [];
        }
        acc[value].push(cur);
        return acc;
    }, {});
}

// function groupingFunction<T, K extends keyof T>(data: T[], key: K): Partial<Record<string | number | symbol, T[]>> {
//     return Object.groupBy(data, (item) => item[key] as PropertyKey);
// }

const newData = groupingFunction(data, 'name');

console.log(newData);