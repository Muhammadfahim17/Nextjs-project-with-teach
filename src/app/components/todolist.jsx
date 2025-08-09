'use client'
import Image from "next/image";
import React, { useState } from 'react'
import { Button, Modal } from 'antd';


const Todolist = () => {

  

    let [data,setData] = useState([
        {
            name : 'Hellen Jummy',
            age : "Financial Counselor",
            status : true,
            id  : "1",
            img : "data:image/png;base64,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",
            des : "Lacus vestibulum ultricies mi risus, duis non, volutpat nullam non. Magna congue nisi maecenas elit aliquet eu sed consectetur. Vitae quis cras vitae praesent morbi adipiscing purus consectetur mi."
        },
        {
            name : 'Ralph Edwards',
            age : "Math Teacher",
            status : false,
            id  : "2",
            img : "data:image/png;base64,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",
            des : "Odio rhoncus ornare ut quam. Molestie vel duis quis scelerisque ut id. In tortor turpis viverra sagittis ultrices nisi, nec tortor. Vestibulum, ultrices ultricies neque, hac ultricies dolor."
        },
        {
            name : 'Hellena John',
            age : "Psychology Student",
            status : true,
            id  : "3",
            img : "data:image/png;base64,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",
            des : "Sagittis nunc egestas leo et malesuada urna risus. Morbi proin et cras aliquam. Diam tellus, amet, hac imperdiet. Tellus mi volutpat tellus, congue malesuada sit nisl donec a."
        }
    ])

    function deleteUser(id) {
        data = data.filter((e) => e.id != id)
        setData(data)
    }

    const [isModalOpen, setIsModalOpen] = useState(false);
    let [inpName,setInpName] = useState('')
    let [inpDes,setInpDes] = useState('')
    let [inpLorem,setInpLorem] = useState('')
    let [inpImg,setInpImg] = useState('')

    const showModal = () => {
      setIsModalOpen(true);
    };
  
    const handleOk = () => {
      setIsModalOpen(false);
    };
  
    const handleCancel = () => {
      setIsModalOpen(false);
    };

    function addNewUser() {
      let newUser = {
        name : inpName,
        age : inpDes,
        img : inpImg,
        des : inpLorem,
        id : Date.now(),
        status : true
      }
      setData([...data,newUser])
      handleCancel()

    }

    let [search,setSearch] = useState('')


    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    let [inpEditName,setInpEditName] = useState('')
    let [inpEditDes,setInpEditDes] = useState('')
    let [inpEditLorem,setInpEditLorem] = useState('')
    let [inpEditImg,setInpEditImg] = useState('')
    let [idx,setIdx] = useState(null)


    const showEditModal = () => {
      setIsEditModalOpen(true);
    };
  
    const handleEditOk = () => {
      setIsEditModalOpen(false);
    };
  
    const handleEditCancel = () => {
      setIsEditModalOpen(false);
    };

    function openDialog(e) {
      showEditModal()
      setInpEditName(e.name)
      setInpEditDes(e.age)
      setInpEditLorem(e.des)
      setInpEditImg(e.img)
      setIdx(e.id)
    }


    function editNewUser() {
      data = data.map((e) => {
        if(e.id == idx) {
          return {
            ...e,
            name : inpEditName,
            age : inpEditDes,
            des : inpEditLorem,
            img : inpEditImg,
          }
        }
        return e
      })
      setData(data)
      handleEditCancel()
    }

    
    const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
    let [infoid,setInfoid] = useState(null)

    const showInfoModal = () => {
      setIsInfoModalOpen(true);
    };
  
    const handleInfoOk = () => {
      setIsInfoModalOpen(false);
    };
  
    const handleInfoCancel = () => {
      setIsInfoModalOpen(false);
    };

    function openInfomodal(e) {
      showInfoModal()
      setInfoid(e)
    }


  return (
    <>

      <Modal
        title="Info Modal"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isInfoModalOpen}
        onOk={handleInfoOk}
        onCancel={handleInfoCancel}
      > 
      <div className="w-[95%] m-auto">
        {infoid && (
          <div className="flex flex-col items-center text-center gap-[20px]">
            <img className="w-[100px] h-[100px] rounded-full" src={infoid.img} alt="" />
            <h3 className="text-[18px] font-[600]">Name : {infoid.name}</h3>
            <h4 className="font-[600]">Work : {infoid.age}</h4>
            <h5 className="font-[500]"> {infoid.des}</h5>
          </div>
        )}
      </div>
      </Modal>



    <Modal
        title="Basic Modal"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isEditModalOpen}
        onOk={editNewUser}
        onCancel={handleEditCancel}
      > 
      <div className="flex flex-col items-center gap-[20px]">
        <input value={inpEditImg} onChange={(e) => setInpEditImg(e.target.value)} type="text" placeholder='Image...' className='border w-[85%] rounded-md px-[25px] py-[7px] font-[500]' />
        <input value={inpEditName} onChange={(e) => setInpEditName(e.target.value)} type="text" placeholder='Name...' className='border w-[85%] rounded-md px-[25px] py-[7px] font-[500]' />
        <input value={inpEditDes} onChange={(e) => setInpEditDes(e.target.value)}  type="text" placeholder='Des...' className='border w-[85%] rounded-md px-[25px] py-[7px] font-[500]' />
        <input value={inpEditLorem} onChange={(e) => setInpEditLorem(e.target.value)}  type="text" placeholder='Lorem...' className='border w-[85%] rounded-md px-[25px] py-[7px] font-[500]' />
      </div>
      </Modal>


    <div className="hidden sm:block">
    <div className='w-[90%] m-auto  flex items-center justify-between '>
        <input value={search} onChange={(e) => setSearch(e.target.value)} type="text" placeholder='Search....' className='border font-[500] rounded-md w-[30%] px-[25px] py-[8px]' />
        <div className='flex items-center gap-[25px]'>
    <Button type="primary" onClick={showModal}>
        + Add New User
      </Button>
      <Modal
        title="Basic Modal"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={addNewUser}
        onCancel={handleCancel}
      > 
      <div className="flex flex-col items-center gap-[20px]">
        <input value={inpImg} onChange={(e) => setInpImg(e.target.value)} type="text" placeholder='Image...' className='border w-[85%] rounded-md px-[25px] py-[7px] font-[500]' />
        <input value={inpName} onChange={(e) => setInpName(e.target.value)} type="text" placeholder='Name...' className='border w-[85%] rounded-md px-[25px] py-[7px] font-[500]' />
        <input value={inpDes} onChange={(e) => setInpDes(e.target.value)}  type="text" placeholder='Des...' className='border w-[85%] rounded-md px-[25px] py-[7px] font-[500]' />
        <input value={inpLorem} onChange={(e) => setInpLorem(e.target.value)}  type="text" placeholder='Lorem...' className='border w-[85%] rounded-md px-[25px] py-[7px] font-[500]' />
      </div>
      </Modal>
        </div>
    </div>

 

    <div className='w-[94%] m-auto gap-[45px] flex flex-wrap items-center justify-between mt-[50px] mb-[150px]'>
        {data.filter((e) => e.name.toLowerCase().includes(search.toLowerCase())).map((e) => {
            return (
                <div className='shadow relative w-[29%] h-[33vh] flex flex-col items-start justify-around rounded-md p-[15px]' key={e.id}>
                    <h2 className="font-[500] w-[98%]">{e.des}</h2>
                    <div className="flex items-center gap-[15px]">
                      <img className="w-[45px] h-[45px] rounded-full" src={e.img} alt="" />
                      <div className="flex flex-col items-start gap-[6px]">
                        <p className="font-bold">{e.name}</p>
                        <p className="text-[#475569] font-[500]">{e.age}</p>
                      </div>
                    </div>
                    <div className='flex absolute left-[68%] top-[70%] items-center gap-[15px] mt-[10px]'>
                        <button className='text-red-600 font-bold cursor-pointer' onClick={() => deleteUser(e.id)}><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6"><path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" /></svg></button>
                        <button onClick={() => openDialog(e)} className="text-blue-500 cursor-pointer"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6"><path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125" /></svg></button>
                        <button onClick={() => openInfomodal(e)} className="text-green-600 cursor-pointer"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6"><path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" /></svg></button>
                    </div>
                </div>
            )
        })}
    </div>
    </div>





    <div className="sm:hidden">
    <div className='w-[95%] m-auto  flex flex-col gap-[25px] items-center justify-between '>
        <input value={search} onChange={(e) => setSearch(e.target.value)}  type="text" placeholder='Search....' className='border font-[500] rounded-md w-[90%] px-[25px] py-[8px]' />
        <div className='flex items-center gap-[25px]'>
    <Button type="primary" onClick={showModal}>
        + Add New User
      </Button>
      <Modal
        title="Basic Modal"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={addNewUser}
        onCancel={handleCancel}
      > 
      <div className="flex flex-col items-center gap-[20px]">
        <input value={inpImg} onChange={(e) => setInpImg(e.target.value)} type="text" placeholder='Image...' className='border w-[85%] rounded-md px-[25px] py-[7px] font-[500]' />
        <input value={inpName} onChange={(e) => setInpName(e.target.value)} type="text" placeholder='Name...' className='border w-[85%] rounded-md px-[25px] py-[7px] font-[500]' />
        <input value={inpDes} onChange={(e) => setInpDes(e.target.value)}  type="text" placeholder='Des...' className='border w-[85%] rounded-md px-[25px] py-[7px] font-[500]' />
        <input value={inpLorem} onChange={(e) => setInpLorem(e.target.value)}  type="text" placeholder='Lorem...' className='border w-[85%] rounded-md px-[25px] py-[7px] font-[500]' />
      </div>
      </Modal>
        </div>
    </div>


        
    <div className='w-[96%] m-auto gap-[45px] flex flex-wrap items-center justify-between mt-[50px] mb-[150px]'>
        {data.filter((e) => e.name.toLowerCase().includes(search.toLowerCase())).map((e) => {
            return (
                <div className='shadow relative w-[100%] h-[45vh] flex flex-col items-start justify-around rounded-md p-[15px]' key={e.id}>
                    <h2 className="font-[500] w-[98%]">{e.des}</h2>
                    <div className="flex items-center gap-[15px]">
                      <img className="w-[45px] h-[45px] rounded-full" src={e.img} alt="" />
                      <div className="flex flex-col items-start gap-[6px]">
                        <p className="font-bold">{e.name}</p>
                        <p className="text-[#475569] font-[500]">{e.age}</p>
                      </div>
                    </div>
                    <div className='flex absolute left-[68%] top-[70%] items-center gap-[15px] mt-[10px]'>
                        <button className='text-red-600 font-bold cursor-pointer' onClick={() => deleteUser(e.id)}><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6"><path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" /></svg></button>
                        <button onClick={() => openDialog(e)} className="text-blue-500 cursor-pointer"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6"><path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125" /></svg></button>
                        <button onClick={() => openInfomodal(e)}  className="text-green-600 cursor-pointer"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6"><path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" /></svg></button>
                    </div>
                </div>
            )
        })}
    </div>

    </div>

    </>
  )
}

export default React.memo(Todolist)