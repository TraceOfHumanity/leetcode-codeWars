function peopleWithAgeDrink(old) {
  switch (true) {
    case old < 14:
      return "drink toddy";
    case old < 18:
      return "drink coke";
    case old < 21:
      return "drink beer";
    default:
      return "drink whisky";
  }
}

console.log(peopleWithAgeDrink(13));
console.log(peopleWithAgeDrink(14));
console.log(peopleWithAgeDrink(18));
console.log(peopleWithAgeDrink(21));
console.log(peopleWithAgeDrink(30));
