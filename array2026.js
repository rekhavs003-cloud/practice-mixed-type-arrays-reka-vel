let userProfile = [
  "Arjun",
  32,
  false,
  "Chicago",
  ["traveling", "photography"]
];

// Access values
console.log(userProfile[0]);
console.log(userProfile[4][1]);

// Modify values
userProfile[1] = 33;
userProfile[4].push("gardening");

// Final output
console.log(userProfile);