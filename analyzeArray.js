export function analyzeArray(arr) {
    const obj = {};

    obj.average = arr.reduce((prev, cur) => prev += cur) / arr.length;
    obj.min = arr.sort()[0];
    obj.max = arr.sort()[arr.length-1];
    obj.length = arr.length;

    return obj;
}