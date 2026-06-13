import "./Pages.css";

function Contact() {
  return (
    <div className="page-container">
      <h1>Contact Us</h1>

      <p>If you have any questions, feel free to reach out to us.</p>

      <div className="contact-box">
        <p><strong>Email:</strong> support@petstore.com</p>
        <p><strong>Phone:</strong> +91 98765 43210</p>
        <p><strong>Location:</strong> Kerala, India</p>
      </div>

      <h3>Send us a message</h3>

      <form className="contact-form">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" rows="4"></textarea>
        <button type="submit">Send</button>
      </form>
    </div>
  );
}

export default Contact;
