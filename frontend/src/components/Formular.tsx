function Formular() {
  const hSubmit = (evt) => {
    evt.preventDefault(); //no redirection to another page link
    console.log(evt.currentTarget); //target[0]
    const formData = new FormData(evt.currentTarget);
    fetch("http://localhost:30000/eq_catalog", {
      method: "POST",
      body: formData,
    });
  };

  return (
    <>
      <h2>Share your experience with us</h2>
      <form onSubmit={hSubmit}>
        <label>
          Title
          <input type="text" name="title" />
        </label>
        <label>
          {" "}
          Content
          <textarea name="name"></textarea>
        </label>
        <button type="submit">Submit</button>
      </form>
    </>
  );
}

export default Formular;
