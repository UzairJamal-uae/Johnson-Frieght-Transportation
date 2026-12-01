{/*import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";

const performanceData = [
  { name: "Jan", loads: 400, revenue: 2400 },
  { name: "Feb", loads: 300, revenue: 1398 },
  { name: "Mar", loads: 200, revenue: 9800 },
  { name: "Apr", loads: 278, revenue: 3908 },
  { name: "May", loads: 189, revenue: 4800 },
  { name: "Jun", loads: 239, revenue: 3800 },
  { name: "Jul", loads: 349, revenue: 4300 },
];

export default function PerformanceGraphs() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Data Driven</h2>
          <h3 className="text-4xl font-black text-black mb-6">Performance Analytics</h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We maintain transparency through data. Monitor our efficiency and growth metrics in real-time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 shadow-sm">
            <h4 className="text-xl font-bold mb-8">Monthly Load Volume</h4>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#9ca3af" }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#9ca3af" }} />
                  <Tooltip 
                    contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)" }}
                    cursor={{ fill: "#f3f4f6" }}
                  />
                  <Bar dataKey="loads" fill="#2563eb" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 shadow-sm">
            <h4 className="text-xl font-bold mb-8">Revenue Growth Trend</h4>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={performanceData}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#9ca3af" }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#9ca3af" }} />
                  <Tooltip 
                    contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)" }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
*/}




export default function PerformanceGraphs() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">
            Reliable Freight Management
          </h2>

          <h3 className="text-4xl md:text-5xl font-black text-black mb-6">
            How We Handle Your Freight
          </h3>

          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Every shipment deserves careful planning, clear communication,
            and reliable execution. Here's how we manage your freight
            from preparation to final delivery.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Before Pickup */}
          <div className="group bg-gray-50 p-8 md:p-10 rounded-3xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300">

            <div className="flex items-center justify-between mb-8">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 7h13v12H3z" />
                  <path d="M16 11h3l3 3v5h-6z" />
                  <circle cx="7.5" cy="19" r="2" />
                  <circle cx="18.5" cy="19" r="2" />
                  <path d="M7 11h5M7 14h5" />
                </svg>
              </div>

              <span className="text-sm font-bold text-blue-600 tracking-widest uppercase">
                01 / Preparation
              </span>
            </div>

            <h4 className="text-2xl md:text-3xl font-black text-gray-900 mb-5">
              Before Pickup
            </h4>

            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              We confirm the product, equipment, and facility
              requirements before matching the shipment with a
              vetted carrier.
            </p>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex items-center gap-3 text-sm font-semibold text-gray-700">
                <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                Shipment requirements verified
              </div>
              <div className="flex items-center gap-3 text-sm font-semibold text-gray-700 mt-3">
                <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                Equipment and carrier coordination
              </div>
            </div>

          </div>

          {/* From Pickup to Delivery */}
          <div className="group bg-gray-50 p-8 md:p-10 rounded-3xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300">

            <div className="flex items-center justify-between mb-8">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                  <path d="M8 2h8" />
                </svg>
              </div>

              <span className="text-sm font-bold text-blue-600 tracking-widest uppercase">
                02 / Execution
              </span>
            </div>

            <h4 className="text-2xl md:text-3xl font-black text-gray-900 mb-5">
              From Pickup to Delivery
            </h4>

            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              You get pickup confirmation, tracking updates, and a
              call if timing changes. After delivery, we follow up
              with proof of delivery.
            </p>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex items-center gap-3 text-sm font-semibold text-gray-700">
                <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                Pickup confirmation and tracking
              </div>
              <div className="flex items-center gap-3 text-sm font-semibold text-gray-700 mt-3">
                <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                Delivery follow-up and proof of delivery
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
