import type { SubmitEvent } from "react";
import { toast } from "react-toastify";
// import { useNavigate } from "react-router";

function EditFeedbacks() {
  // const navigate = useNavigate();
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
    // navigate("/feedbacks");
  };

  return (
    <section>
      <h3>A mistake? Want to modify your previous feedback?</h3>

      <form onSubmit={hSubmit}>
        <p> Feedback ID </p>
        <input type="number" name="id" required />

        <p> Username </p>
        <input type="text" name="username" required />

        <p>
          Edit your previous message
          <textarea name="message" required></textarea>
        </p>

        <button type="submit">Submit</button>
      </form>
    </section>
  );
}

export default EditFeedbacks;
