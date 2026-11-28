import { useState } from "react";

function FAQItem({ question, answer }) {
  const [show, setShow] = useState(false);

  function handleShow(e) {
    e.preventDefault();
    setShow(!show);
  }

  return (
    <li className="p-2 m-2 w-fit h-auto border border-slate-400 rounded-sm hover:cursor-pointer">
      <p className="block" onClick={handleShow}>{question} ⬇️</p>
      {show && <p className="text-sm">{answer}</p>}
    </li>
  );
}

export default function FAQ() {
  return (
    <div className="px-5 h-auto w-screen max-w-[95%]">
      <div className="w-full space-y-4 text-center">
        <h2 className="text-2xl font-semibold">Fresh, Clean, and Hassle-Free Laundry – Delivered to Your Doorstep!</h2>
        <p className="text-xl text-wrap ">Frequently Asked Questions (FAQs)</p>
        <ul className="">
          {[
            { "question": "1. How does your laundry service work?", "answer": "data1" },
            { "question": "2. What types of laundry services do you offer?", "answer": "data2" },
            { "question": "3. How long does it take to get my clothes back?", "answer": "data3" }
          ].map((val, id) =>
            <FAQItem key={id} question={val.question} answer={val.answer} />
          )}
        </ul>
      </div>
    </div>
  );
}