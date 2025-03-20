import Image from "next/image";

const Block1 = () => {
  return (
    <>
      <div className="col-lg-5">
        <h2 className="text-30 fw-600">About Boardzie.com</h2>
        <p className="mt-5">The ultimate platform for billboard advertising</p>
        <p className="text-dark-1 mt-60 lg:mt-40 md:mt-20">
          Boardzie is your go-to solution for seamless and impactful outdoor advertising. Whether you're a brand looking for high-visibility placements or an advertiser seeking premium locations, Boardzie connects you with top-tier billboards across the USA.  
          <br />
          <br />
          With a vast network of digital and static billboards, real-time availability, and competitive pricing, we make billboard advertising simple, efficient, and effective. Our user-friendly platform lets you browse locations, book instantly, and maximize your brand’s reach effortlessly. Elevate your marketing game with Boardzie – where visibility meets opportunity.
        </p>
      </div>
      {/* End .col */}

      <div className="col-lg-6">
        <Image
          width={400}
          height={400}
          src="/img/general/about_page_billboard.jpg"
          alt="Billboard advertising"
          className="rounded-4 w-100"
        />
      </div>
      {/* End .col */}
    </>
  );
};

export default Block1;
