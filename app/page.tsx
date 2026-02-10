"use client"

import { useEffect, useMemo, useState } from "react"
import { io } from "socket.io-client"

export default function Home() {
  const socket = useMemo(() => io("http://localhost:3000"),[])
  const [room,setRoom] = useState({id:"",email:"",joined:false})
  const [msg,setMsg] = useState<any>("")
  const [chat,setChat] = useState<any[]>([])

  function join(){
    if(room.id && room.email){
      socket.emit("joinRoom",{roomId:room.id,email:room.email})
      setRoom(prev => ({...prev,joined:true}))
    }
  }

  function send(){
    if(!msg.trim()) return
    socket.emit("onPrivateMessage",{
      roomId:room.id,
      author:room.email,
      message:msg
    })
    setMsg("")
  }

  useEffect(() => {
    socket.on("privateMessage",(data) => setChat(prev => [...prev,data]))
    return () => {socket.off("privateMessage")}
  },[socket])

  return (
    <div className="p-10">
      {!room.joined ?
        (
          <div className="flex flex-col gap-2 w-64">
            <input className="border p-1" type="email" placeholder="enter Your Email" value={room.email} onChange={e => setRoom({...room,email:e.target.value})} />
            <input className="border p-1" type="text" placeholder="Room ID" value={room.id} onChange={e => setRoom({...room,id:e.target.value})} />
            <button onClick={join}>Join</button>
          </div>
        ):(
          <div className="max-w-xl ">
            <h2 className="font-bold">Room:{room.id}</h2>
            <div className="flex gap-2 mt-4">
              <input className="border p-1 flex-grow" type="text" value={msg} onChange={e => setMsg(e.target.value)} />
              <button className="bg-amber-300 text-white px-4" onClick={send}>Send</button>
            </div>
            <div className="gap-2 mt-4">
              {
                chat.map((m,i) => (
                  <div key={i} className={`${m.author === room.email ? "text-right" : "text-left"}`}>
                    <h1 className={`text-[10px] text-gray-500 block `}>{m.author}</h1>
                    <h1>{m.message}</h1>
                  </div>
                ))
              }
            </div>
          </div>
        )
      }
    </div>
  )
}



// "use client"

// import { useEffect, useState } from "react";
// import { io } from "socket.io-client";


// const socket = io("http://localhost:3000")
// export default function Home() {
//   const [msg,setMsg] = useState<any>("")
// const [reciveData,setReciveData] = useState<string[]>([])
//   function handleClick(){
//     socket.emit("sendMessage",msg)
//   }

//   useEffect(() => {
//     socket.on("message",(data) => {
//       setReciveData(prev => [...prev,data])
//     })
//   },[])

//   return (
//     <>
//     <input  className="border-2" type="text" onChange={(e) => setMsg(e.target.value)} />
//     <button onClick={() => handleClick()} className="bg-[red] w-[120px] h-[40px] rounded-2xl">Send Message</button>
//     {
//       reciveData.map((el,i) => (
//         <div key={i}>
//           <h2>{el}</h2>
//         </div>
//       ))
//     }
//     </>
//   );
// }
