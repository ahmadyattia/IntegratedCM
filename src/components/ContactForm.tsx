import styles from "../styles/ContactForm.module.css";
import CTABtn from "./CTABtn";

const ContactForm = () => {
  return (
    <section className={styles["section"]}>
      <h1 className={styles["header"]}>Contact Us</h1>
      <form action="">
        <div>
          <label htmlFor="name">
            Name <span className={styles["asterisk"]}>*</span>
          </label>
          <input id="name" type="text" />
        </div>
        <div>
          <label htmlFor="email">
            Email <span className={styles["asterisk"]}>*</span>
          </label>
          <input id="email" type="text" />
        </div>
        <div>
          <label htmlFor="message">
            Message <span className={styles["asterisk"]}>*</span>
          </label>
          <textarea id="message" className={styles["message-input"]} />
        </div>
        <CTABtn name="Submit" />
      </form>
    </section>
  );
};

export default ContactForm;
