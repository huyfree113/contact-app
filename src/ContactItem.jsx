function ContactItem({ contact, onDelete, onEdit, isEditing }) {
  return (
    <li
      style={{
        backgroundColor: isEditing ? "#ffeaa7" : "transparent",
        padding: "6px",
        marginBottom: "4px",
      }}
    >
      {contact.name} - {contact.phone}

      <button type="button" onClick={onEdit}>Edit</button>
      <button type="button" onClick={onDelete}>Delete</button>
    </li>
  );
}

export default ContactItem;
