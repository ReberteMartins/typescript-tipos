let id: (number | string);
id = 1;
console.log(id)

id = 'teste';
console.log(id)

const findById = (id: (string | number)): (string | number) => id;
console.log(findById(id))