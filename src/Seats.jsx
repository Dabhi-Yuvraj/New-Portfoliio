import {useReducer} from "react";
import {LIMIT, PER_ROW, PRICE, ROWS, book, start} from "./booking.js";

export default function Seats() {
  const [{taken, picked, step}, send] = useReducer(book, start);
  const total = `₹${picked.length * PRICE}`, list = picked.join(", "), many = picked.length > 1;
  return (
    <div className="booking">
      <h3>Try the booking</h3>
      {step !== "booked" ? <>
        <p className="stage-end">Stage</p>
        <div className="seats" role="group" aria-label="Seats">
          {ROWS.map(r => Array.from({length: PER_ROW}, (_, i) => {
            const seat = r + (i + 1), gone = taken.includes(seat);
            return <button key={seat} type="button" aria-pressed={picked.includes(seat)} disabled={gone || step === "pending"}
              data-gone={gone || undefined} aria-label={gone ? `${seat}, taken` : seat} onClick={() => send({type: "toggle", seat})}>{seat}</button>;
          }))}
        </div>
        <div className="next">
          <p aria-live="polite">
            {step === "pending" ? <>Seat{many && "s"} <strong>{list}</strong> requested. The organiser has to approve it.</>
              : picked.length ? <><strong>{list}</strong>, {total}{picked.length === LIMIT && `. ${LIMIT} is the most you can book.`}</> : `Pick up to ${LIMIT} seats.`}
          </p>
          {step === "pending" ? <button type="button" onClick={() => send({type: "approve"})}>Approve as organiser</button>
            : <button type="button" disabled={!picked.length} onClick={() => send({type: "request"})}>Request {many ? "seats" : "seat"}</button>}
        </div>
      </> : <>
        <div className="printed" role="status">
          <div><b>Demo Night</b><span>Seat{many && "s"} {list}</span><span>{total}, confirmed</span></div>
          <strong>{picked.length}</strong>
        </div>
        <button type="button" onClick={() => send({type: "again"})}>Book more seats</button>
      </>}
    </div>
  );
}
