import Link from "next/link";

import { ticketsPath } from "@/app/_path/path";

const Hompage = () => {
  return (
    <>
      <h1 className="text-2xl">Home page one </h1>;
      <Link href={ticketsPath} className="undeline text-6xl">
        go to the tickets
      </Link>
    </>
  );
};

export default Hompage;
