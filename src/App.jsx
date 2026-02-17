import { HashRouter as Router, Routes, Route } from "react-router-dom";
import { Nav } from "./components";
import {
  StoreDirectory,
  Footer,
  Hero,
  PopularProducts,
  Services,
  WhoWeAre,
  IndustryPartners,
  WhyIchthus,
} from "./sections";
import Delivery from "./sections/FooterInfo/Delivery";
import PaymentFAQ from "./sections/FooterInfo/PaymentFAQ";
import PrivacyPolicy from "./sections/FooterInfo/PrivacyPolicy";
import PurchasePolicies from "./sections/FooterInfo/PurchasePolicies";
import TermsAndConditions from "./sections/FooterInfo/TermsAndConditions";
import WarrantyInformation from "./sections/FooterInfo/WarrantyInformation";
import Hardware from "./sections/hardware/Hardware";
import ContactUs from "./components/ContactUs";
import Software from "./sections/software/Software";
import HumanResource from "./components/Solutions/HumanResource";
import PointOfSales from "./components/Solutions/PointOfSales";
import ParkingSystem from "./components/Solutions/ParkingSystem";

const App = () => {
  return (
    <Router>
      <main className="relative bg-white text-slate-800">
        <Nav />
        <Routes>
          <Route
            path="/"
            element={
              <>
                {/* IMPROVEMENT: Consistent and generous section padding */}
                <section className="pt-28 pb-16 lg:pt-0 lg:pb-20">
                  <Hero />
                </section>
                <section className="py-20 lg:py-28">
                  <WhyIchthus />
                </section>
                <section className="py-20 lg:py-28 bg-slate-50">
                  <Services />
                </section>
                <section className="py-20 lg:py-28">
                  <WhoWeAre />
                </section>
                {/* IMPROVEMENT: Use a dark background for contrast and emphasis */}
                <section className="py-20 lg:py-28 bg-slate-900 text-white">
                  <PopularProducts />
                </section>
                <section className="py-20 lg:py-28 bg-slate-50">
                  <StoreDirectory />
                </section>
                <section className="py-20 lg:py-28">
                  <IndustryPartners />
                </section>
              </>
            }
          />
          {/* Define routes for footer info pages */}
          <Route path="/delivery" element={<Delivery />} />
          <Route path="/paymentFAQ" element={<PaymentFAQ />} />
          <Route path="/privacyPolicy" element={<PrivacyPolicy />} />
          <Route path="/purchasePolicies" element={<PurchasePolicies />} />
          <Route path="/terms" element={<TermsAndConditions />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/hardware" element={<Hardware />} />
          <Route path="/software" element={<Software />} />
          <Route path="/hr7" element={<HumanResource />} />
          <Route path="/pos" element={<PointOfSales />} />
          <Route path="/parkingSystem" element={<ParkingSystem />} />

          <Route
            path="/warrantyInformation"
            element={<WarrantyInformation />}
          />
        </Routes>
        <Footer />
      </main>
    </Router>
  );
};

export default App;
