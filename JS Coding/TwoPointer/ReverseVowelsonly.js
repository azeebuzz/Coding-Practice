function reverseVowels(str) {
    if (typeof str !== 'string') return null;

    const arr = str.split('');
    const vowels = new Set('aeiouAEIOU');

    let left = 0;
    let right = arr.length - 1;

    while (left < right) {
        if (!vowels.has(arr[left])) {
            left++;
        } else if (!vowels.has(arr[right])) {
            right--;
        } else {
            [arr[left], arr[right]] = [arr[right], arr[left]];
            left++;
            right--;
        }
    }

    return arr.join('');
}

console.log(reverseVowels('amoeba'));
