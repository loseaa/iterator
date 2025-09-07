function *foo(){
    yield 1;
    console.log(1)
    yield 2;
    console.log(2)
    
}

let it = foo();

for (const element of it) {
    console.log(element);
    
}

// console.log([...foo()]);

function *arr(arr){
    for (const a of arr) {
        yield a;
    }
}
