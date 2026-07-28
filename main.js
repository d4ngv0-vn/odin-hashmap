import HashMap from "./hashMap.js";
import HashSet from "./hashSet.js";
const test = new HashMap();
test.set('apple', 'red')
test.set('banana', 'yellow')
test.set('carrot', 'orange')
test.set('dog', 'brown')
test.set('elephant', 'gray')
test.set('frog', 'green')
test.set('grape', 'purple')
test.set('hat', 'black')
test.set('ice cream', 'white')
test.set('jacket', 'blue')
test.set('kite', 'pink')
test.set('lion', 'golden')
test.set('grape', 'blue')
console.log(test.has('kite'))

console.log(test.keys())
console.log(test.values())
console.log(test.entries())


test.set('moon', 'silver')

console.log(test.keys())
console.log(test.values())
console.log(test.entries())

test.clear();
console.log(test.entries())

test.set('apple', 'red')
test.set('banana', 'yellow')
test.set('carrot', 'orange')
test.set('dog', 'brown')
test.set('elephant', 'gray')
test.set('frog', 'green')
test.set('grape', 'purple')
test.set('hat', 'black')
test.set('ice cream', 'white')
test.set('jacket', 'blue')
test.set('kite', 'pink')
test.set('lion', 'golden')
test.set('grape', 'blue')

console.log(test.entries())

const set = new HashSet();

set.set('astralis');
set.set('vitality');
set.set('spirit');

set.set('falcon');
set.set('spirit');


console.log(set.keys());