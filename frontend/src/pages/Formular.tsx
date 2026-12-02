import type { SubmitEvent } from "react";
import styles from "../styles/Formular.module.css";
import { useState } from "react";

export type FormularProps = {
  id_earthquake: number;
};

function Formular({ id_earthquake }: FormularProps) {
  //Link receive data to database of backend/
  const hSubmit = (evt: SubmitEvent<HTMLFormElement>) => {
    evt.preventDefault(); //no redirection to another page link //about the type, need to select SubmitEvent react
    //evt.currentTarget === target[0]
    const formData = new FormData(evt.target);
    const data = Object.fromEntries(formData); //is a js object
    fetch("http://localhost:30000/feedbacks", {
      method: "POST",
      headers: { "Content-Type": "application/json" }, //need to be written or else backend cannot read
      body: JSON.stringify(data), //transform js object into a string
    });

    evt.target.reset(); //reset formular content
  };

  //Set the formular visible or not by clicking on it:
  const [isMessageVisible, setIsMessageVisible] = useState<boolean>(false);

  const handleTextClick = () => {
    setIsMessageVisible((prev) => !prev);
  };

  return (
    <section className={styles.formularsection}>
      <h3
        onClick={handleTextClick}
        role="button"
        aria-expanded={isMessageVisible}
        className={styles.titleh3}
      >
        <span>Did you feel it?</span>
        <span>Share your experience with us ▾</span>
      </h3>

      {isMessageVisible && (
        <form className={styles.formular} onSubmit={hSubmit}>
          <div className={styles.id_earthquake_area}>
            <p>About this earthquake n°</p>

            <input
              className={styles.id_earthquake_field}
              type="text"
              name="eq_catalog_id"
              defaultValue={id_earthquake}
              readOnly
            />
          </div>

          <p>Username: </p>
          <input type="text" name="username" required />

          <p>Message: </p>
          <textarea name="message" required></textarea>

          <button type="submit" className={styles.submitbutton}>
            Submit
          </button>
        </form>
      )}
    </section>
  );
}

export default Formular;
