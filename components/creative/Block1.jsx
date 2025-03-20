import Image from "next/image";

const Block1 = () => {
  return (
    <>
      <div className="col-lg-6">
        <Image
          width={400}
          height={400}
          src="/img/general/about_creative_page.jpg"
          alt="Drone capturing billboard"
          className="rounded-xl w-100"
        />
      </div>
      <div className="col-lg-5">
        <h2 className="text-30 fw-600">The Art of Billboard Advertising</h2>
        <p className="mt-5">Transforming Billboards into Public Art</p>
        <p className="text-dark-1 mt-60 lg:mt-40 md:mt-20">
          At Boardzie, we believe that billboards are more than just
          advertisements—they are an integral part of public art.
          <br />
          <br />
          As advertising professionals, we have a responsibility to maintain and
          enhance the public aesthetic. This commitment extends to the quality
          of ad copy displayed, the upkeep of our structures, and the
          preservation of the surrounding environment. While some may see
          billboards as "roadside spam" or eyesores, we see them as
          opportunities to inspire and engage.
          <br />
          <br />
          While Boardzie will never interfere with your creative messaging, we
          encourage all advertisers to approach Out-of-Home (OOH) advertising
          with mindfulness and creativity.
        </p>
        <p className="mt-4 fw-500">
          Contact us today to get connected with an artist who will make your
          billboard stand out from the crowd.
        </p>
        <a href="/contact" className="mt-4 text-blue-600 fw-500">
          Get Started
        </a>
      </div>
      {/* End .col */}

      {/* End .col */}
    </>
  );
};

export default Block1;
