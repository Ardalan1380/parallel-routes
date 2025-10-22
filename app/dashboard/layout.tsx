import React from "react";
import Hearder from "./Hearder";

function dashboardLayout({
  children,
  team,
  analytcs,
}: Readonly<{
  children: React.ReactNode;
  team: React.ReactNode;
  analytcs: React.ReactNode;
}>) {
  return (
    <div className="p-8">
      <Hearder />

      {children}

      <div className="flex gap-4 py-4">
        {team}
        {analytcs}
      </div>
    </div>
  );
}

export default dashboardLayout;
