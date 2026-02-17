import { why } from "../assets/images";
const WhyIchthus = () => {
  return (
    <section
      id="about-us"
      className="flex justify-between items-center max-lg:flex-col gap-10 w-full max-container"
    >
      <div className="flex-1 flex justify-center items-center">
        <img
          src={why}
          alt="product detail"
          width={570}
          height={522}
          className="object-contain"
        />
      </div>
      <div className="flex flex-1 flex-col">
        <h2 className="font-palanquin capitalize text-4xl lg:max-w-lg font-bold">
          WHY <span className="text-orange-600"> ICHTHUS </span> TECHNOLOGY?
        </h2>

        <p className="mt-4 lg:max-w-lg info-text">
          Experience - We have 9 years of combined experience in IT for both
          hardware and software
        </p>
        <p className="mt-4 lg:max-w-lg info-text">
          Personalized Service - We offer personalized service, tailor fit for
          your company’s unique requirements
        </p>
        <p className="mt-6 lg:max-w-lg info-text">
          Industry Partners - We have direct access to hardware distributors,
          allowing us to offer you the best prices
        </p>
      </div>
    </section>
  );
};

export default WhyIchthus;
