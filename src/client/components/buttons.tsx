import React, { useEffect, useRef } from "@rbxts/react";
import { useAtom } from "@rbxts/react-charm";
import { Spring } from "@rbxts/ripple";
import { menuScale } from "client/atoms/interface-atoms";
import { menuColors } from "client/styles/main-menu";


export function TopbarButton ({name, callback, indicatorSizeSpring, indicatorPositionSpring, isSelected, layoutOrder}: {name: string, callback: () => void, indicatorSizeSpring: Spring<number>, indicatorPositionSpring: Spring<number>, isSelected: boolean, layoutOrder: number}) {
    const buttonRef = useRef<TextButton>(undefined);
    const scale = useAtom(menuScale);

    useEffect(() => {
        const button = buttonRef.current;
        if (!button) return;
        task.defer(() => button.Size = new UDim2(0, button.TextBounds.X + 20 * scale, 1, 0))
        if (isSelected) {
            indicatorSizeSpring.setGoal(button.TextBounds.X + 20 * scale);
            indicatorPositionSpring.setGoal(button.AbsolutePosition.X);
        }
    }, [scale, isSelected])  

    return (
        <textbutton
            ref={buttonRef}
            key={name}
            Text={name}
            TextColor3={menuColors.default.textColor}
            BackgroundColor3={menuColors.default.backgroundColor}
            TextSize={18 * scale}
            LayoutOrder={layoutOrder}
            Event={{
                MouseButton1Click: callback
            }}
        >
            <uistroke Thickness={1 * scale} Color={menuColors.default.strokeColor} />
            <uicorner CornerRadius={new UDim(0, 5 * scale)} />
        </textbutton>
    )
}