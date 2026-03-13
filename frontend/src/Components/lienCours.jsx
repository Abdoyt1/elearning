import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [nameToDelete, setNameToDelete] = useState("");
  const navigate = useNavigate();

  // Charger les utilisateurs depuis l'API
  useEffect(() => {
    axios.get("http://localhost:5000/api/users")
      .then(res => setUsers(res.data))
      .catch(err => console.error(err));
  }, []);

  // Supprimer par nom
  const handleDelete = async (e) => {
    e.preventDefault();
    try {
      await axios.delete(`http://localhost:5000/api/users/${nameToDelete}`);
      // Mettre à jour la liste
      setUsers(users.filter(u => u.name !== nameToDelete));
      setSelectedUser(null);
      setNameToDelete("");
      // Redirection vers /user
      navigate("/user");
    } catch (err) {
      console.error("Erreur suppression :", err);
    }
  };

  return (
    <div>
      <h2>Liste des utilisateurs</h2>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            {user.name}{" "}
            <button onClick={() => setSelectedUser(user)}>
              Supprimer
            </button>
          </li>
        ))}
      </ul>

      {selectedUser && (
        <form onSubmit={handleDelete}>
          <h3>Supprimer l’utilisateur</h3>
          <p>Nom sélectionné : {selectedUser.name}</p>
          <input
            type="text"
            value={nameToDelete}
            onChange={(e) => setNameToDelete(e.target.value)}
            placeholder="Entrez le nom à supprimer"
            required
          />
          <button type="submit">Confirmer la suppression</button>
          <button type="button" onClick={() => setSelectedUser(null)}>
            Annuler
          </button>
        </form>
      )}
    </div>
  );
};

export default Users;
