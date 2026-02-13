import { useState, useEffect } from "react";
import ContactItem from "./ContactItem";
import ContactForm from "./ContactForm";
import "./App.css";

function App() {
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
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
if (!name.trim() || !phone.trim()) {
  setError("Name and phone cannot be empty");
  return;
}

if (!/^[0-9]+$/.test(phone)) {
  setError("Phone must contain only numbers");
  return;
}

setError("");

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

const filteredContacts = contacts
  .filter((contact) =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase())
  )
  .slice()
  .sort((a, b) => {
    if (sortOrder === "asc") {
      return a.name.localeCompare(b.name);
    } else {
      return b.name.localeCompare(a.name);
    }
  });


return (
  <div className="container">
    <div className="card">
      <h1>Contact Manager</h1>

      <ContactForm
        name={name}
        phone={phone}
        setName={setName}
        setPhone={setPhone}
        handleSubmit={handleSubmit}
        editingIndex={editingIndex}
      />

      {error && <p className="error">{error}</p>}

      <div className="controls">
        <button
          className="sort-btn"
          onClick={() =>
            setSortOrder(sortOrder === "asc" ? "desc" : "asc")
          }
        >
          Sort: {sortOrder === "asc" ? "A → Z" : "Z → A"}
        </button>

        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <ul className="list">
        {filteredContacts.map((c, index) => (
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
  </div>
);
}

export default App;
