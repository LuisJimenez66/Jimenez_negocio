import React from "react";
import { Button } from "../../components/ui/button";

export const Frame = (): JSX.Element => {
  return (
    <main className="bg-[#642beb] w-full min-w-[234px] min-h-[457px] flex flex-col items-center justify-between py-8 px-9">
      <header className="w-full text-center">
        <h1 className="[font-family:'Inter',Helvetica] font-normal text-white text-2xl tracking-[0] leading-[normal]">
          Welcome
        </h1>
      </header>

      <section className="flex flex-col items-center gap-4 flex-1 justify-center">
        <img
          className="w-[198px] h-[327px] object-cover"
          alt="Product Image"
          src="/image-11.png"
        />

        <div className="flex flex-col gap-[5px] w-[149px]">
          <Button className="h-[42px] bg-[#da1feb] hover:bg-[#da1feb]/90 rounded-[50px] text-white text-2xl [font-family:'Inter',Helvetica] font-normal">
            Order
          </Button>

          <Button className="h-[42px] bg-[#da1feb] hover:bg-[#da1feb]/90 rounded-[50px] text-white text-2xl [font-family:'Inter',Helvetica] font-normal">
            Contact
          </Button>

          <Button className="h-[42px] bg-[#da1feb] hover:bg-[#da1feb]/90 rounded-[50px] text-white text-2xl [font-family:'Inter',Helvetica] font-normal">
            Back
          </Button>
        </div>
      </section>
    </main>
  );
};
