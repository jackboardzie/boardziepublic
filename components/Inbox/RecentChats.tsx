"use client"
import { useActiveUsers } from '@/hooks/chatHooks/useActiveUsers';
import Image from 'next/image';
import React, { useEffect } from 'react'
import { useTyping } from '../context/TypingContext';
import { useAuth } from '../context/AuthContext';
import { formatTime } from '@/lib/utils';
import { useHooks } from '../context/HookContext';

const RecentChats = ({ conversation }: { conversation: any }) => {
    const { selectedConversationId } = useHooks()
    const { typingStatus } = useTyping();
    const active = useActiveUsers();


    return (
        <div className='w-full flex items-center gap-[10px]'>
            <div className={`min-w-[50px] min-h-[50px] max-w-[50px] max-h-[50px] p-[2px] flex items-center justify-center rounded-full overflow-auto shrink-0 border-[2px] border-solid ${active?.includes(conversation?.participant?._id) ? "border-green-400": "border-gray-400 opacity-70"} box-border`}>
                <div className='w-[40px] h-[40px] rounded-full overflow-hidden relative'>
                    <Image src={conversation?.participant?.userAvatar || "/img/avatars/5.jpg"} alt='User Avatar' width={40} height={40} className='size-[40px] object-cover object-center rounded-full' />
                </div>
            </div>
            <div className='flex flex-col gap-[1px] w-full'>
                <div className='text-[16px] leading-[20px] font-medium w-full max-w-[300px] truncate'>{conversation?.participant?.name}</div>
                <div className='flex gap-[4px] justify-between items-center w-full'>
                    {typingStatus[selectedConversationId] && typingStatus[selectedConversationId][conversation?.participant?._id] ?
                        <div className={`text-[15px] leading-[20px] text-gray-600 w-full max-w-[226px] truncate`}>Typing...</div>
                        : <div className={`text-[15px] leading-[20px] text-gray-600 w-full max-w-[226px] truncate`}>{conversation?.lastMessage?.content}</div>
                    }
                    {conversation?.updatedAt && <div className={`text-[13px] leading-[16px] text-blue-700 w-[70px] shrink-0 flex justify-end`}>{formatTime(conversation?.updatedAt)}</div>}
                </div>
            </div>
        </div>
    )
}

export default RecentChats
