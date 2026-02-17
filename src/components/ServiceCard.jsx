const ServiceCard = ({ imgURL, label, subtext }) => {
  return (
    <div className="p-6 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
      <div className="flex justify-center mb-4">
        <img src={imgURL} alt={label} className="h-16 w-16 object-contain" />
      </div>
      <h3 className="text-xl font-bold text-center text-white mb-3">{label}</h3>
      <p className="text-white text-left text-sm leading-relaxed">
        {subtext.split("\n").map((str, idx) => (
          <span key={idx}>
            {str}
            <br />
          </span>
        ))}
      </p>
    </div>
  );
};

export default ServiceCard;
