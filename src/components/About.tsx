export default function About() {
return (

<section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-black text-black">What makes us <span className="text-blue-600">Different?</span></h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Johnson Freight is not just a freight broker, we're a trusted chemical and industrial logistics partner. In chemical and industrial logistics, one mistake can mean costly very high, That's why Johnson Freight goes beyond simply booking loads. We combine deep chemical logistics expertise, hazmat transportation knowledge, rigorous carrier vetting, and a compliance-first approach to ensure every shipment moves safely.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Our team communicates proactively, understands the works as an extension of your business. As we continue our journey toward becoming an asset-based chemical transportation provider, our commitment remains the same: building long-term partnerships that help your operation run with confidence.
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