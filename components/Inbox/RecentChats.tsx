"use client"
import { useActiveUsers } from '@/hooks/chatHooks/useActiveUsers';
import Image from 'next/image';
import React, { useEffect } from 'react'
import { useTyping } from '../context/TypingContext';
import { useAuth } from '../context/AuthContext';
import { formatDate, formatTime } from '@/lib/utils';
import { useHooks } from '../context/HookContext';

const RecentChats = ({ conversation, minimizeInbox }: { conversation: any, minimizeInbox: boolean }) => {
    const { selectedConversationId } = useHooks()
    const { typingStatus } = useTyping();


    return (
        <div className={`w-full flex items-center gap-[10px] ${minimizeInbox && "justify-center"}`}>
            <div className={`relative min-w-[50px] min-h-[50px] max-w-[50px] max-h-[50px] p-[2px] flex items-center justify-center rounded-full shrink-0 border-[2px] border-solid ${conversation?.participant?.role == "admin" ? "border-blue-600" : conversation?.participant?.isOnline ? "border-green-400" : "border-gray-400 opacity-70"} box-border`}>
                <div className='w-[40px] h-[40px] rounded-full overflow-hidden relative'>
                    <Image src={conversation?.participant?.role == "admin" ? '/favicon.ico' : (conversation?.participant?.userAvatar || "/img/avatars/5.jpg")} alt='User Avatar' width={40} height={40} className='size-[40px] object-cover object-center rounded-full' />
                </div>
                {conversation?.participant?.isOnline && <div className='absolute z-[3] !top-[-3px] !right-[-4px] w-[15px] h-[15px] bg-[#42fe49] rounded-full' />}
            </div>
            <div className={`flex flex-col gap-[1px] w-full ${minimizeInbox && "max-md:hidden"}`}>
                <div className='text-[16px] leading-[20px] font-medium w-full max-w-[300px] truncate max-xl:max-w-[200px]'>{conversation?.participant?.role == "admin" ? "Boardzie" : conversation?.participant?.name}</div>
                <div className='flex gap-[4px] justify-between items-center w-full'>
                    {typingStatus[selectedConversationId] && typingStatus[selectedConversationId][conversation?.participant?._id] ?
                        <div className={`text-[15px] leading-[20px] text-gray-600 w-full max-w-[226px] truncate max-xl:max-w-[125px]`}>Typing...</div>
                        : <div className={`text-[15px] leading-[20px] text-gray-600 w-full max-w-[226px] truncate max-xl:max-w-[125px]`}>{conversation?.lastMessage?.content}</div>
                    }
                    {conversation?.updatedAt && <div className={`text-[13px] leading-[16px] text-blue-700 w-[70px] shrink-0 flex justify-end`}>{formatTime(conversation?.updatedAt)}</div>}
                </div>
            </div>
        </div>
    )
}

export default RecentChats
