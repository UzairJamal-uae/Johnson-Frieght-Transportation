{/*const partners = [
  {
    id: 1,
    name: "Alliance For Chemical Distribution",
    description:
      "Johnson Freight is proud to be part of the Alliance for Chemical Distribution, staying connected with industry peers and standards.",
    logo: "/images/partners/acd.png",
    position: "right",
  },
  {
    id: 2,
    name: "Society of Cosmetic Chemists",
    description:
      "A proud member of the Society of Cosmetic Chemists, Johnson Freight stays engaged with peers and trends shaping our industry.",
    logo: "/images/partners/scc.png",
    position: "left",
  },
  {
    id: 3,
    name: "Houston Chemical Association",
    description:
      "Johnson Freight is a proud member of the Houston Chemical Association, engaging with regional members and also offering industry expertise!",
    logo: "/images/partners/hca.png",
    position: "right",
  },
    {
    id: 4,
    name: "South Carolina Manufacturers + Commerce",
    description:
      "Johnson Freight is proud to be part of the South Carolina Manufacturers for Chemical Distribution, staying connected with industry peers and standards.",
    logo: "/images/partners/scm.png",
    position: "left",
  },
];

export default function Partners() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28 overflow-hidden">

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        {/*<div className="text-center mb-16 lg:mb-24">

          <h2 className="text-blue-600 font-bold uppercase tracking-[0.2em] text-sm mb-4">
            Johnson Freight's Partners
          </h2>

          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-6">
            Who Is Johnson Freight Working With?
          </h3>

          <p className="text-gray-500 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
            Johnson Freight works with trusted partners and businesses to
            provide reliable, efficient freight solutions. We build strong
            relationships to ensure smooth transportation and timely
            deliveries for every shipment.
          </p>

         </div>

        {/* Partners List */}
        {/*<div className="space-y-16 sm:space-y-20 lg:space-y-24">

          {partners.map((partner) => (

            <div
              key={partner.id}
              className={`flex flex-col ${
                partner.position === "left"
                  ? "lg:flex-row"
                  : "lg:flex-row-reverse"
              } items-center justify-between gap-8 lg:gap-16 min-h-[180px]`}
            >

              {/* Partner Logo */}
              {/*<div className="w-full lg:w-1/2 flex justify-center items-center">

                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="w-full max-w-[360px] h-[150px] sm:h-[180px] object-contain"
                />

              </div>

              {/* Partner Information */}
              {/*<div
                className={`w-full lg:w-1/2 flex flex-col justify-center ${
                  partner.position === "left"
                    ? "lg:items-end lg:text-right"
                    : "lg:items-start lg:text-left"
                } text-center`}
              >

                <h4 className="text-gray-900 font-bold text-lg sm:text-xl mb-3">
                  {partner.name}
                </h4>

                <p className="text-gray-500 text-sm sm:text-base leading-relaxed max-w-xl">
                  {partner.description}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}*/}



const partners = [
  {
    id: 1,
    name: "Alliance for Chemical Distribution",
    shortName: "ACD",
    logo: "/images/partners/acd.png",
  },
  {
    id: 2,
    name: "Houston Chemical Association",
    shortName: "HCA",
    logo: "/images/partners/hca.png",
  },
  {
    id: 3,
    name: "South Carolina Manufacturers & Commerce",
    shortName: "SCM",
    logo: "/images/partners/scm.png",
  },
  {
    id: 4,
    name: "Society of Cosmetic Chemists",
    shortName: "SCC",
    logo: "/images/partners/scc.png",
  },
];

export default function Partners() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <div className="text-center mb-14 lg:mb-16">

          <h2 className="text-blue-600 font-bold uppercase tracking-[0.2em] text-sm mb-4">
            Industry Associations
          </h2>

          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-6">
            Connected With Our Industry
          </h3>

          <p className="text-gray-500 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
            Johnson Freight maintains connections with respected
            industry associations and business organizations,
            strengthening our industry relationships and commitment
            to professional freight transportation.
          </p>

        </div>

        {/* Association Logos */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8 items-center">

          {partners.map((partner) => (

            <div
              key={partner.id}
              className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 h-52 flex items-center justify-center hover:shadow-lg hover:border-blue-100 transition-all duration-300"
            >

              <img
                src={partner.logo}
                alt={partner.name}
                title={partner.name}
                className="w-full h-full max-h-36 object-contain"
              />

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}
