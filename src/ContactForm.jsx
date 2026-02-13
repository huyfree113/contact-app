function ContactForm({
  name,
  phone,
  setName,
  setPhone,
  handleSubmit,
  editingIndex,
}) {
  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />

      <input
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="Phone"
      />

      <button type="submit">
        {editingIndex !== null ? "Update" : "Add"}
      </button>
    </form>
  );
}

export default ContactForm;
