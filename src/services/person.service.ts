export type Person = {
  name: string;
  age: number;
};

export function getDefaultPerson(): Person {
  return {
    name: "John Doe",
    age: 30
  };
}
