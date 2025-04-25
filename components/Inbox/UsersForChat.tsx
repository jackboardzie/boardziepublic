"use client"
import ApiService from '@/lib/Service'
import React, { useEffect, useState } from 'react'
import { useHooks } from '../context/HookContext'
import RecentChats from './RecentChats'
import useChatSocket from '@/hooks/chatHooks/useChatSocket'

const UsersForChat = () => {

  const [conversations, setConversations] = useState([])
  const { selectedConversationId, setSelectedConversationId } = useHooks()
  useChatSocket(selectedConversationId)

  useEffect(() => {
    const fetchAllUsers = async () => {
      const res = await ApiService.get('/api/conversation')
      if (res?.success) {
        setConversations(res?.conversations)
      }
    }
    fetchAllUsers()
  }, [])

  return (
    <div className='relative min-w-[400px] max-w-[400px] h-full bg[#0049ad] bg-white shadow-[0px_5px_5px_0px_#00000054] py-[20px] px-[10px] flex flex-col gap-[20px]'>
      <div className='flex w-full items-center justify-center text-[25px] leading-[32px] font-semibold'>Inbox</div>
      <div className='relative flex flex-col gap-[10px]'>
        <div className='w-full h-full overflow-y-auto'>
          {conversations?.length > 0 && conversations?.map((conversation) => {
            return (
              <div onClick={() => setSelectedConversationId(conversation?._id)} key={conversation?._id} className='flex relative w-full p-[10px] hover:!bg-slate-200/60 rounded-[10px] cursor-pointer'>
                <RecentChats conversation={conversation} />
              </div>
            )
          })}
        </div>
      </div>
    </div >
  )
}

export default UsersForChat
