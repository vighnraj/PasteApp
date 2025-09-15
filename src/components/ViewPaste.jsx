import React from 'react';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';

// const {id} = useParams();
// const allPastes = useSelector((state)=>state.pates.pastes)

// const paste = allPastes.filter((p)=>p._id===id)
// console.log("Final paste : ", paste)

const ViewPaste = () => {
  const {id} = useParams();
  const allPastes = useSelector((state)=>state.paste.pastes)
  const paste = allPastes.filter((p)=>p._id===id)[0]
  console.log("Final paste : ", paste)

  return (
    <div>
      
       <div className='flex flex-row gap-7 place-content-between'> 
       <input className='p-1 rounded-xl mt-3 bg-black w-[50%] pl-4'
              disabled
              type="text"
              placeholder='Enter Title Here'
              value={paste.title}
              onChange={(e)=>setTitle(e.target.value)}
              />
              {/* <button className='p-2 rounded-xl mt-3' onClick={createPaste}>{
                pasteId?"Upadate My Past
                }</button> */}
        </div>
        <div className='mt-8'>
            <textarea
            className='bg-black rounded-xl mt-4 min-w-[400px] p-4'
               value={paste.content}
               disabled
               placeholder='Enter content Here.............'
               onChange={(e)=>setValue(e.target.value)}
               rows={20}
            />
        </div>
    </div>
  );
}

export default ViewPaste;
