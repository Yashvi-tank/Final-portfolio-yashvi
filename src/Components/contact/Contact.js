import React, { useRef, useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import "./contact.css";

const Contact = () => {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    emailjs.init(process.env.REACT_APP_EMAILJS_PUBLIC_KEY);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");

    emailjs
      .sendForm(
        process.env.REACT_APP_EMAILJS_SERVICE_ID,
        process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
        formRef.current
      )
      .then(() => {
        setStatus("sent");
        formRef.current.reset();
      })
      .catch(() => setStatus("error"));
  };

  return (
    <section id="contact">
      <h5>Get In Touch</h5>
      <h2>Contact Me</h2>

      <div className="container contact__container">
        <form ref={formRef} onSubmit={handleSubmit} className="contact__form">
          <input type="text" name="from_name" placeholder="Your Full Name" required />
          <input type="email" name="reply_to" placeholder="Your Email" required />
          <textarea name="message" rows="7" placeholder="Your Message" required />
          <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Send message"}
          </button>

          {status === "sent" && <p className="contact__note success">Thanks! I’ll get back to you soon.</p>}
          {status === "error" && <p className="contact__note error">Something went wrong. Try again.</p>}
        </form>
      </div>
    </section>
  );
};

export default Contact;
