import { arrowRight } from "../assets/icons";
import { Button } from "../components";
import { itshop } from "../assets/images";

const PopularProducts = () => {
  return (
    <section className="flex justify-between items-center max-xl:flex-col-reverse gap-10 max-container">
      <div className="flex-1">
        <img
          src={itshop}
          alt="Tech Promotion"
          width={773}
          height={687}
          className="object-contain w-full"
        />
      </div>
      <div className="flex flex-1 flex-col">
        <h2 className="text-4xl font-palanquin font-bold">
          <span className="text-orange-600">Power Up </span>
          Your Setup
        </h2>
        <p className="mt-4 info-text">
          Dive into a world of cutting-edge technology with our exclusive deals
          on top-tier CPUs, GPUs, motherboards, and more. Whether you're
          building a new rig or upgrading, we've got you covered.
        </p>
        <p className="mt-6 info-text">
          Discover unbeatable prices and premium quality products that elevate
          your computing experience. Shop now and unlock exceptional value with
          Ichthus Technology.
        </p>
        <div className="mt-11 flex flex-wrap gap-4">
          <a
            className="btn btn-success"
            href="https://itshop.ph/"
            target="_blank"
          >
            <Button label="Shop now" iconURL={arrowRight} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default PopularProducts;
