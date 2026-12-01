const person1 = {
    name: "John Doe",
    age: 30,
    isAdmin: true,
};

const person2: Person = {
    name: "Jane Smith",
    age: 28,
    isAdmin: true,
};

type Person = {
  name: string;
  age: number;
  isAdmin?: boolean;
};

function checkIfBothAdmin(person1: Person, person2: Person): string {
    return person1.isAdmin && person2.isAdmin;
}

const returnValue = checkIfBothAdmin(person1, person2);