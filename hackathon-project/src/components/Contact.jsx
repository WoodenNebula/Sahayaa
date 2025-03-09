import Header from "./Header";
import Footer from "./Footer";

export default function Contact(props) {
  return (
    <>
      <Header handleClick={props.handleClick} />
      <div className="contact-form">
        <h2 className="contact-us">Contact Us</h2>
        <form action="POST">
          <label htmlFor="email" className="form-label">Email</label>
          <input id="email" type="email" placeholder="johndoe@example.com" />
          <label htmlFor="username" className="form-label">Username</label>
          <input type="username" id="username" placeholder="John Doe" />
          <label htmlFor="feedback" className="form-label">Message</label>
          <textarea
            name="feedback"
            id="feedback"
            placeholder="We are grateful to your service..."
            rows="5"
            cols="50"
            class="fixed-textarea"
          ></textarea>
          <input type="submit" className="buy-now-btn" value="Submit" />
        </form>
      </div>
      <Footer />
    </>
  );
}
