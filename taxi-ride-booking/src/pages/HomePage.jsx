import { Link } from "react-router-dom";
import ServiceCard from "../components/ServiceCard";
import services from "../data/services";
import styles from "./HomePage.module.css";

function HomePage() {
  const featuredServices = services.filter((service) => service.featured).slice(0, 3);

  // Simple “fleet” display. These are NOT real car models — just classes people understand.
  const fleetClasses = [
    {
      id: "standard-sedan",
      title: "Standard Sedan",
      details: "Comfortable city rides • Up to 3 passengers",
    },
    {
      id: "black-suv",
      title: "Black SUV",
      details: "Extra space for luggage • Up to 5 passengers",
    },
    {
      id: "accessible-ride",
      title: "Accessible Ride",
      details: "Mobility-friendly option • Request accommodations",
    },
    {
      id: "group-van",
      title: "Group Van",
      details: "Perfect for groups • Great for airport and event runs",
    },
  ];

  // “Popular routes” tiles — we’re not pretending distances/times are real.
  const popularAirportRuns = [
    {
      id: "downtown-airport",
      title: "Downtown Denver to Denver International Airport",
      description: "Smooth terminal transfers with clear pickup timing and luggage support.",
    },
    {
      id: "dtc-airport",
      title: "DTC (Denver Tech Center) to Denver International Airport",
      description: "Professional airport transfers for business travel and early departures.",
    },
    {
      id: "cherry-creek-airport",
      title: "Cherry Creek to Denver International Airport",
      description: "Comfortable rides from central neighborhoods to the airport, pre-booked and reliable.",
    },
  ];

  // Short, original testimonials (avoid real names to keep it clean and safe).
  const testimonials = [
    {
      id: "t1",
      quote: "Driver arrived early and the ride was quiet and smooth. Exactly what I wanted.",
      author: "Business traveler",
    },
    {
      id: "t2",
      quote: "Easy booking and clear updates. Felt professional from start to finish.",
      author: "Local rider",
    },
    {
      id: "t3",
      quote: "Airport pickup was painless. We were moving within minutes.",
      author: "Frequent flyer",
    },
    {
      id: "t4",
      quote: "Clean car, calm ride, no drama. Exactly what I want for Denver traffic.",
      author: "Downtown commuter",
    },
    {
      id: "t5",
      quote: "The accessible ride option made the trip easier for our family.",
      author: "Denver resident",
    },
    {
      id: "t6",
      quote: "Courier delivery was quick and straightforward. Would use again.",
      author: "Small business owner",
    },
  ];

  const serviceAreas = [
    "Downtown Denver",
    "LoDo",
    "RiNo",
    "Capitol Hill",
    "Cherry Creek",
    "Highland",
    "Five Points",
    "Washington Park",
    "DTC (Denver Tech Center)",
    "Aurora",
    "Lakewood",
    "Arvada",
    "Westminster",
    "Thornton",
    "Centennial",
    "Englewood",
    "Littleton",
    "Parker",
    "Commerce City",
    "Golden",
    "Broomfield",
    "Greenwood Village",
    "Boulder",
  ];

  return (
    <section className={styles.pageSection}>
      {/* HERO */}
      <div className={styles.heroSection}>
        <p className={styles.heroTag}>Denver-ready rides</p>
        <h1 className={styles.heroTitle}>Book your next ride in under a minute.</h1>
        <p className={styles.heroText}>
          Book_A_Taxi helps you get across Denver, to Denver International Airport (DEN), and everywhere in between
          with clean vehicles and reliable drivers.
        </p>

        <div className={styles.heroButtons}>
          <Link className={styles.primaryButton} to="/book">
            Book a Ride
          </Link>
          <Link className={styles.secondaryButton} to="/services">
            View Services
          </Link>
        </div>
      </div>

      {/* TRUST BAR */}
      <div className={styles.trustBar}>
        <p>4.9/5 average rating</p>
        <p>Licensed Denver Metro Area drivers</p>
        <p>24/7 live support</p>
      </div>

      {/* FEATURED SERVICES */}
      <div className={styles.sectionBlock}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Featured Services</h2>
          <Link className={styles.sectionLink} to="/services">
            See all services →
          </Link>
        </div>

        <div className={styles.featuredGrid}>
          {featuredServices.map((service) => (
            <ServiceCard
              key={service.id}
              serviceTitle={service.title}
              serviceDescription={service.description}
              startingPrice={service.startingPrice}
            />
          ))}
        </div>
      </div>

      {/* FLEET CLASSES */}
      <div className={styles.sectionBlock}>
        <h2 className={styles.sectionTitle}>Our Fleet</h2>
        <p className={styles.sectionSubtext}>Comfort, privacy, and clean rides — choose the vibe that fits your trip.</p>

        <div className={styles.fleetGrid}>
          {fleetClasses.map((fleetClass) => (
            <article className={styles.fleetCard} key={fleetClass.id}>
              <h3 className={styles.fleetTitle}>{fleetClass.title}</h3>
              <p className={styles.fleetDetails}>{fleetClass.details}</p>
              <Link className={styles.fleetCta} to="/book">
                Book a Ride
              </Link>
            </article>
          ))}
        </div>
      </div>

      {/* POPULAR AIRPORT RUNS */}
      <div className={styles.sectionBlock}>
        <h2 className={styles.sectionTitle}>Popular Denver International Airport (DEN) Runs</h2>
        <p className={styles.sectionSubtext}>Quick pre-booked rides to and from Denver International Airport.</p>

        <div className={styles.airportGrid}>
          {popularAirportRuns.map((airportRun) => (
            <article className={styles.airportCard} key={airportRun.id}>
              <h3 className={styles.airportTitle}>{airportRun.title}</h3>
              <p className={styles.airportText}>{airportRun.description}</p>
              <Link className={styles.airportButton} to="/book">
                Book a Ride
              </Link>
            </article>
          ))}
        </div>
      </div>

      {/* TESTIMONIALS */}
      <div className={styles.sectionBlock}>
        <h2 className={styles.sectionTitle}>Rated 5 stars by riders</h2>
        <p className={styles.sectionSubtext}>Short feedback from travelers and locals who want a smoother ride.</p>

        <div className={styles.testimonialsGrid}>
          {testimonials.map((testimonial) => (
            <figure className={styles.testimonialCard} key={testimonial.id}>
              <p className={styles.stars} aria-label="5 out of 5 stars">
                ★★★★★
              </p>
              <blockquote className={styles.quote}>&ldquo;{testimonial.quote}&rdquo;</blockquote>
              <figcaption className={styles.author}>— {testimonial.author}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* SERVICE AREAS */}
      <div className={styles.sectionBlock}>
        <h2 className={styles.sectionTitle}>Popular areas we serve</h2>
        <p className={styles.sectionSubtext}>
          We cover Denver neighborhoods, nearby suburbs, and Denver International Airport. Need something
          custom? Book and leave a note.
        </p>

        <div className={styles.areaList}>
          {serviceAreas.map((areaName) => (
            <span className={styles.areaPill} key={areaName}>
              {areaName}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HomePage;
