import Header from "./Header";
import ReactMarkdown from "react-markdown";
import Footer from "./Footer";
import "./AboutUs.css";

export default function About(props) {
  return (
    <>
      <Header handleClick={props.handleClick} />
      <div className="about-container">
        <section className="hero-section">
          <h1>Sahaaya: Where Hope Meets Help</h1>
          <p>
            Sahaaya is more than just an e-commerce platform—it’s a movement. We
            empower Nepal’s marginalized artisans by providing them with direct
            access to a global market, eliminating unfair middlemen, and
            ensuring they receive the recognition and income they truly deserve.
          </p>
        </section>

        <section className="about-us-section">
          <h2>Why Sahaaya?</h2>
          <p>
            Many skilled artisans in Nepal struggle to sell their work beyond
            local markets, limiting their income and growth. Middlemen often
            take the majority of profits, leaving artisans with barely enough to
            sustain themselves. Financial exclusion further worsens the
            situation, as many lack access to banking or digital payment
            systems. For disabled and marginalized artisans, social stigma
            creates additional barriers, preventing them from reaching a fair
            and supportive marketplace.
          </p>
        </section>

        <section className="features-section">
          <h2>What We Offer</h2>
          <p>
            Sahaaya connects artisans directly with customers, ensuring they
            receive fair earnings for their craftsmanship. Each product tells a
            story, allowing buyers to connect with the artisan behind it. We
            provide secure and simple digital transactions, making financial
            access easy even for those with limited banking options. More than
            just a marketplace, Sahaaya builds a community where artisans,
            buyers, and supporters uplift one another.
          </p>
        </section>

        <section className="future-section">
          <h2>Looking Ahead</h2>
          <p>
            Our vision extends beyond just selling products. We aim to create
            personalized seller portals that showcase each artisan’s journey and
            craftsmanship. A "Seller of the Month" program will highlight
            outstanding artisans, motivating them to expand their work. We will
            introduce digital tools to help artisans track sales, manage
            inventory, and understand customer preferences. Additionally, we
            plan to host workshops and training programs to enhance skills,
            improve financial literacy, and support artisans in mastering
            digital selling techniques.
          </p>
        </section>

        <section className="revenue-section">
          <h2>Sustaining Our Mission</h2>
          <p>
            To keep our platform thriving while ensuring artisans retain the
            majority of their earnings, we apply a modest fee on each sale.
            Additionally, we generate revenue through ethical advertising,
            ensuring that the platform remains accessible and beneficial for all
            without compromising user experience.
          </p>
        </section>

        <section className="cta-section">
          <h2>Be Part of the Change</h2>
          <p>
            Every purchase made on Sahaaya is a step towards economic
            empowerment for Nepal’s artisans. Join us in supporting ethical
            trade, preserving cultural heritage, and creating sustainable
            opportunities. Together, we can transform lives, one handcrafted
            product at a time.
          </p>
        </section>
      </div>
      <Footer />
    </>
  );
}
