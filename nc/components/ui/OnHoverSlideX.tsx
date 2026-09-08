import React from 'react'
import commonStyles from '@/styles/CommonStyles.module.css'

type SeudoProps = Readonly<{
    children: React.ReactNode;
    twWrapperStyle?: string;
    twContentStyle?: string;
    speed?: number;
    bgColor: string;
    hoverBgColor: string;
}>;


export default function OnHoverSlideX({ children, twWrapperStyle, twContentStyle, speed, bgColor, hoverBgColor }: SeudoProps) {
    return (
        <div className={` ${commonStyles.OnHoverSlideXEffect} ${twWrapperStyle} `}
            style={
                {
                    "--speed": `${speed}s`,
                    "--bg-color": bgColor,
                    "--hover-bg-color": hoverBgColor
                } as React.CSSProperties
            }
        >
            <div className={` ${commonStyles.OnHoverSlideXContent} ${twContentStyle} `}>
                {children}
            </div>
        </div >
    )
}
