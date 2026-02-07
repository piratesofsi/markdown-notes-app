const Editarea = ({ note, onChange }) => {

  const handleChange = (field, value) => {
    onChange({
      ...note,
      [field]: value,
    });
  };

  return (
    <div className="space-y-4 w-full  ">

      <input
        value={note.title}
        onChange={e => handleChange("title", e.target.value)}
        placeholder="Enter your title..."
        className="w-full border p-3 rounded  dark:bg-zinc-900 outline-none dark:text-white "

      />

      <textarea
        value={note.content}
        onChange={e => handleChange("content", e.target.value)}
        placeholder="Enter your notes here..."
        className="w-full border p-3 rounded h-64  outline-none dark:bg-zinc-900 dark:text-white "
      />

    </div>
  );
};

export default Editarea;
