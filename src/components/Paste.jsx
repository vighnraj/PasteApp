import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromPastes } from '../redux/pasteSlice';
import toast from 'react-hot-toast';
import { NavLink } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setSearchTerm] = useState('');
  const dispatch = useDispatch();
  const filterdData = pastes.filter((paste)=> paste.title.toLowerCase().includes(searchTerm.toLowerCase()));
  
  function handleDelete(pasteId){
        dispatch(removeFromPastes(pasteId))
  }
  const navigate = useNavigate();


  return (
    <div>
       <input type="search"
              className='p-2 rounded-xl bg-black border-none mt-5 min-w-[600px]'
              placeholder='search here'
              value={searchTerm}
              onChange={(e)=>setSearchTerm(e.target.value)} />

              <div className='flex flex-col gap-5 mt-5'>
                {
                  filterdData.length > 0 && 
                  filterdData.map(
                    (paste) => {
                      return (
                      <div className='border mt-5' key={paste?._id}>
                        <div>
                          {paste.title}
                        </div>
                        <div>
                          {paste.content}
                        </div>
                        <div className='flex flex-row gap-4 place-content-evenly'>
                          <button onClick={()=> navigate(`/?pasteId=${paste?._id}`)}>Edit</button>
                          <button onClick={() => navigate(`/pastes/${paste?._id}`)}>
                            View
                          </button>
                          <button onClick={()=> handleDelete(paste?._id)}>Delete</button>
                          <button onClick={()=>{
                            navigator.clipboard.writeText(paste?.content)
                            toast.success('Copy to clipboard')
                          }}>Copy</button>
                          <button>Share</button>
                        </div>

                        <div>
                          {paste.createAt}
                        </div>
              
                      </div>
                      )
                    }
                  )
                }
              </div>
    </div>
  );
}

export default Paste;
