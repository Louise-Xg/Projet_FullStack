import type { SubmitEvent } from "react";
import styles from "../styles/Formular.module.css";

function Formular() {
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
  };

  return (
    <>
      <h2>Share your experience with us</h2>
      <form onSubmit={hSubmit}>
        <label>
          Username
          <input type="text" name="username" />
        </label>
        <label>
          Message
          <textarea name="content"></textarea>
        </label>
        <button type="submit" className={styles.submitbutton}>
          Submit
        </button>
      </form>
    </>
  );
}

export default Formular;
