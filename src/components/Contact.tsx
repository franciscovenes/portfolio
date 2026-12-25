import { useState, type ChangeEvent, type SubmitEvent } from "react";
import emailjs from "@emailjs/browser";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const EMPTY_CONTACT_STATE = {
  sender: "",
  email: "",
  subject: "",
  message: "",
  recipient: "Francisco",
};

const EMAIL_JS_CONFIG_READY = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

export default function Contact() {
  const [contact, setContact] = useState(EMPTY_CONTACT_STATE);

  const [sendMessage, setSendMessage] = useState<string | null>(null);
  const [sendStatus, setSendStatus] = useState(false);

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    setSendMessage(null);
    const { name, value } = e.target;

    setContact((prevContact) => ({
      ...prevContact,
      [name]: value,
    }));
  }

  async function submitMessage(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) return;

    const honey = e.currentTarget.elements.namedItem("website");

    if (honey instanceof HTMLInputElement && honey.value) {
      setSendMessage("Message sent successfully :)");
      setContact(EMPTY_CONTACT_STATE);
      honey.value = "";
      return;
    }

    setSendMessage(null);
    setSendStatus(true);

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, contact, {
        publicKey: PUBLIC_KEY,
        blockHeadless: true,
        limitRate: {
          throttle: 30000,
        },
      });
      setSendMessage("Message sent successfully :)");
      setContact(EMPTY_CONTACT_STATE);
    } catch (error) {
      if (import.meta.env.DEV) console.error(error);

      setSendMessage(
        "There was an error and your message could not be sent :( You can reach me at francisco.venes@gmail.com instead.",
      );
    } finally {
      setSendStatus(false);
    }
  }
  return (
    <div id="contact" className="contact--container">
      <h2 className="section--title">Contact</h2>
      <p className="summary">
        Feel free to contact me. I will get back to you as soon as possible 😊
      </p>
      {!EMAIL_JS_CONFIG_READY && (
        <p>
          The contact form is unavailable right now. You can reach me at
          francisco.venes@gmail.com.
        </p>
      )}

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
        <div className="contact--form--website" aria-hidden="true">
          <label htmlFor="contact--form--website">Leave this field empty</label>
          <input
            id="contact--form--website"
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <button disabled={sendStatus || !EMAIL_JS_CONFIG_READY}>
          {sendStatus ? "Sending message..." : "Send"}
        </button>
        <p role="status">{sendMessage}</p>
      </form>
    </div>
  );
}
