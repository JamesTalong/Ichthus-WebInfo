import { batangas, malabon } from "../assets/images";

const StoreDirectory = () => {
  return (
    <section className="max-container py-12">
      <h3 className="font-palanquin text-center text-4xl font-bold mb-4">
        Store
        <span className="text-orange-600"> Directory </span>
      </h3>
      <p className="m-auto mt-4 max-w-lg text-center info-text">
        Visit our store locations to explore a wide range of technology products
        including CPUs, GPUs, motherboards, RAM, and more at Ichthus Technology.
      </p>
      <div className="mt-16 flex flex-col lg:flex-row items-center justify-around gap-14">
        <div className="relative rounded-lg -skew-x-6  -translate-y-6 hover:-translate-y-1 hover:-translate-x-0 hover:skew-x-0  w-full max-w-sm p-2 bg-black card-compact hover:bg-base-200 transition-all duration-200 shadow-lg hover:shadow-md">
          <figure className="w-full h-64">
            <img
              src={malabon}
              alt="Malabon Branch"
              className="w-full h-full object-cover rounded-lg border border-opacity-5"
            />
          </figure>
          <div className="absolute text-neutral-50 bottom-4 left-4 px-4 bg-orange-600 opacity-80">
            <h4 className="font-bold text-lg text-black">
              Malabon - Main Office
            </h4>
            <p className="text-sm opacity-80 text-black line-clamp-2">
              28 C. Arellano St., San Agustin, District 1, <br />
              Malabon City, Philippines 1470 <br />
              <span className="font-medium">(02) 8 351-3821</span>
            </p>
          </div>
        </div>

        {/* Batangas Branch */}
        <div className="relative rounded-lg -skew-x-6  hover:-translate-y-1 hover:-translate-x-0 hover:skew-x-0  w-full max-w-sm p-2  bg-orange-600 card-compact hover:bg-base-200 transition-all duration-200 shadow-lg hover:shadow-md">
          <figure className="w-full h-64">
            <img
              src={batangas}
              alt="Batangas Branch"
              className="w-full h-full object-cover rounded-lg border border-opacity-5"
            />
          </figure>
          <div className="absolute bg-black text-neutral-50 bottom-4 left-4 px-4 opacity-80">
            <h4 className="font-bold text-lg text-white">Batangas Branch</h4>
            <p className="text-sm opacity-80 line-clamp-2">
              343 Luta Norte, Malvar, Batangas <br />
              <span className="font-medium">(043) 341-9524</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StoreDirectory;
