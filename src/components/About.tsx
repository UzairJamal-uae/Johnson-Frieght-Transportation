export default function About() {
return (

<section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-black text-black">What makes us <span className="text-blue-600">Different?</span></h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Johnson Freight Transportation LLC was founded in Augusta, Georgia, by Devante Johnson after more than 15 years of hands-on experience in logistics. His background spans both sides of the loading dock. He loaded and unloaded trailers in the warehouse, ran local less-than-truckload (LTL) pickup and delivery routes, drove over the road (OTR), hauled flatbed freight, and transported crude oil in the Bakken and Permian. From a multi-stop delivery route to a tanker loading facility, he saw how a decision made before dispatch could shape the rest of a driver’s day.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                That experience shapes how Johnson Freight plans each shipment. For bulk chemicals, the team confirms product compatibility, tanker requirements, and what the driver needs to know before entering the plant. Even a few pallets moving LTL deserve the same attention. Knowing whether the receiver has a dock or needs a liftgate can make the difference between a completed delivery and a second trip.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Johnson Freight brings that same care to the people counting on the load. Shippers have a direct contact who knows what’s moving, has confirmed the details with the carrier, and picks up the phone when plans change. That’s how the company builds long-term relationships, one shipment at a time.
              </p>
              <div className="pt-8 border-t border-gray-100">
                <p className="font-bold text-black">Devante Johnson</p>
                <p className="text-blue-600 font-medium">Owner & Founder</p>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80" 
                alt="Freight Logistics" 
                className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -left-6 bg-blue-600 p-8 rounded-2xl text-white shadow-xl">
                <p className="text-4xl font-black">15+</p>
                <p className="text-xs font-bold uppercase tracking-widest">Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

);

};