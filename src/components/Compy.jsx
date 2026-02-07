import Editarea from "./Editarea";
import Markdown from "./MarkDown";

const Compy = ({ activeNote, onUpdate }) => {
  if (!activeNote)
    return <div className="w-[1150px] flex box-border  light:bg-[#F7F5F2] dark:bg-black dark:text-white justify-center items-center h-[100vh]">Select a note to edit</div>;

  return (
    <div className="flex flex-col w-[1150px] box-border p-10 space-y-8 light:bg-[#F7F5F2] dark:bg-black">

      <Editarea
        note={activeNote}
        onChange={onUpdate}
      />

      <Markdown content={activeNote.content} />

    </div>
  );
};

export default Compy;
