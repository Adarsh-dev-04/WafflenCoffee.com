import React from "react";
import Navbar from "./Navbar";

function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar/>
      <div>{children}</div>
    </>
  );
}

export default SiteShell;
