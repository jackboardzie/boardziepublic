import Image from "next/image";

const Block1 = () => {
  return (
    <>
      <div className="col-lg-5">
        <h2 className="text-30 fw-600">About Boardzie Drone Services</h2>
        <p className="mt-5">
          Premium Aerial Photography & Videography for Billboards
        </p>
        <p className="text-dark-1 mt-60 lg:mt-40 md:mt-20">
          Boardzie Drone Services provide high-quality aerial photography and
          videography tailored for billboard advertising. Our expert drone
          operators ensure stunning visuals that enhance your billboard
          marketing campaigns.
          <br />
          <br />
          Currently, our services are available in the United Kingdom, Ireland,
          and Western Europe. However, we also have trusted partnerships with
          experienced drone operators across North America, specializing in
          billboard media production.
          <br />
          <br />
          Whether you need aerial footage for marketing, inspections, or
          analytics, Boardzie Drone Services deliver top-tier results with
          precision and efficiency.
        </p>
        <a href="/contact" className="mt-4 text-blue-600 fw-500">Contact us today to get started!</a>
      </div>
      {/* End .col */}

      <div className="col-lg-6">
        <Image
          width={400}
          height={400}
          src="/img/general/about_drone_page.jpg"
          alt="Drone capturing billboard"
          className="rounded-full w-100"
        />
      </div>

      {/* End .col */}
    </>
  );
};

export default Block1;
