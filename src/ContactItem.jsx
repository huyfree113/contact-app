function ContactItem({ contact, onDelete, onEdit, isEditing }) {
  return (
    <li className="contact-item">
  <div>
    <strong>{contact.name}</strong>
    <p>{contact.phone}</p>
  </div>
  <div>
    <button onClick={onEdit}>Edit</button>
    <button onClick={onDelete}>Delete</button>
  </div>
</li>

  );
}

export default ContactItem;
