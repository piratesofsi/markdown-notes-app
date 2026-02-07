import React from 'react'

const Sidebar = ({ notes, activeId, onAdd, onSelect, onDelete }) => {
   // props recieved the data flow from the parent to child then child to parent 
   // this is called state-lifting 
   return (
      <div className='h-screen w-[400px] light:bg-[#F7F5F2] 
      dark:bg-black box-border
 border-r dark:border-gray-700 light:border-gray-300  overflow-y-auto '>
         {/* Notes name  + add note button  */}
         <div className='flex justify-between items-center pb-6 px-7 py-5 border-b dark:border-gray-700 light:border-gray-300'>
            <div className='text-2xl font-bold dark:text-white  '> Notes </div>
            <button className='text-blue-500 cursor-pointer font-bold  ' onClick={onAdd}>Add</button>
         </div>

         {/* title + delete +preview + last modified comes in one box 
     so we can treat is as one  */}

         <div className='flex flex-col gap-3 p-3 '>

            {/* now we will convert this static note in dynamic notes 
       */}

            {
               notes.map(
                  note => (


                     <div
                        key={note.id}
                        onClick={() => onSelect(note.id)}
                        className={`px-7 py-5 rounded-md transition-colors duration-150
  light:hover:bg-gray-200 dark:hover:bg-blue-700 cursor-pointer 
                ${note.id === activeId ? "light:bg-gray-200 dark:bg-blue-700" : ""}`}>

                        {/* div for the title  */}

                        <div className="flex justify-between items-center" >
                           {note.title || "untitled"}
                           <button className='cursor-pointer font-bold' onClick={(e) => {
                              e.stopPropagation();
                              onDelete(note.id);
                           }}>Delete</button>

                        </div>

                        {/* div for content  */}
                        <div className="text-sm text-gray-500 truncate">
                           {note.content || "No content"}
                        </div>

                        {/* last modified */}
                        <div className="text-[12px] text-gray-400">
                           {new Date(note.lastModified).toLocaleString("en-us",
                              {
                                 hour: "numeric",
                                 minute: "numeric",
                                 hour12: true,
                                 day: "numeric",
                                 month: "short",
                                 year: "numeric",
                              }
                           )}
                        </div>


                     </div>


                  )
               )
            }

            {/* static note 1  */}



         </div>






      </div>
   )
}

export default Sidebar
