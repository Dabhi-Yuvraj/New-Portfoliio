// A small version of YDTix's flow: pick seats, request, approve, get a ticket.
export const ROWS = ["A", "B", "C", "D"], PER_ROW = 8, PRICE = 250, LIMIT = 4;
export const start = {taken: ["A3", "A4", "B1", "B5", "B6", "C4", "D7", "D8"], picked: [], step: "pick"};

export function book(state, action) {
  const {taken, picked, step} = state;
  switch (action.type) {
    case "toggle": {
      const {seat} = action;
      if (step !== "pick" || taken.includes(seat)) return state;            // no double booking
      if (picked.includes(seat)) return {...state, picked: picked.filter(s => s !== seat)};
      return picked.length < LIMIT ? {...state, picked: [...picked, seat].sort()} : state;
    }
    case "request": return step === "pick" && picked.length ? {...state, step: "pending"} : state;
    case "approve": return step === "pending" ? {...state, step: "booked", taken: [...taken, ...picked]} : state;
    case "again": return step === "booked" ? {...state, step: "pick", picked: []} : state;
    default: return state;
  }
}
