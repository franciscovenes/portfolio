import { useState } from "react";
import emailjs from "@emailjs/browser";

const SERVICE_ID = "service_djzm0sd";
const TEMPLATE_ID = "template_rsf159m";
const PUBLIC_KEY = "wKopj_zqZaixgto8p";

const EMPTY_CONTACT_STATE = {
  sender: "",
  email: "",
  subject: "",
  message: "",
  recipient: "Francisco",
};

export default function Contact() {
  const [contact, setContact] = useState(EMPTY_CONTACT_STATE);

  const [sendMessage, setSendMessage] = useState(null);
  const [sendStatus, setSendStatus] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setContact((prevContact) => ({
      ...prevContact,
      [name]: value,
    }));
  }

  async function submitMessage(e) {
    e.preventDefault();
    setSendStatus(true);
    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, contact, {
        publicKey: PUBLIC_KEY,
      });
      setSendMessage("Message sent successfully :)");
      setContact(EMPTY_CONTACT_STATE);
    } catch (error) {
      console.error("EmailJS error:", error.status, error.text);
      setSendMessage(
        "There was an error and your message could not be sent :( Please, try again!",
      );
    }

    setSendStatus(false);
  }
  return (
    <div id="contact" className="contact--container">
      <h2 className="section--title">Contact</h2>
      <p className="summary">
        Feel free to contact me. I will get back to you as soon as possible 😊
      </p>
      <form onSubmit={submitMessage}>
        <label htmlFor="contact--form--name">Name: </label>
        <input
          id="contact--form--name"
          type="text"
          value={contact.sender}
          onChange={handleChange}
          name="sender"
          required
        ></input>
        <label htmlFor="contact--form--email">Email:</label>
        <input
          id="contact--form--email"
          type="email"
          value={contact.email}
          onChange={handleChange}
          name="email"
          required
        ></input>
        <label htmlFor="contact--form--subject">Subject:</label>
        <input
          id="contact--form--subject"
          type="text"
          value={contact.subject}
          onChange={handleChange}
          name="subject"
          placeholder="Enter a subject..."
          required
        ></input>
        <label htmlFor="contact--form--message">Message:</label>
        <textarea
          id="contact--form--message"
          placeholder="Enter your message..."
          onChange={handleChange}
          value={contact.message}
          name="message"
          required
        />
        <button disabled={sendStatus}>
          {sendStatus ? "Sending message..." : "Send"}
        </button>
        {sendMessage && <p>{sendMessage}</p>}
      </form>
    </div>
  );
}
