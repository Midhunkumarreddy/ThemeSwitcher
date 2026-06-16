import React from "react";

const MemoizedPanel = () => {
  console.log("Rendered once");

  return (
    <div className="card">
      <h3>Memoized panel</h3>

      <p>
        This card does not subscribe to theme
        context.
      </p>
    </div>
  );
};

export default React.memo(MemoizedPanel);