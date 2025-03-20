const Address = () => {
  const oldaddressContent = [
    {
      id: 3,
      colClass: "col-auto",
      title: "Need live support?",
      content: (
        <>
          {" "}
          <a href="mailto:info@boardzie.com">info@boardzie.com</a>
        </>
      ),
    },
    {
      id: 1,
      colClass: "col-lg-3",
      title: "USA",
      content: (
        <><a href="tel:+1 855 454 9316">+1 855 454 9316</a><br />
          <a href="tel:+1 646 845 1888">+1 646 845 1888</a></>
      ),
    },
    {
      id: 2,
      colClass: "col-auto",
      title: "UK",
      content: (
        <>
          <a href="tel:+4733378901">+44 203582 8218</a>
        </>
      ),
    },
    {
      id: 4,
      colClass: "col-auto",
      title: "Brazil",
      content: (
        <>
          <a href="tel:+00 55 613 550 0485">+00 55 613 550 0485</a>
        </>
      ),
    },
    {
      id: 4,
      colClass: "col-auto",
      title: "Canada",
      content: (
        <>
          <a href="tel:+1 855 454 9316">+1 855 454 9316</a>
        </>
      ),
    },
    {
      id: 4,
      colClass: "col-auto",
      title: "Chile",
      content: (
        <>
          <a href="tel:+00 56 229 382">+00 56 229 382 </a>
        </>
      ),
    },
    {
      id: 4,
      colClass: "col-auto",
      title: "China",
      content: (
        <>
          <a href="tel:+0086 1053 573">+0086 1053 573</a>
        </>
      ),
    },
    {
      id: 4,
      colClass: "col-auto",
      title: "Finland",
      content: (
        <>
          <a href="tel:+00 331 70613014">+00 331 70613014</a>
        </>
      ),
    },
    {
      id: 4,
      colClass: "col-auto",
      title: "France",
      content: (
        <>
          <a href="tel:+00 358 942451827">+00 358 942451827 </a>
        </>
      ),
    },
    {
      id: 4,
      colClass: "col-auto",
      title: "Germany",
      content: (
        <>
          <a href="tel:+0800 181 3949">+0800 181 3949 </a>
        </>
      ),
    },
    {
      id: 4,
      colClass: "col-auto",
      title: "India",
      content: (
        <>
          <a href="tel:+000 800 100 4412">+000 800 100 4412  </a>
        </>
      ),
    },
    {
      id: 4,
      colClass: "col-auto",
      title: "Indonesia",
      content: (
        <>
          <a href="tel:+0062 21 6089 1953">+
            0062 21 6089 1953 </a>
        </>
      ),
    },
    {
      id: 4,
      colClass: "col-auto",
      title: "Ireland",
      content: (
        <>
          <a href="tel:+00353 1 4999 600">+00353 1 4999 600 </a>
        </>
      ),
    },
    {
      id: 4,
      colClass: "col-auto",
      title: "Italy",
      content: (
        <>
          <a href="tel:+00 55 613 550 0485">+00 39 0510545041  </a>
        </>
      ),
    },
    {
      id: 4,
      colClass: "col-auto",
      title: "Japan",
      content: (
        <>
          <a href="tel:+0081 345 208 156">+0081 345 208 156 </a>
        </>
      ),
    },
    {
      id: 4,
      colClass: "col-auto",
      title: "Korea",
      content: (
        <>
          <a href="tel:+0082 02 6433 9523">+0082 02 6433 9523 </a>
        </>
      ),
    },
    {
      id: 4,
      colClass: "col-auto",
      title: "Malaysia",
      content: (
        <>
          <a href="tel:+0060 3898 85104 ">+0060 3898 85104  </a>
        </>
      ),
    },
    {
      id: 4,
      colClass: "col-auto",
      title: "Netherlands",
      content: (
        <>
          <a href="tel:+0031 7077 09339">+0031 7077 09339  </a>
        </>
      ),
    },
    {
      id: 4,
      colClass: "col-auto",
      title: "Philippines",
      content: (
        <>
          <a href="tel:+0063 2 246 9082">+0063 2 246 9082  </a>
        </>
      ),
    },
    {
      id: 4,
      colClass: "col-auto",
      title: "Poland",
      content: (
        <>
          <a href="tel:+00 55 613 550 0485">+00 48 223 075 720   </a>
        </>
      ),
    },
    {
      id: 4,
      colClass: "col-auto",
      title: "Russia",
      content: (
        <>
          <a href="tel:+00 74992718567">+00 74992718567   </a>
        </>
      ),
    },
    {
      id: 4,
      colClass: "col-auto",
      title: "Singapore",
      content: (
        <>
          <a href="tel:+0065 3158 9183">+0065 3158 9183   </a>
        </>
      ),
    },
    {
      id: 4,
      colClass: "col-auto",
      title: "South Africa",
      content: (
        <>
          <a href="tel:+0027 105006259">+0027 105006259   </a>
        </>
      ),
    },
    {
      id: 4,
      colClass: "col-auto",
      title: "Spain",
      content: (
        <>
          <a href="tel:+00 34 93 181 5659">+00 34 93 181 5659   </a>
        </>
      ),
    },
    {
      id: 4,
      colClass: "col-auto",
      title: "Sweden",
      content: (
        <>
          <a href="tel:+00 46 840309978">+00 46 840309978</a>
        </>
      ),
    },
    {
      id: 4,
      colClass: "col-auto",
      title: "Thailand",
      content: (
        <>
          <a href="tel:+0066 21055 765">+0066 21055 765</a>
        </>
      ),
    },

  ];
  const addressContent = [
    {
      id: 3,
      colClass: "col-auto",
      title: "Need live support?",
      content: (
        <>
          {" "}
          <a href="mailto:info@boardzie.com">info@boardzie.com</a>
        </>
      ),
    },
    {
      id: 1,
      colClass: "col-lg-3",
      title: "Phone No",
      content: (
        <><a href="tel:+1 000 000 0000">+1 000 000 0000</a><br />
          <a href="tel:+1 000 000 0000">+1 000 000 0000</a></>
      ),
    },


  ];
  return (
    <>
      {/* {addressContent.map((item,ind) => (
        <div className={`${item.colClass}`} key={ind}>
          <div className="text-14 text-light-1">{item.title}</div>
          <div className="text-18 fw-500 mt-10">{item.content}</div>
        </div>
      ))} */}
      <div className="tabs__content pt-30 js-tabs-content">
        <div className="tabs__pane -tab-item-1 is-tab-el-active">
          <div className="row y-gap-20">
            {addressContent?.map((item) => (
              <div className="w-1/5 lg:w-1/4 md:w-1/3 sm:w-1/2" key={item.id}>
                {/* <a href={`${locale != 'en' ? locale : ''}/${item?.title}`} className="d-block"> */}
                
                  <div className="text-15 fw-500">{item?.title?.toUpperCase()}</div>
                  <div className="text-14 text-light-1">{item?.content}</div>
                {/* </a> */}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Address;
