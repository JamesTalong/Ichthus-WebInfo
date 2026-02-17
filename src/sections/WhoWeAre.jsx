import { services } from "../constants";
import { ServiceCard } from "../components";

const WhoWeAre = () => {
  return (
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-4">
        <p className="text-center text-gray-600 mb-12">
          Discover our comprehensive range of IT services and products designed
          to meet your business needs.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <ServiceCard key={service.label} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
