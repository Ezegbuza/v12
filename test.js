const test = require("node:test");
const assert = require("node:assert/strict");
const getMonthName = require("./Quiz");

test("returns January for 1", () => {
  assert.equal(getMonthName(1), "January");
});

test("returns May for 5", () => {
  assert.equal(getMonthName(5), "May");
});

test("returns December for 12", () => {
  assert.equal(getMonthName(12), "December");
});