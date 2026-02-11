import { useState, useEffect } from "react";
import ContactItem from "./ContactItem";

function App() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);
  const [contacts, setContacts] = useState(() => {
    try {
      const saved = localStorage.getItem("contacts");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Parse error", e);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  const handleSubmit = (e) => {
  e.preventDefault();

  if (editingIndex !== null) {
    const updated = [...contacts];
    updated[editingIndex] = { name, phone };
    setContacts(updated);

    // 🔴 BẮT BUỘC RESET Ở ĐÂY
    setEditingIndex(null);
  } else {
    setContacts([...contacts, { name, phone }]);
  }

  // reset form (đặt CHUNG, không đặt trong if)
  setName("");
  setPhone("");
};


  const handleDelete = (index) => {
    setContacts(contacts.filter((_, i) => i !== index));
  };

  const handleEdit = (index) => {
  setName(contacts[index].name);
  setPhone(contacts[index].phone);
  setEditingIndex(index);
};

  return (
    <div style={{ padding: 20 }}>
      <h1>My Contact App</h1>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <button type="submit">
  {editingIndex !== null ? "Update" : "Add"}
</button>

      </form>

      <ul>
        {contacts.map((c, index) => (
  <ContactItem
    key={index}
    contact={c}
    isEditing={editingIndex === index}
    onDelete={() => handleDelete(index)}
    onEdit={() => handleEdit(index)}
  />
))}

      </ul>
    </div>
  );
}

export default App;
