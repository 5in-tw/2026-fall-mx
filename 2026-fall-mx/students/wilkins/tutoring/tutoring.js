let list = [0, 1];

function fibSlow(number) {
  if (number > 40) {
    return "TOO SLOW";
  }
  if (number === 0) {
    return 0;
  }
  if (number === 1) {
    return 1;
  }
  return fibSlow(number -1) + fibSlow(number - 2);
}

function fib(number) {
  if (list[number] === undefined) {
    list[number] = fib(number - 1) + fib(number - 2);
  }
  return list[number];
}

function muscular(number) {
  let list = [3, 4];
  list.push(number);
  console.log("list", list);
}
console.log(list);
