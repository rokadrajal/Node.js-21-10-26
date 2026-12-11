import { Row, Col } from "react-bootstrap";
import { FaSearch, FaTruck, FaRegThumbsUp } from "react-icons/fa";
import "../components/ui/AboutUs.css";

const EVENTS = [
  {
    id: 1,
    icon: <FaSearch />,
    title: "Icon block with text",
    text: "We think about the convenience of your choice. Our products are supplied with star rating that should help hesitant buyers to take a decision. What's more, you can search our site if you want exactly what you are looking for or use a bunch of different filters that will considerably save your time and efforts.",
  },
  {
    id: 2,
    icon: <FaTruck />,
    title: "Delivery to all regions",
    text: "We deliver our goods worldwide. No matter where you live, your order will be shipped in time and delivered right to your door or to any other location you have stated. The packages are handled with utmost care, so the ordered products will be handed to you safe and sound, just like you expect them to be.",
  },
  {
    id: 3,
    icon: <FaRegThumbsUp />,
    title: "The highest quality of products",
    text: "We guarantee the highest quality of the products we sell. Several decades of successful operation and millions of happy customers let us feel certain about that. Besides, all items we sell pass thorough quality control, so no characteristics mismatch can escape the eye of our professionals.",
  },
];

const TEAM = [
  {
    id: 1,
    name: "John Doe",
    image: "/images/AboutUs/about1.png",
    text: "Senior salesman with 15 years of experience. He knows everything about the products he offers.",
  },
  {
    id: 2,
    name: "Jessica Priston",
    image: "/images/AboutUs/about2.png",
    text: "Mega positive shop assistant always ready to help you make the right choice and charm you with a smile.",
  },
  {
    id: 3,
    name: "Sam Kromstain",
    image: "/images/AboutUs/about3.png",
    text: "Wholesale manager. Contact him if you want to buy a batch of the products offered at our store.",
  },
  {
    id: 4,
    name: "Edna Barton",
    image: "/images/AboutUs/about4.png",
    text: "Quality control manager. Her mission is to check the products we ship and settle quality issues if any.",
  },
];

const TESTIMONIALS = [
  {
    id: 1,
    text: "Guys, you rock! Made a purchase at your store recently. The order has been shipped and delivered on time. The quality is superb! The price is quite reasonable. Told all my friends about your excellent service and the variety of choice. I think I'll be your loyal customer in future as well. I wish your store many more years of prosperity.",
    author: "Mary Taba",
  },
  {
    id: 2,
    text: "Thank you again and again! I have experienced the fastest support ever. My order arrived on my door step the following day. Your team is always, friendly and very helpful. You managed to exceed my expectations!",
    author: "Virginia Ubert",
  },
];

export default function AboutUs() {
  return (
    <section className="about-page">
      <div className="about-wrap">
        <h1 className="about-title">ABOUT US</h1>

        <h2 className="about-heading">
          Catering to your requirements, handling your needs with care
        </h2>
        <p className="about-text about-intro">
          Our store is more than just another average online retailer. We sell not only top quality
          products, but give our customers a positive online shopping experience. Forget about
          struggling to do everything at once: taking care of the family, running your business,
          walking your dog, cleaning the house, doing the shopping, etc. Purchase the goods you need
          every day or just like in a few clicks or taps, depending on the device you use to access
          the Internet. We work to make your life more enjoyable.
        </p>

        <h2 className="about-heading">Store events</h2>
        <Row className="g-4 about-events">
          {EVENTS.map((e) => (
            <Col md={4} key={e.id} className="text-center">
              <div className="about-icon">{e.icon}</div>
              <h3 className="about-event-title">{e.title}</h3>
              <p className="about-text">{e.text}</p>
            </Col>
          ))}
        </Row>

        <h2 className="about-heading">Our team</h2>
        <Row className="g-4">
          {TEAM.map((m) => (
            <Col xs={6} lg={3} key={m.id}>
              <img src={m.image} alt={m.name} className="about-photo" loading="lazy" />
              <h3 className="about-member">{m.name}</h3>
              <p className="about-text">{m.text}</p>
            </Col>
          ))}
        </Row>

        <h2 className="about-heading">Testimonials</h2>
        <div className="about-testimonials">
          {TESTIMONIALS.map((t) => (
            <blockquote className="about-quote" key={t.id}>
              <p className="about-text">{t.text}</p>
              <cite>— {t.author}</cite>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}