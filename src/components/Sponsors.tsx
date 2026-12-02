import '../css/portfolio.css'
const photos = import.meta.glob('/images/sponsors/*', {eager: true, as: 'url'});


const sponsorList = [
  {
    name: 'Jane Street',
    link: 'https://www.janestreet.com/',
    photo: '/images/sponsors/jane-street.png',
  },
]


const Sponsors = () => (
  <div className="content-section">
    <h2>Our Sponsors</h2>

    <div className="row justify-content-center">
      {sponsorList.map((sponsor) => (
        <div className="portfolio-item col-md-4 col-sm-6">
          <div className="portfolio-thumb">
            <a href={sponsor.link}>
              <img src={photos[sponsor.photo]} alt="" />
            </a>
            {/* <div className="portfolio-overlay"> */}
            {/*   <h3>{sponsor.name}</h3> */}
            {/*   <a href={sponsor.link}> */}
            {/*     <i className="fa-solid fa-square-arrow-up-right"></i> */}
            {/*   </a> */}
            {/* </div> */}
          </div>
        </div>
      ))}

    </div>
  </div>
);

export default Sponsors;
