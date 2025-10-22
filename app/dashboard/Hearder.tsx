import Link from "next/link";
import React from "react";

const Hearder = () => {
  return (
    <div className="flex gap-5 boder-b-2 m-10 py-4 text-xl">
      <Link href={"/dashboard"}>Dashboard</Link>
      <Link href={"/dashboard/settings"}>Setting</Link>
    </div>
  );
};

export default Hearder;
