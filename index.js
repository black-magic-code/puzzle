const create_grid = (size = 3) => {
    const total = size * size;
    const values = generateValue(total);
    const solution = values;
    const shuffle = shuffleValue(values);
    const grid = convertToMatrix(shuffle, size, size);

    return { grid, solution }
}
const generateValue = (n) => {
    const arr = [];
    for (let i = 1; i <= n; i++) {
        arr.push(i);
    }
    return arr;
}
const shuffleValue = (values) => {
    const suffleData = [...values];
    for (let i = suffleData.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [suffleData[i], suffleData[j]] = [suffleData[j], suffleData[i]]
    }
    return suffleData;
}

const convertToMatrix = (arr, rows, cols) => {
    let grid = [];
    let index = 0;
    for (let i = 0; i < rows; i++) {
        let row = [];
        for (let j = 0; j < cols; j++) {
            row.push(arr[index]);
            index += 1;
        }
        grid.push(row);
    }
    return grid;
}
