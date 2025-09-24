import React, { useState, useEffect } from "react";
import { MdEdit, MdOutlineDeleteForever } from "react-icons/md";
import './App.css';

import { db, auth } from "./firebase";
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  query,
  where
} from "firebase/firestore";
import { onAuthStateChanged, signOut } from "firebase/auth";

import Login from "./components/Login";

function ToDoFormAndList({ user }) {
  const [itemText, setItemText] = useState("");
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchTodos = async () => {
      try {
        const todosCol = collection(db, "todos");
        const q = query(todosCol, where("uid", "==", user.uid));
        const todoSnapshot = await getDocs(q);
        const todos = todoSnapshot.docs.map(doc => ({
          id: doc.id,
          text: doc.data().text
        }));
        setItems(todos);
      } catch (error) {
        console.error("Error fetching todos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTodos();
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!itemText.trim() || !user) return;

    try {
      const newItem = { text: itemText, uid: user.uid };
      const docRef = await addDoc(collection(db, "todos"), newItem);
      setItems(prevItems => [...prevItems, { id: docRef.id, ...newItem }]);
      setItemText("");
    } catch (error) {
      console.error("Error adding todo:", error);
      alert("Failed to add todo.");
    }
  };

  const removeItem = async (id) => {
    try {
      await deleteDoc(doc(db, "todos", id));
      setItems(prevItems => prevItems.filter(item => item.id !== id));
    } catch (error) {
      console.error("Error deleting todo:", error);
      alert("Failed to delete todo.");
    }
  };

  const editItem = (id) => {
    const editedItem = items.find(item => item.id === id);
    if (!editedItem) return;

    setItemText(editedItem.text);
    removeItem(id);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={itemText}
          onChange={(e) => setItemText(e.target.value)}
          placeholder="Write a new todo here"
        />
        <input type="submit" value="Add" />
      </form>

      {loading && <p>Loading...</p>}

      <ul>
        {items.map(item => (
          <li key={item.id}>
            {item.text}
            <span className="edit" onClick={() => editItem(item.id)}>
              <MdEdit />
            </span>
            <span className="delete" onClick={() => removeItem(item.id)}>
              <MdOutlineDeleteForever />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Banner() {
  return <h1>Todo App With Firebase</h1>;
}

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div id="root">
      <Banner />
      {!user ? (
        <Login />
      ) : (
        <>
          <p>
            Welcome, {user.email}
            <button onClick={() => signOut(auth)}>Logout</button>
          </p>
          <ToDoFormAndList user={user} />
        </>
      )}
    </div>
  );
}

export default App;
