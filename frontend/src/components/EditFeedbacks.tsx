import type { SubmitEvent } from "react";
import { toast } from "react-toastify";
import styles from "../styles/EditFeedbacks.module.css";

function EditFeedbacks() {
  const hSubmit = async (evt: SubmitEvent<HTMLFormElement>) => {
    evt.preventDefault();

    const formData = new FormData(evt.currentTarget);
    const data = Object.fromEntries(formData);

    await fetch("http://localhost:30000/feedbacks", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    toast.success("Feedback successfully modified!");
    evt.target.reset();
  };

  return (
    <section className={styles.edit_formular_section}>
      <h3 className={styles.title}>
        <span>Made a mistake?</span>
        <span>Want to edit your feedback?</span>
      </h3>

      <form className={styles.edit_formular} onSubmit={hSubmit}>
        <p> Feedback ID: </p>
        <input type="number" name="id" required />

        <p> Username: </p>
        <input type="text" name="username" required />

        <p>Edit your previous message: </p>
        <textarea name="message" required></textarea>

        <button type="submit">Submit</button>
      </form>
    </section>
  );
}

export default EditFeedbacks;
