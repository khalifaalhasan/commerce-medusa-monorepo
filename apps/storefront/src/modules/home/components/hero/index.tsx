const Hero = () => {
  return (
    <section className="min-h-screen bg-[#F7F7F7] p-4 md:p-8 flex items-center justify-center font-sans">
      <div className="w-full max-w-[1400px] flex flex-col gap-6">
        
        {/* --- TOP ROW: 2 Columns --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Top Left: Main Copy & Stats */}
          <div className="flex flex-col justify-between rounded-[32px] bg-white p-8 md:p-12 min-h-[500px]">
            <div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-[#111111] leading-[1.1]">
                Unleash Your Style<br />
                Shop the Latest<br />
                Trends
              </h1>
              <p className="mt-6 max-w-md text-gray-500 text-sm md:text-base leading-relaxed">
                Discover the latest trends & express your style effortlessly. Shop exclusive collections with premium designs, just for you!
              </p>
              
              {/* Action Buttons */}
              <div className="mt-8 flex items-center gap-3">
                <button className="rounded-full bg-[#1A1A1A] px-8 py-3.5 text-sm font-medium text-white transition hover:bg-black">
                  Shop Now
                </button>
                <button className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1A1A1A] text-white transition hover:bg-black">
                  <ArrowUpRight />
                </button>
              </div>
            </div>

            {/* Bottom Stats Section */}
            <div className="mt-16 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div>
                <h3 className="text-3xl font-semibold text-[#111111]">25 Million+</h3>
                <p className="mt-2 max-w-[280px] text-xs text-gray-500 leading-relaxed">
                  Real reviews from our happy customers! See what fashion lovers are saying about our quality, style, and service.
                </p>
              </div>
              
              {/* Overlapping Avatars */}
              <div className="flex items-center">
                {[
                  "https://i.pravatar.cc/100?img=1",
                  "https://i.pravatar.cc/100?img=11",
                  "https://i.pravatar.cc/100?img=5",
                  "https://i.pravatar.cc/100?img=3"
                ].map((src, idx) => (
                  <img 
                    key={idx}
                    src={src} 
                    alt="Customer avatar" 
                    className={`h-12 w-12 rounded-full border-2 border-white object-cover ${idx !== 0 ? '-ml-4' : ''}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Top Right: Big Model Image */}
          <div className="relative rounded-[32px] overflow-hidden bg-[#D8E6ED] min-h-[500px]">
            <img
              src="/hero/hero.jpg"
              alt="Male model wearing jacket"
              className="absolute inset-0 h-full w-full object-cover object-top mix-blend-multiply"
            />
          </div>
        </div>

        {/* --- BOTTOM ROW: 3 Columns --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[300px]">
          
          {/* Bottom Left: Detail Image */}
          <div className="rounded-[32px] overflow-hidden bg-gray-200">
            <img 
              src="https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=600&q=80" 
              alt="Jacket detail"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Bottom Middle: Rack Image */}
          <div className="rounded-[32px] overflow-hidden bg-gray-200">
            <img 
              src="https://images.unsplash.com/photo-1550639525-c97d455acf70?auto=format&fit=crop&w=600&q=80" 
              alt="Jackets on rack"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Bottom Right: Mini CTA Card */}
          <div className="flex flex-col items-center justify-center rounded-[32px] bg-white p-8 text-center">
            <h3 className="text-2xl font-semibold text-[#111111] leading-tight">
              Models wearing<br />full outfits
            </h3>
            <button className="mt-6 rounded-full bg-[#1A1A1A] px-6 py-2.5 text-xs font-medium text-white transition hover:bg-black">
              Explore more
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};

// Reusable SVG Icon biar JSX lo tetep clean
const ArrowUpRight = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17l9.2-9.2M17 17V7H7" />
  </svg>
);

export default Hero;