const Newsletter = () => {
  return (
    <section className="py-24 bg-[#FFF4F5]">

      <div className="max-w-[900px] mx-auto px-5 text-center">

        <p className="uppercase tracking-[5px] text-[#E9899E] text-sm font-semibold mb-4">
          Stay Updated
        </p>

        <h2 className="text-4xl lg:text-5xl font-bold text-[#222] mb-6">
          Subscribe To Our Newsletter
        </h2>

        <p className="text-gray-600 text-lg leading-8 max-w-[700px] mx-auto mb-10">
          Get exclusive fashion updates, latest collections,
          and special discounts directly in your inbox.
        </p>

        {/* Input */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-[650px] mx-auto">

          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-6 py-5 rounded-2xl border border-[#EFE5E5] outline-none focus:border-[#E9899E] bg-white text-[#333]"
          />

          <button className="bg-[#E9899E] hover:bg-[#d87086] transition text-white px-10 py-5 rounded-2xl font-semibold">
            Subscribe
          </button>

        </div>

      </div>
    </section>
  );
};

export default Newsletter;