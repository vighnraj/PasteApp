import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useSearchParams } from 'react-router-dom';
import { addToPastes, updateToPastes } from '../redux/pasteSlice'; 

function Home() {
  const [title, setTitle] = useState('');
  const [value, setValue] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();
  const allPastes = useSelector((state)=>state.paste.pastes)


  

  function createPaste(){
       const paste = {
        title: title,
        content: value,
        _id: pasteId || Date.now().toString(36),
        createAt: new Date().toISOString(),
       }
       if(pasteId){
          //Update
          dispatch(updateToPastes(paste))
       }
       else{
         //Create
         dispatch(addToPastes(paste))
       }

       setTitle('');
       setValue('');
       setSearchParams({});
  }
   useEffect(() => {
            if(pasteId){
            const paste = allPastes.find((p)=>p._id===pasteId)
            setTitle(paste.title)
            setValue(paste.content)
            }
       }, [pasteId]);
  
  return (
    <div>
      <div className='flex flex-row gap-7 place-content-between'>
       <input className='p-1 rounded-xl mt-3 bg-black w-[50%] pl-4'
              type="text"
              placeholder='Enter Title Here'
              value={title}
              onChange={(e)=>setTitle(e.target.value)}
              />
              <button className='p-2 rounded-xl mt-3' onClick={createPaste}>{
                pasteId?"Upadate My Paste":"Create My Paste"
                }</button>
        </div>
        <div className='mt-8'>
            <textarea
            className='bg-black rounded-xl mt-4 min-w-[400px] p-4'
               value={value}
               placeholder='Enter content Here.............'
               onChange={(e)=>setValue(e.target.value)}
               rows={20}
            />
        </div>
    </div>
  )
}

export default Home
