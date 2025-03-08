import Header from "./Header";
import ReactMarkdown from "react-markdown";

export default function About(props) {
  const readMe = `# Segfaulters

**Sahaaya: Where Hope Meets Help**

### About Sahaaya
Sahaaya is a web-based e-commerce platform designed to exclusively feature handicrafts and local goods produced by marginalized artisans in Nepal, particularly those from disabled and disadvantaged communities. Our mission is to ensure economic inclusion, and cultural preservation while empowering artisans to reach a global market through ethical business practices.


### Why This Platform?

- **Limited Access to Market** – Many artisans lack exposure to larger markets and rely on local sales with minimal reach.
- **Exploitation by Middlemen** – Artisans often receive only a small fraction of the final product price due to intermediaries taking unfair profits.
- **Financial Exclusion** – Limited access to banking and digital payment solutions prevents artisans from scaling their businesses.
- **Social Stigma and Discrimination** – Disabled and marginalized artisans face biases that limit their opportunities for fair trade and business growth.


### Key Features

1. **Fair Market Access** – Artisans can directly upload and sell their products on our platform without intermediaries taking unfair cuts.
2. **Artisan Storytelling** – The platform highlights the struggles and journeys of the artisans, bringing awareness to their resilience and craftsmanship.
3. **Buyer's Portal** – Customers can browse and purchase authentic, handcrafted goods while supporting ethical trade.
4. **Secure and Inclusive Transactions** – Simple digital payment options tailored for artisans with limited financial literacy.
5. **Community and Support** – A dedicated section for buyers and supporters to connect with artisans, fostering an inclusive and supportive marketplace.



### Future Plans

- **Seller Portals** – A dedicated space for each artisan, featuring their personal story, their full product catalog, and their best-selling items.
- **Seller of the Month** – A recognition program highlighting outstanding artisans based on sales, craftsmanship, or impact, motivating them to grow their business.
- **Expanded Digital Tools** – Providing artisans with easy-to-use tools for tracking sales, managing inventory, and understanding customer preferences.
- **Training & Workshops** – Educational resources to help artisans improve their craft, financial literacy, and digital selling skills.
- **Partnerships & Global Expansion** – Collaborating with NGOs, fair trade organizations, and international marketplaces to further boost exposure and sales.


### Revenue Generation

- **Platform Fees** – A modest on each product sold, ensuring artisans retain the majority of their earnings while maintaining platform operations.
- **Advertising Revenue** – Ethical and relevant advertisements on the platform to create additional revenue without compromising user experience.

Sahaaya aims to transform the way the world connects with Nepal’s marginalized artisans—ensuring they receive the recognition, respect, and income they deserve.
`;
  return (
    <div className="about-us">
      <Header handleClick={props.handleClick} />
      <div className="readme-info">
        <ReactMarkdown>{readMe}</ReactMarkdown>
      </div>
    </div>
  );
}
