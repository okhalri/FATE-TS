import React, {useEffect} from "@rbxts/react"
import { config, createSpring } from "@rbxts/ripple"
import { useSpring } from "@rbxts/react-ripple"
import { TopbarButton } from "./buttons";

const MenuOptions = ["MainMenu", "CharacterSelection", "Settings"]

export function Topbar({currentFrame, setCurrentFrame}: {currentFrame: string, setCurrentFrame: (frame: string) => void}) {
    const [positionBinding, positionSpring] = useSpring<number>(0, config.stiff);
    const [sizeBinding, sizeSpring] = useSpring<number>(0, config.stiff);
    useEffect(() => {}, [currentFrame])
 
    function buildMenuOptions() {
        return MenuOptions.map((option, index) => {
            return (
                <TopbarButton 
                    name={option} 
                    callback={() => {
                        if (currentFrame === option) return;
                        setCurrentFrame(option);
                    }} 
                    indicatorPositionSpring={positionSpring} 
                    indicatorSizeSpring={sizeSpring} 
                    isSelected={currentFrame === option} 
                    layoutOrder={index}
                />
            )
        })
    }

    return (
    <>  
        <frame Size={new UDim2(1, 0, 1, 0)} BackgroundTransparency={1} LayoutOrder={1}>
            {buildMenuOptions()}
            <uilistlayout FillDirection={Enum.FillDirection.Horizontal} Padding={new UDim(0, 10)} VerticalAlignment={Enum.VerticalAlignment.Center} HorizontalAlignment={Enum.HorizontalAlignment.Left} />
        </frame>
        <frame
            Size={sizeBinding.map((size) => new UDim2(0, size, 0, 5))}
            Position={positionBinding.map((pos) => new UDim2(0, pos, 1, -5))}
            AnchorPoint={new Vector2(0, 1)}
            BackgroundColor3={Color3.fromRGB(255, 255, 255)}
        />
    </>
    )
}