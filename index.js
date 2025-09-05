// 迭代 表示可以按顺序访问一个集合中的所有元素
// 迭代和遍历的区别在于 迭代是按顺序访问， 遍历是访问所有元素

// iterator 迭代器是一对象 必须包含next方法
// next方法返回一个对象 该对象包含value和done两个属性
// value表示当前的值 done表示是否遍历完成

function createIterator(arr) {
    let i=0;
    return {
        next(){
            return {
                value:arr[i++],
                done:i>arr.length
            }
        }
    }
}

let iterator=createIterator(['a','b','c']);
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());