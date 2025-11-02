const user = {
  name: "Veronika",
  age: 19,
  job: "Frontend developer",
};

// Get all property descriptors to see initial configuration
const descriptors = Object.getOwnPropertyDescriptors(user);
console.log(descriptors);

// Modify the 'name' property descriptors
Object.defineProperty(user, "name", {
  writable: false,
  enumerable: false,
  configurable: false,
});

console.log(user.name); //Veronika

// Attempt to modify the property value
user.name = "Alice";

console.log(user.name); //Veronika (unchanged)

// Demonstrate non-enumerable property
for (let key in user) {
  console.log(user[key]); //19, Frontend developer (name is missing)
}

// Attempt to delete the property
delete user.name;
console.log(user.name); //Veronika (still exists)

// Attempt to modify property descriptor
user.name.writable = true;
user.name = "Katrin";
console.log(user.name); //Veronika (remains unchanged)
const descriptor = Object.getOwnPropertyDescriptor(user, "name");
console.log(descriptor); // writable: false
