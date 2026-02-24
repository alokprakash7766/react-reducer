import React from "react";

const Param = () => {
  let numbers = [10, 20, 30, 40, 50];

  let doubled = numbers.map(num => num * 2);
  let greaterThan25 = numbers.filter(num => num > 25);
  let sum = numbers.reduce((total, num) => total + num, 0);
  let allAbove5 = numbers.every(num => num > 5);
  let someAbove45 = numbers.some(num => num > 45);
  let found = numbers.find(num => num > 25);
  let sliced = numbers.slice(1, 4);

  let spliceArray = [...numbers];
  spliceArray.splice(1, 2);

  let pushArray = [...numbers];
  pushArray.push(60);

  let popArray = [...numbers];
  popArray.pop();

  let shiftArray = [...numbers];
  shiftArray.shift();

  let unshiftArray = [...numbers];
  unshiftArray.unshift(5);

  let sortArray = [5, 2, 8, 1];
  sortArray.sort((a, b) => a - b);

  let reverseArray = [...numbers];
  reverseArray.reverse();

  let joined = numbers.join(" - ");
  let newArray = numbers.concat([60, 70]);

  return (
    <div style={{ padding: "20px", fontFamily: "monospace" }}>
      <h2>JavaScript Array Methods Demo</h2>

      <p><b>Original:</b> {numbers.join(", ")}</p>
      <p><b>forEach (×2):</b> {doubled.join(", ")}</p>
      <p><b>map:</b> {doubled.join(", ")}</p>
      <p><b>filter:</b> {greaterThan25.join(", ")}</p>
      <p><b>reduce (Sum):</b> {sum}</p>
      <p><b>every:</b> {allAbove5.toString()}</p>
      <p><b>some:</b> {someAbove45.toString()}</p>
      <p><b>find:</b> {found}</p>
      <p><b>includes 30:</b> {numbers.includes(30).toString()}</p>
      <p><b>slice:</b> {sliced.join(", ")}</p>
      <p><b>splice:</b> {spliceArray.join(", ")}</p>
      <p><b>push:</b> {pushArray.join(", ")}</p>
      <p><b>pop:</b> {popArray.join(", ")}</p>
      <p><b>shift:</b> {shiftArray.join(", ")}</p>
      <p><b>unshift:</b> {unshiftArray.join(", ")}</p>
      <p><b>sort:</b> {sortArray.join(", ")}</p>
      <p><b>reverse:</b> {reverseArray.join(", ")}</p>
      <p><b>join:</b> {joined}</p>
      <p><b>concat:</b> {newArray.join(", ")}</p>

      <h3>All methods executed successfully!</h3>
    </div>
  );
};

export default Param;
