export function sortByPriceDESC (array) {
    return array.sort((a, b) => b - a)
}

export function sortByPriceASC (array) {
    return array.sort((a, b) => a - b)
}

export function sortAlphabeticallyASC(array) {
    return array.sort();
}

export function sortAlphabeticallyDESC(array) {
    return array.sort((one, two) => (one > two ? -1 : 1));
}