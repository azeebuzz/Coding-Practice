function moveZerostoEnd(arr) {
    if (!arr || arr.length === 0) return [];

    let slow = 0; // Tracks the next available seat for a non-zero number

    // fast starts at 0 so non-zero values already at the front aren't scrambled
    for (let fast = 0; fast < arr.length; fast++) {
        // !== 0 catches both positive and negative numbers
        if (arr[fast] !== 0) {
            [arr[fast], arr[slow]] = [arr[slow], arr[fast]]; // Swap non-zero forward, 0 moves back
            slow++; // Advance to the next seat
        }
    }

    return arr;
}

console.log(moveZerostoEnd([0, 1, -1, 0, 2])); // [ 1, -1, 2, 0, 0 ]