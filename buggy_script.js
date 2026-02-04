/**
 * Assignment: Squash the Bug
 * Goal: Find out why the loop never terminates and fix it.
 */

function calculateGrowth(startValue, targetValue) {
  let current = startValue;
  let iterations = 0;

  console.log("Starting calculation...");

  // BUG: If the targetValue is not reached exactly,
  // or if growth logic is flawed, this becomes an infinite loop.
  while (current !== targetValue) {
    iterations++;

    // Simulating some logic
    current += 2;

    console.log(`Iteration ${iterations}: Value is ${current}`);

    // Safety check to prevent crashing the whole system during testing
    if (iterations > 500) {
      console.error("Loop blocked: Logic failure detected.");
      break;
    }
  }

  return iterations;
}

// This call works fine
console.log("Test 1 (Target 10):", calculateGrowth(0, 10));

// BUG TRIGGER: This call will trigger the infinite loop
// because 'current' will jump from 6 to 8, skipping 7.
console.log("Test 2 (Target 7):", calculateGrowth(0, 7));
