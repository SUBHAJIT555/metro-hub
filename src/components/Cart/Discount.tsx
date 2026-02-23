import React from "react";

const Discount = () => {
  return (
    <div className="lg:max-w-[670px] w-full">
      <form>
        {/* <!-- coupon box --> */}
        <div className="bg-white rounded-xl border-[3px] border-[var(--brutal-border-color)] brutal-box">
          <div className="border-b-2 border-[var(--brutal-border-color)] py-5 px-4 sm:px-5.5 bg-[var(--brutal-bg)]">
            <h3 className="font-black text-[var(--brutal-black)] uppercase tracking-tight">Have any discount code?</h3>
          </div>

          <div className="py-8 px-4 sm:px-8.5">
            <div className="flex flex-wrap gap-4 xl:gap-5.5">
              <div className="max-w-[426px] w-full">
                <input
                  type="text"
                  name="coupon"
                  id="coupon"
                  placeholder="Enter coupon code"
                  className="rounded-xl border-2 border-[var(--brutal-border-color)] bg-white font-medium text-[var(--brutal-black)] placeholder:text-[var(--brutal-black)]/50 w-full py-2.5 px-5 outline-none duration-200 focus:shadow-[2px_2px_0_0_var(--brutal-border-color)]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex font-black text-[var(--brutal-black)] bg-[var(--brutal-yellow)] border-2 border-[var(--brutal-border-color)] py-3 px-8 rounded-xl brutal-btn hover:bg-[var(--brutal-primary)]"
              >
                Apply Code
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Discount;
