"use client"
import ApiService from '@/lib/Service'
import React, { useEffect, useState } from 'react'
import { useHooks } from '../context/HookContext'
import RecentChats from './RecentChats'
import { RiLoginBoxLine } from "react-icons/ri";

const UsersForChat = () => {
  const [platformConversation, setPlatformConversation] = useState(null)
  const [conversations, setConversations] = useState([])
  const { setSelectedConversationId, setOpponentId } = useHooks()
  const [minimizeInbox, setMinimizeInbox] = useState(false)

  useEffect(() => {
    const fetchPlatformConversations = async () => {
      try {
        const response = await ApiService.get("/api/conversation/platformConversations");
        if (response?.success) {
          // console.log("Platform Conversations: ", response?.data);
          setPlatformConversation(response?.data)
          setOpponentId(response?.data?.participant?._id)
        }
      } catch (error) {
        console.error("Error fetching platform conversations", error);
      }
    };

    const fetchAllUsers = async () => {
      const res = await ApiService.get('/api/conversation')
      if (res?.success) {
        setConversations(res?.conversations)
      }
    }

    fetchPlatformConversations()
    fetchAllUsers()
  }, [])

  return (
    <div className={`relative min-w-[400px] max-w-[400px] h-full bg[#0049ad] bg-white shadow-[0px_5px_5px_0px_#00000054 py-[20px] px-[10px] flex flex-col gap-[20px] max-xl:min-w-[300px] max-xl:max-w-[300px] max-md:absolute z-30 max-md:right-0  ${minimizeInbox ? "max-md:min-w-[100px] max-md:max-w-[100px] max-mobile:min-w-[70px] max-mobile:max-w-[70px]" : ""}  `}>
      <div className='flex w-full items-center justify-center text-[25px] leading-[32px] font-semibold relative max-md:text-[20px] max-md:leading-[28px]'>
        <RiLoginBoxLine onClick={() => setMinimizeInbox(!minimizeInbox)} className={`hidden max-md:!block size-[30px] text-black absolute z-10  cursor-pointer ${minimizeInbox ? "mr-[10px]" : "left-0"} `} />
        {minimizeInbox ? "" : "Inbox"}
      </div>
      <div className='relative flex flex-col gap-[10px]'>
        <div className='w-full h-full overflow-y-auto'>
          {platformConversation !== null &&
            <div onClick={() => setSelectedConversationId(platformConversation?._id)} key={platformConversation?._id} className='flex relative w-full p-[10px] hover:!bg-slate-200/60 rounded-[10px] cursor-pointer'>
              <RecentChats conversation={platformConversation} minimizeInbox={minimizeInbox} />
            </div>
          }
          {conversations?.length > 0 && conversations?.map((conversation) => {
            return (
              <div onClick={() => setSelectedConversationId(conversation?._id)} key={conversation?._id} className='flex relative w-full p-[10px] hover:!bg-slate-200/60 rounded-[10px] cursor-pointer'>
                <RecentChats conversation={conversation} minimizeInbox={minimizeInbox} />
              </div>
            )
          })}
        </div>
      </div>
    </div >
  )
}

export default UsersForChat
