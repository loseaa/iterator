function createFibonacciIterator() {

    let a = 1, b = 1;
    let i = 1;
    return {
        next() {
            let value;
            if (i <= 2)
                value = 1;
            else {
                value = a + b;
            }
            a = b;
            b = value;
            i++;

            let res = {
                value,
                done: false
            }
            return res
        }
    }
}

let fibIterator = createFibonacciIterator();
console.log(fibIterator.next());
console.log(fibIterator.next());
console.log(fibIterator.next());
console.log(fibIterator.next());
console.log(fibIterator.next());
console.log(fibIterator.next());
console.log(fibIterator.next());
console.log(fibIterator.next());
console.log(fibIterator.next());


