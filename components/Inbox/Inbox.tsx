"use client"
import React, { useEffect, useRef, useState } from 'react'
import UsersForChat from './UsersForChat'
import Footer from '@/pages/dashboard/common/Footer'
import { LuLoaderCircle } from 'react-icons/lu'
import { FaEllipsisVertical } from "react-icons/fa6";
import { TiAttachment } from "react-icons/ti";
import { AiFillPlusCircle } from "react-icons/ai";
import { BiSolidSend } from "react-icons/bi";
import { formatDate, formatTime } from '@/lib/utils'
import Image from 'next/image'
import { useHooks } from '../context/HookContext'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'
import { useTyping } from '../context/TypingContext'
import ApiService from '@/lib/Service'
import { MdDelete } from 'react-icons/md'
import { useSearchParams } from "next/navigation";
import {
    AiOutlineFilePdf,
    AiOutlineFileWord,
    AiOutlineFileExcel,
    AiOutlineFileText,
    AiOutlineFilePpt,
    AiOutlineFile,
} from "react-icons/ai";
import Link from 'next/link'
import { downloadDocumentFast } from '@/utils'

const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/gif",
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document", // .docx
    "application/vnd.ms-excel",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",       // .xlsx
    "application/vnd.ms-powerpoint",
    "application/vnd.openxmlformats-officedocument.presentationml.presentation", // .pptx
    "text/plain",
    "video/mp4",
    "video/webm",
];

export const fileExtIcon = {
    ".pdf": AiOutlineFilePdf,
    ".doc": AiOutlineFileWord,
    ".docx": AiOutlineFileWord,
    ".xls": AiOutlineFileExcel,
    ".xlsx": AiOutlineFileExcel,
    ".ppt": AiOutlineFilePpt,
    ".pptx": AiOutlineFilePpt,
    ".txt": AiOutlineFileText,
    "default": AiOutlineFile,
};


