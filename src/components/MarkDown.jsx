import ReactMarkdown from "react-markdown";

const Markdown = ({ content }) => {
  return (
    <div className=" border p-4 rounded bg-white w-full dark:text-white dark:bg-zinc-900 ">
      <ReactMarkdown>
        {content  || "Nothing to preview"}
      </ReactMarkdown>
    </div>
  );
};

export default Markdown;
