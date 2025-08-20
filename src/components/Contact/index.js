import { useEffect, useRef, useState } from "react";

import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import Loader from "react-loaders";
import { ClipLoader } from "react-spinners";
import { toast, ToastContainer } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";
import AnimatedLetters from "../AnimatedLetters";
import "./index.scss";

const Contact = () => {
  const [letterClass, setLetterClass] = useState("text-animate");
  const [loading, setLoading] = useState(false);
  const form = useRef();
  const contactArray = "Contact Me".split("");

  useEffect(() => {
    const timeout = setTimeout(() => {
      setLetterClass("text-animate-hover");
    }, 3000);
    return () => clearTimeout(timeout);
  }, []);

  const sendEmail = async (e) => {
    e.preventDefault();
    setLoading(true);

    const email = form.current.email.value;
    const fullName = form.current.name.value;
    const subject = form.current.subject.value;
    const message = form.current.message.value;

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setLoading(false);
      toast.error("Please enter a valid email address", {
        position: "bottom-center",
        autoClose: 3500,
        theme: "dark",
      });
      return;
    }

    try {
      // Try to send with EmailJS first
      const emailJSAvailable = await checkEmailJSAvailability();
      
      if (emailJSAvailable) {
        await sendWithEmailJS(fullName, email, subject, message);
        toast.success("Message successfully sent!", {
          position: "bottom-center",
          autoClose: 3500,
          theme: "dark",
        });
      } else {
        // If EmailJS is not available, use mailto fallback
        openEmailClient(fullName, email, subject, message);
        toast.info("Opening your email client to send message...", {
          position: "bottom-center",
          autoClose: 3500,
          theme: "dark",
        });
      }
      
      form.current.reset();
    } catch (error) {
      console.error("Email sending error:", error);
      // Fallback to mailto if everything else fails
      openEmailClient(fullName, email, subject, message);
      toast.info("Opening your email client to send message...", {
        position: "bottom-center",
        autoClose: 3500,
        theme: "dark",
      });
    } finally {
      setLoading(false);
    }
  };

  const checkEmailJSAvailability = async () => {
    // Check if EmailJS environment variables are set
    if (!process.env.REACT_APP_EMAIL_SERVICE_ID || 
        !process.env.REACT_APP_TEMPLATE_ID || 
        !process.env.REACT_APP_PUBLIC_KEY) {
      return false;
    }
    
    // You could add additional checks here if needed
    return true;
  };

  const sendWithEmailJS = async (fullName, email, subject, message) => {
    // Use dynamic import to avoid loading EmailJS if not needed
    const { default: emailjs } = await import("@emailjs/browser");
    
    let firstName = fullName.split(" ")[0];
    firstName = firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();

    const templateParams = {
      from_name: fullName,
      from_email: email,
      to_name: "Aftab Alam",
      subject: subject,
      message: message,
      first_name: firstName,
      reply_to: email,
    };

    return emailjs.send(
      process.env.REACT_APP_EMAIL_SERVICE_ID,
      process.env.REACT_APP_TEMPLATE_ID,
      templateParams,
      process.env.REACT_APP_PUBLIC_KEY
    );
  };

  const openEmailClient = (fullName, email, subject, message) => {
    const emailBody = `
Hello Aftab,

${message}

Best regards,
${fullName}
${email}
    `.trim();

    const mailtoLink = `mailto:aftabkld567@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;
    
    // Open email client
    window.location.href = mailtoLink;
  };

  return (
    <>
      <div className="container contact-page">
        <div className="text-zone">
          <h1>
            <AnimatedLetters
              letterClass={letterClass}
              strArray={contactArray}
              idx={15}
            />
          </h1>
          <p>
            I'm open to new opportunities and collaborations! If you're looking
            for someone who can bring fresh ideas and deliver impactful results,
            let's get in touch!
          </p>

          <div className="contact-form">
            <form ref={form} onSubmit={sendEmail}>
              <ul>
                <li className="half">
                  <input placeholder="Name" type="text" name="name" required />
                </li>
                <li className="half">
                  <input
                    placeholder="Email"
                    type="email"
                    name="email"
                    required
                  />
                </li>
                <li>
                  <input
                    placeholder="Subject"
                    type="text"
                    name="subject"
                    required
                  />
                </li>
                <li>
                  <textarea
                    placeholder="Message"
                    name="message"
                    required
                  ></textarea>
                </li>
                <li>
                  <button
                    type="submit"
                    className="flat-button"
                    disabled={loading}
                  >
                    {loading ? <ClipLoader color="#fff" size={20} /> : "SEND"}
                  </button>
                </li>
              </ul>
              <ToastContainer />
            </form>
          </div>
        </div>

        <div className="map-wrap">
          <div className="info-map">
            Aftab Alam,
            <br />
            Mumbai, <br />
            Maharashtra, <br />
            India
            <br />
          </div>
          <MapContainer center={[19.076, 72.8777]} zoom={13}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <Marker position={[19.076, 72.8777]}>
              <Popup>
                Aftab Alam lives here, come over for a cup of coffee :)
              </Popup>
            </Marker>
          </MapContainer>
        </div>
      </div>
      <Loader type="pacman" />
    </>
  );
};

export default Contact;