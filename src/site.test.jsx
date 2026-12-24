import {afterEach, expect, test} from "vitest";
import {cleanup, fireEvent, render, screen} from "@testing-library/react";
import App from "./App.jsx";
import {book, start} from "./booking.js";
import {projects} from "./content.js";
window.matchMedia = () => ({matches: false});
afterEach(cleanup);
const pick = (s, ...seats) => seats.reduce((a, seat) => book(a, {type: "toggle", seat}), s);

test("taken seats cannot be booked, and four is the limit", () => {
  expect(pick(start, "A3").picked).toEqual([]);
  expect(pick(start, "A1", "A2", "A5", "A6", "A7").picked).toEqual(["A1", "A2", "A5", "A6"]);
  expect(pick(start, "A1", "A1").picked).toEqual([]);
});
test("seats are taken only after approval", () => {
  const asked = book(pick(start, "C1"), {type: "request"});
  expect(asked.taken).not.toContain("C1");
  expect(book(asked, {type: "approve"}).taken).toContain("C1");
  expect(book(start, {type: "request"})).toBe(start);
});
test("a seat can be booked on the page and is then taken", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", {name: "B2"}));
  fireEvent.click(screen.getByRole("button", {name: "Request seat"}));
  fireEvent.click(screen.getByRole("button", {name: "Approve as organiser"}));
  expect(screen.getByRole("status").textContent).toContain("B2");
  fireEvent.click(screen.getByRole("button", {name: "Book more seats"}));
  expect(screen.getByRole("button", {name: "B2, taken"}).disabled).toBe(true);
});
test("the page shows every project and contact link without WebGL", () => {
  render(<App />);
  for (const p of projects) expect(screen.getByRole("heading", {name: p.name})).toBeTruthy();
  expect(screen.getByRole("link", {name: "LinkedIn"}).href).toContain("yuvraj-dabhi");
});
