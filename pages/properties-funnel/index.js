import React from 'react'
import dynamic from "next/dynamic";
import PropertiesFunnel from "../../components/properties-funnel/PropertiesFunnel"

const PropertiesFunnelMain = () => {
    return (
        <>
            <PropertiesFunnel />
        </>
    )
}
export default dynamic(() => Promise.resolve(PropertiesFunnelMain), { ssr: false });