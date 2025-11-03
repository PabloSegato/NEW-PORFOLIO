import { useState } from "react";
import "../styles/ContactForm.modules.css";

const ContactMeApp = () => {
  const [inputValue, setInputValue] = useState({
    name: "",
    email: "",
    mobile: "",
    message: "",
  });
  const handleChange = (event) => {
    const { name, value } = event.target;

    setInputValue((inputValue) => ({ ...inputValue, [name]: value }));
    console.log(inputValue);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(inputValue);
  };

  return (
    <div className="CONTAINER_FORM">
      <form
        onSubmit={handleSubmit}
        action={"https://formspree.io/f/xldoowzl"}
        method="POST"
      >
        <div className="NAME_INPUT">
          <label> Name: </label>
          <input type="text" required name="name" onChange={handleChange} />
        </div>
        <div className="EMAIL_INPUT">
          <label> Email: </label>
          <input type="text" required name="email" onChange={handleChange} />
        </div>
        <div className="MOBILE_INPUT">
          <label> Mobile: </label>
          <input type="text" required name="mobile" onChange={handleChange} />
        </div>
        <div className="MESSAGE_INPUT">
          <label>Message</label>
          <textarea onChange={handleChange} name="message"></textarea>
        </div>
        <button type="submit">Send</button>
      </form>
    </div>
  );
};

export default ContactMeApp;
