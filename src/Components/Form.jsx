export default function Form() {
  return (
    <div className=" md:w-[450px] md:h-[600px] mr-10 p-4 flex flex-col  gap-15">
      <div>
        <h1 className="text-[40px] font-bold text-black  mb-2">
          Personal info
        </h1>
        <p className="text-[15px] text-[#9699ab] mb-6">
          Please provide your name, email address, and phone number.
        </p>

        <div className="flex flex-col gap-9">
          <div className="flex flex-col gap-2">
            <label
              className="text-[13px] font-medium text-black"
            >
              Name
            </label>
            <input
              type="text"
              placeholder="e.g. Stephen King"
              className="w-full h-11 rounded-lg border border-[#d6d9e6] px-4 text-sm font-medium text-[#022959] placeholder:text-[#9699ab] focus:outline-none focus:border-[#473dff]"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              className="text-[13px] font-medium text-black"
            >
              Email Address
            </label>
            <input
              type="email"
              placeholder="e.g. stephenking@lorem.com"
              className="w-full h-11 rounded-lg border border-[#d6d9e6] px-4 text-sm font-medium text-[#022959] placeholder:text-[#9699ab] focus:outline-none focus:border-[#473dff]"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              className="text-[13px] font-medium text-black"
            >
              Phone Number
            </label>
            <input
              type="tel"
              placeholder="e.g. +1 234 567 890"
              className="w-full h-11 rounded-lg border border-[#d6d9e6] px-4 text-sm font-medium text-black placeholder:text-[#9699ab] focus:outline-none focus:border-[#473dff]"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end pt-4">
        <button
          className="h-12 px-6 rounded-lg bg-[#022959] text-sm font-medium text-white hover:bg-[#174a8b] transition cursor-pointer"
        >
          Next Step
        </button>
      </div>
    </div>
  );
}