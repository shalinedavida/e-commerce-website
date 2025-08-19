import { ChevronRight } from "lucide-react";
import Image from "next/image";


export default function Home() {
  return (
    <div  className="ml-34 mt-10 ">
      <div>
        <div className="flex items-center gap-14">
     <h1>Women's  Fashion  </h1>
     <ChevronRight />
        </div>
    <div className="flex items-center gap-14">
   <h1>Men's  Fashion </h1>
   <ChevronRight />
    </div>
    <h1>Electronics </h1>
    <h1>Home & LifeStyle </h1>
    <h1>Medicine </h1>
    <h1>Sports & Outdoor</h1>
    <h1>Baby's & Toy's </h1>
    <h1>Groceries & Pets </h1>
    <h1>Health & Beauty</h1>
    </div>
    <div className=" ml-100 -mt-52">
      <Image src="/phone.png" alt="iphone" width={800} height={500} />
    </div>

   
    </div>
  );
}