const Inbox = () => {
    const {
        conversationData,
        conversationLoading,
        selectedConversationId,
        setSelectedConversationId,
        sendMessage,
        isSendingMessage,
        isMessageSent,
        handleTyping,
        setOpponentId
    } = useHooks();
    const { user } = useAuth()
    const searchParams = useSearchParams();
    const { setTyping } = useTyping();

    const [messageContent, setMessageContent] = useState('');
    const [attachedFiles, setAttachedFiles] = useState<{
        url: string;
        name: any;
        type: string;
    }[]>([])
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const justRestoredRef = useRef(false);


    // whenever conversationData.messages changes, scroll to bottom
    useEffect(() => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: "auto" });
        }
    }, [conversationData?.messages]);


    // Track typing state to notify the opponent
    useEffect(() => {
        if (selectedConversationId) {
            const typingTimeout = setTimeout(() => {
                if (isTyping) {
                    setTyping(selectedConversationId, user?._id, true);
                    handleTyping(selectedConversationId, user?._id, conversationData?.opponent?._id, true);
                } else {
                    setTyping(selectedConversationId, user?._id, false);
                    handleTyping(selectedConversationId, user?._id, conversationData?.opponent?._id, false);
                }
            }, 1000);

            return () => clearTimeout(typingTimeout);
        }
    }, [isTyping, selectedConversationId, setTyping, handleTyping, user?._id, conversationData?.opponent?._id]);


    useEffect(() => {
        if (!selectedConversationId) {
            setAttachedFiles([]);
            setMessageContent("");
            return;
        }

        const stored = localStorage.getItem(`${selectedConversationId}_attachments`);
        if (stored) {
            setAttachedFiles(JSON.parse(stored));
        } else {
            // no stored attachments → clear
            setAttachedFiles([]);
            // localStorage.removeItem(`${selectedConversationId}_attachments`);
        }

        const storedDraft = localStorage.getItem(`${selectedConversationId}_draft`);
        if (storedDraft) {
            setMessageContent(storedDraft);
        } else {
            setMessageContent('');
        }
    }, [selectedConversationId]);

    useEffect(() => {
        const convId = searchParams.get("convId")
        const opponentId = searchParams.get("ownerId")
        if (convId && opponentId) {
            setSelectedConversationId(convId)
            setOpponentId(opponentId)
        }
    }, [])

    const handleSend = () => {
        if (!messageContent.trim() || !selectedConversationId) {
            toast.error("Please write something before sending a message!")
            return
        };

        const opponentId = conversationData?.opponent?._id;
        if (!opponentId) return;

        sendMessage({
            sender: user?._id,
            recipient: opponentId,
            content: messageContent,
            conversationId: selectedConversationId,
            attachments: attachedFiles
        });

        localStorage.removeItem(`${selectedConversationId}_draft`);
        localStorage.removeItem(`${selectedConversationId}_attachments`);
        setAttachedFiles([]);
        setMessageContent('');
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleSend();
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const text = e.target.value
        setMessageContent(text);
        setIsTyping(text.length > 0); // Set typing status if content exists

        if (selectedConversationId) {
            localStorage.setItem(`${selectedConversationId}_draft`, text);
        }

    };


    const handleButtonClick = async () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        if (!files) return;
        for (const file of files) {
            if (!allowedTypes.includes(file.type)) {
                toast.error(`“${file.type}” not allowed.`);
                e.target.value = "";
                return;
            }
        }

        const formData = new FormData();
        formData.append('conversationId', selectedConversationId);
        if (files) {
            files.forEach((file) => {
                formData.append('attachments', file);
            })
        }

        let res = await ApiService.post('/api/upload/assets',
            formData,
            { 'Content-Type': 'multipart/form-data' }
        );
        if (!res?.success) {
            toast.error(res?.message)
            res?.error && console.log(res?.error)
        } else {
            // Get previous assets from localStorage
            const stored = localStorage.getItem(`${selectedConversationId}_attachments`);
            const prevAssets = stored ? JSON.parse(stored) : [];

            // Merge and save back
            const mergedAssets = [...prevAssets, ...res.assets];
            setAttachedFiles(mergedAssets)
            localStorage.setItem(`${selectedConversationId}_attachments`, JSON.stringify(mergedAssets));

            e.target.value = "";
        }
    };

    const handleDeleteFile = (index: number) => {

        const updatedFiles = attachedFiles.filter((_, i) => i !== index);
        setAttachedFiles(updatedFiles);
        const stored = localStorage.getItem(`${selectedConversationId}_attachments`);
        if (stored) {
            const files = JSON.parse(stored);
            files.splice(index, 1); // remove the file at index
            localStorage.setItem(`${selectedConversationId}_attachments`, JSON.stringify(files));
        }
    };

    // Helper to format file name
    const formatFileName = (name: string, maxLength = 5) => {
        if (!name) return '';
        const parts = name.split('.');
        if (parts[0].length < 4) return name;
        const ext = parts.pop(); // get the extension
        const baseName = parts.join('.');

        if (baseName.length <= maxLength) {
            return `${baseName}.${ext}`;
        } else {
            return `${baseName.slice(0, maxLength).trim()}.. .${ext}`;
        }
    };


    return (
        <section className='relative w-full h-full flex justify-between' >
            <div className={`w-full h-full bg-light-2 max-md:w-[calc(100vw-100px)] max-sm:w-[calc(100vw-70px)] `}>
                {selectedConversationId == null && <div className='w-full h-[calc(100%-60px)] flex items-center justify-center text-[34px] leading-[42px] max-md:text-[22px] max-md:leading-[30px]'>
                    Select a conversation to view
                </div>}
                {conversationLoading && <div className='w-full h-[calc(100%-60px)] flex items-center justify-center text-[34px] leading-[42px]'>
                    <LuLoaderCircle className='size-[30px] text-blue-500 animate-spin' />
                </div>}
                {conversationData && <div className='w-full h-[calc(100%-60px)] flex relative'>
                    <div className='relative bg-white shadow-md h-[60px] w-full px-[30px]'>
                        <div className={`relative z-30 w-full h-full text-[18px] leading-[26px] font-semibold ${conversationData?.opponent?.role == "admin" ? "text-blue-800" : "text-black"} flex items-center gap-[20px]`}>
                            <span>{conversationData?.opponent?.role == "admin" ? "Boardzie" : conversationData?.opponent?.name}</span>
                            {!conversationData?.opponent?.isOnline && <span className='text-[15px] leading-[20px] text-gray-600 max-sm:!hidden'> {conversationData?.opponent?.lastSeen ? `(Last Seen: ${formatDate(conversationData?.opponent?.lastSeen)} - ${formatTime(conversationData?.opponent?.lastSeen)})` : ""}</span>}
                        </div>
                        <div className='absolute w-max h-full flex justify-end top-0 right-[10px]'>
                            <div className='flex items-center justify-center text-[25px] text-blue-700'>
                                <FaEllipsisVertical />
                            </div>
                        </div>
                    </div>
                    <div className='absolute z-0 top-[60px] w-full h-full max-h-[calc(100%-120px)] overflow-y-auto flex flex-col gap-[10px] p-[10px]'>
                        {conversationData?.messages?.map((msg) => {
                            const currentUser = user
                            const opponent = conversationData.opponent;
                            let isOponent = (msg?.sender?._id || msg?.recipient?._id) == conversationData?.opponent?._id
                            const avatarSrc = isOponent
                                ? (opponent?.role == "admin" ? "/favicon.ico" : opponent?.userAvatar || "/img/avatars/5.jpg")
                                : (currentUser?.role == "admin" ? "/favicon.ico" : currentUser?.userAvatar || "/img/avatars/5.jpg");
                            return (
                                <div key={msg?._id} className={`w-full flex flex-col gap-[10px] ${isOponent ? "justify-start" : "justify-end"} `}>
                                    {msg.attachments?.length > 0 && (
                                        <div className={`flex ${isOponent ? "justify-start" : "justify-end"}`}>
                                            <div className="space-y-2 max-w-[500px] w-full max-xl:max-w-[350px] max-sm:max-w-[250px]">
                                                {["image", "video", "document"].map((type) => {
                                                    // 1) pick only this type
                                                    const items = msg.attachments.filter((f) => f.type === type);
                                                    if (items.length === 0) return null;

                                                    // 2) chunk into rows of 2
                                                    const rows: Array<typeof items> = [];
                                                    for (let i = 0; i < items.length; i += 2) {
                                                        rows.push(items.slice(i, i + 2));
                                                    }

                                                    return (
                                                        <div key={type} className="space-y-2">
                                                            {rows.map((row, rowIndex) => {
                                                                const isSingle = row.length === 1;
                                                                return (
                                                                    <div
                                                                        key={rowIndex}
                                                                        className={`grid grid-cols-2 gap-2 ${isSingle ? "" : ""
                                                                            }`}
                                                                    >
                                                                        {row.map((file, i) => {
                                                                            const ext = "." + file.name.split(".").pop()!;
                                                                            const DocIcon = fileExtIcon[ext] || fileExtIcon.default;

                                                                            // full-width if single
                                                                            const cellClass = isSingle
                                                                                ? "col-span-2"
                                                                                : "";

                                                                            if (type === "image") {
                                                                                return (
                                                                                    <div
                                                                                        key={i}
                                                                                        className={`${cellClass == "col-span-2" ? "col-span-2 h-[400px] max-xl:h-[300px] max-sm:h-[250px]" : "h-[240px] max-xl:h-[160px] max-sm:h-[120px]"} relative w-full bg-slate-100 rounded overflow-hidden`}
                                                                                    >
                                                                                        <Image
                                                                                            src={file.url}
                                                                                            alt={file.name}
                                                                                            fill
                                                                                            className="object-cover"
                                                                                        />
                                                                                    </div>
                                                                                );
                                                                            }

                                                                            if (type === "video") {
                                                                                return (
                                                                                    <div
                                                                                        key={i}
                                                                                        className={`${cellClass == "col-span-2" ? "col-span-2 h-[400px] max-xl:h-[300px] max-sm:h-[250px]" : "h-[240px] max-xl:h-[160px] max-sm:h-[120px]"} relative w-full rounded overflow-hidden`}
                                                                                    >
                                                                                        <video
                                                                                            src={file.url}
                                                                                            className="absolute inset-0 object-cover w-full h-full"
                                                                                            muted
                                                                                            controls={true}
                                                                                            playsInline
                                                                                            disablePictureInPicture={true}
                                                                                        />
                                                                                    </div>
                                                                                );
                                                                            }

                                                                            // document
                                                                            return (
                                                                                <div
                                                                                    onClick={() => downloadDocumentFast(file?.url!, file?.name!)}
                                                                                    key={i}
                                                                                    className={`${cellClass} h-[100px] border bg-slate-100 rounded flex flex-col items-center justify-center p-2 cursor-pointer`}
                                                                                >
                                                                                    <DocIcon size={24} />
                                                                                    <div className="truncate text-xs text-center w-full">
                                                                                        {file.name}
                                                                                    </div>
                                                                                </div>
                                                                            );
                                                                        })}
                                                                    </div>
                                                                );
                                                            })}
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    )}


                                    <div className={`flex items-start gap-[10px] ${isOponent ? "flex-row" : "flex-row-reverse"} `}>
                                        <div className='size-[35px] rounded-full overflow-hidden relative mt-[3px] max-mobile:!hidden'>
                                            <Image src={avatarSrc} alt='User Avatar' width={35} height={35} className='size-[35px] object-cover object-center rounded-full' />
                                        </div>
                                        <div className='px-[10px] pr-[15px] py-[5px] rounded-[8px] bg-white w-max max-w-[500px] break-words max-xl:max-w-[350px] max-sm:max-w-[250px]'>
                                            <div>{msg?.content}</div>
                                            <div className='text-[11px] leading-[16px] text-blue-700'>{formatTime(msg?.updatedAt)}</div>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                        <div ref={messagesEndRef} className='invisible' />
                    </div>
                    <div className={`${attachedFiles?.length > 0 ? " min-h-[60px]" : "h-[60px]"}  w-full absolute bottom-0 bg-white shadow-[0px_-4px_6px_-1px_#0000001a] px-[30px]`}>
                        {attachedFiles?.length > 0 && <div className='w-full overflow-y-auto flex gap-[10px] pt-[10px] pb-[2px] select-none'>
                            {attachedFiles?.map((file, fileIndex) => {
                                const fileType = file?.type
                                const fileExt = file?.type === "document" && file?.name?.split('.').pop()?.toLowerCase();
                                const FileIcon =
                                    file?.type === "document" && (fileExtIcon[`.${fileExt}`] || fileExtIcon["default"]);

                                return (
                                    <div key={`${file?.name}`} className='bg-slate-100 w-[60px] h-[60px] shrink-0 rounded-[8px] overflow-hidden relative z-0'>
                                        {fileType === "image" ? <Image src={file?.url} alt={file.name || ""} width={60} height={60} className='w-[60px] h-[60px] overflow-hidden object-cover object-center relative z-[1]' />
                                            : fileType === "video" ?
                                                <video
                                                    muted
                                                    autoPlay={true}
                                                    controls={false}
                                                    playsInline
                                                    width={60}
                                                    height={60}
                                                    className='relative z-[1] object-cover w-[60px] h-[60px]'
                                                    controlsList='nodownload'
                                                    disablePictureInPicture={true}
                                                    style={{
                                                        pointerEvents: "none",
                                                    }}
                                                >
                                                    <source src={file?.url} type="video/mp4" />
                                                    <source src={file?.url} type="video/quicktime" />
                                                    <source src={file?.url} type="video/webm" />
                                                    Your browser does not support the video tag.
                                                </video> :
                                                fileType == "document" && <div className="flex flex-col items-center justify-center gap-[2px] p-1 text-xs text-center relative z-[1]">
                                                    <div className='text-[30px]'><FileIcon /></div>
                                                    <div className="truncate">{formatFileName(file?.name)}</div>
                                                </div>
                                        }
                                        <button
                                            className='absolute z-[2] top-1.5 right-1.5 p-[2px] bg-[#f8f9fa] rounded-full'
                                            type="button"
                                            onClick={() => handleDeleteFile(fileIndex)}
                                        >
                                            <MdDelete className='text-[12px] text-red-500' />
                                        </button>
                                    </div>
                                )
                            })}
                        </div>}
                        <div className={`h-[60px] flex items-center `}>
                            <div className='flex items-center gap-[20px] w-full'>
                                <button type='button' className='text-[25px] text-blue-700 p-[2px] rounded-full hover:!bg-slate-100'>
                                    <AiFillPlusCircle />
                                </button>
                                <div className='w-full'>
                                    <input
                                        value={messageContent}
                                        onChange={handleInputChange}
                                        onKeyDown={handleKeyPress}
                                        className='text-[16px] leading-[24px] py-[3px] px-[10px] w-full'
                                        placeholder='Send a message...'
                                        disabled={isSendingMessage}
                                    />
                                </div>
                            </div>
                            <div className='text-[25px] text-blue-700 flex items-center gap-[10px]'>
                                <button type='button' onClick={handleButtonClick} disabled={isSendingMessage} className='p-[2px] rounded-full hover:!bg-slate-100'>
                                    <TiAttachment />
                                    <input
                                        ref={fileInputRef}
                                        className='hidden'
                                        multiple
                                        type="file"
                                        onChange={handleFileChange}
                                        accept={allowedTypes.join(",")}
                                        name="attachments"
                                    />
                                </button>
                                <button onClick={handleSend} type='button' disabled={isSendingMessage} className='text-[23px] p-[2px] rounded-full hover:!bg-slate-100'>
                                    {isSendingMessage ? <LuLoaderCircle className='text-blue-500 animate-spin' /> : <BiSolidSend />}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>}
                <div className=' px-[60px] min-h-[60px] max-h-[60px] flex items-center justify-center'>
                    <Footer className={"!mt-0"} />
                </div>
            </div>
            <UsersForChat />
        </section >
    )
}

export default Inbox
