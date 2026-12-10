import { useState } from "react";

export const TitleDemo = () => {
  const [click, setClicks] = useState(0);

  function increment() {
    setClicks(click + 1);
  }
  return (
    <>
      <div className="stack">
        <div className="button-row">
          <button onClick={() => setClicks(click + 1)}>Clicks: {click}</button>
          <button></button>
        </div>
      </div>
    </>
  );
};
