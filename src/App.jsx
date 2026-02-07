import { useEffect, useState } from "react";
import Compy from "./components/Compy";
import Sidebar from "./components/Sidebar";
import { v4 as uuidv4 } from "uuid";
import { Sun, Moon } from "lucide-react";





function App() {



  // so the note items saved in an array 
  // so main handling is done under app.jsx 
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  const [activeId, setActive] = useState(null);
  // active is used to see which note is selected so we can go to direct to that index 
  // and make changes or add 

  // whenever there's a change in my notes js save it in the localstorage 
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);


  // define the structure of the each note 
  // we have id ,title ,content , lastmodified 
  const addNote = () => {
    const newNote = {
      id: uuidv4(),
      title: "untitled",
      content: "",
      lastModified: Date.now(),


    }

    // creating and adding in the new array 
    // as we add a newnote react makes a new array and insert the new one 
    // with old values 
    // adding in new array 
    setNotes(prev => [newNote, ...prev]);

    // also select the current note 
    setActive(newNote.id);


  };


  // deletion 
  const deleteNote = (id) => {
    // we are actually skipping that note which need to be deleted 
    setNotes(prev => prev.filter(note => note.id !== id));

    // now also remove that active for the delted note 
    if (activeId === id) {
      setActive(null);
    }

  }


  // we find the currently active node 


  const activeNote = notes.find(note => note.id === activeId);

  // updated note 
  const updateNote = (updated) => {
    setNotes(prev =>
      prev.map(note =>
        note.id === updated.id
          ? { ...updated, lastModified: Date.now() }
          : note
      )
    );
  };


  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );


  useEffect(() => {
    const root = document.documentElement;

    root.classList.remove("light", "dark");
    root.classList.add(theme);

    localStorage.setItem("theme", theme);
  }, [theme]);




  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };











  return (
    <div className="flex  relative overflow-hidden w-full">
      <Sidebar
        notes={notes}
        activeId={activeId}
        onAdd={addNote}
        onSelect={setActive}
        onDelete={deleteNote}
      // means:
      // Sidebar, here are:
      // the list of notes
      // which note is active
      // a function to create notes
      // a function to select notes

      />




      <Compy
        activeNote={activeNote}
        onUpdate={updateNote}
      />

      <button
        onClick={toggleTheme}
        className="
    fixed top-5 right-5 z-50
    p-2 rounded-full border
    light:bg-white light:text-black light:border-gray-300
    dark:bg-zinc-800 dark:text-white dark:border-zinc-700
    hover:scale-105 transition-all
    shadow-sm
  "
      >
        {theme === "light" ? (
          <Moon size={18} />
        ) : (
          <Sun size={18} />
        )}
      </button>



    </div>
  );
}

export default App;
