export default function SellerStories() {
  return (
    <section id="seller-stories-section" className="seller-stories">
      <div className="story-description">
        <h2 className="extra-top-margin">This Month's Featured Seller</h2>
        <p className="extra-bottom-margin">
          Introducing our favorite seller this month, who didn't let his
          physical limits bind him to the ground. He first walked, then ran, and
          now is soaring with his artpieces. He has sold over 20 artpieces with
          a single piece costing an average of Rs. 1999.
        </p>
      </div>
      <div className="story-article">
        <div className="left-container">
          <h3>Mr. Ramesh Barahi</h3>
          <p>
            Ramesh Barahi’s life is a testament to quiet strength in the face of
            relentless hardship. Born with a fragile body that the world often
            overlooks, he refuses to let his disability define him. Though he
            cannot walk freely, his spirit roams through the strokes of his
            paintbrush, turning his pain into beauty. Art is his escape...   <a href="#">Learn More</a>
          </p>
          <button className="support-seller-btn">Support The Seller</button>
        </div>
        <div className="right-container">
          <img
            className="seller-img"
            src="https://english.onlinekhabar.com/wp-content/uploads/2020/01/185A2626.jpg"
            alt="Image of a handwoven thaili"
          />
        </div>
      </div>
    </section>
  );
}
