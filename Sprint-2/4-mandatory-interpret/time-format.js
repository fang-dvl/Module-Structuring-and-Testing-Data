function pad(num) {
  return num.toString().padStart(2, "0");
}

function formatTimeDisplay(seconds) {
  const remainingSeconds = seconds % 60;
  const totalMinutes = (seconds - remainingSeconds) / 60;
  const remainingMinutes = totalMinutes % 60;
  const totalHours = (totalMinutes - remainingMinutes) / 60;

  return `${pad(totalHours)}:${pad(remainingMinutes)}:${pad(remainingSeconds)}`;
}

// You will need to play computer with this example - use the Python Visualiser https://pythontutor.com/visualize.html#mode=edit
// to help you answer these questions

// Questions

// a) When formatTimeDisplay is called how many times will pad be called?
// =============> Every time formatTimeDisplay is called, pad will be called 3 times, once for hours, once for minutes, and once for seconds.

// Call formatTimeDisplay with an input of 61, now answer the following:

// b) What is the value assigned to num when pad is called for the first time?
// =============> The value assigned to num when pad is called for the first time is 0, because totalHours is 0 when the input is 61 seconds.

// c) What is the return value of pad is called for the first time?
// =============> The return value of pad when it is called for the first time is "00", because padStart adds a leading zero to the string representation of 0 to ensure it has at least 2 characters.

// d) What is the value assigned to num when pad is called for the last time in this program?  Explain your answer
// =============> The value assigned to num when pad is called for the last time in this program is 1, because remainingSeconds is 1 when the input is 61 seconds (61 % 60 = 1).

// e) What is the return value assigned to num when pad is called for the last time in this program?  Explain your answer
// =============> The return value of pad when it is called for the last time in this program is "01", because padStart adds a leading zero to the string representation of 1 to ensure it has at least 2 characters.
