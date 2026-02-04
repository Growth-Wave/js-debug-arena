# 🛠️ JS Debugging Lab: Challenge Series

This repository contains intentional logic errors designed to train developers in "The Art of the Debug." Instead of relying on `console.log`, you are encouraged to use the full power of the VS Code Debugging Suite.

---

## 🎯 Challenge 01: The Termination Failure
**File:** `buggy_script.js`

### 📝 The Scenario
In this exercise, we have a function `calculateGrowth(startValue, targetValue)` that simulates a data growth loop. 

* **The Expectation:** The loop should increment the value until it hits the `targetValue` exactly.
* **The Reality:** While it works for even numbers (e.g., Target 10), it fails to terminate when given specific inputs (e.g., Target 7), creating an infinite loop.

### 🛠️ Debugging Instructions
1.  **Locate the Bug:** Open `buggy_script.js`.
2.  **Set a Breakpoint:** Click in the margin next to the `while (current !== targetValue)` line.
3.  **Launch:** Press `F5` (select Node.js).
4.  **Inspect:** Watch the `current` variable in the **Variables Pane**. Observe how it behaves when the code reaches the "Test 2" execution.
5.  **Step Through:** Use **Step Over (F10)** to see exactly where the logic "jumps" over the target.

### ✅ The Goal
Modify the loop condition or the increment logic so that the function terminates gracefully regardless of whether the target is even or odd.

---

## 🚀 Future Challenges
* **Challenge 02:** Scope & Closures (Coming Soon)
* **Challenge 03:** Async/Await Pitfalls (Coming Soon)

---

## 📂 Submission
Follow your course instructions to submit either a screenshot of your debugger hitting the breakpoint or the corrected `.js` file.