import React, { useState } from "@rbxts/react";
import { createRoot } from "@rbxts/react-roblox";
import { useAtom } from "@rbxts/react-charm";

import { menuOpen } from "../atoms/interface-atoms";
import { Topbar } from "client/components/topbar";

function App() {
    const menuopen = useAtom(menuOpen);
    const [currentFrame, setCurrentFrame] = useState("MainMenu");    

    return (
        <screengui ResetOnSpawn={false} Enabled={menuopen}>
            <frame Size={new UDim2(.8, 0, .1, 0)} Position={new UDim2(.1, 0, .05, 0)} BackgroundTransparency={1}>
                <Topbar currentFrame={currentFrame} setCurrentFrame={setCurrentFrame} />
            </frame>
        </screengui>
    )
}

export function init() {
    const player = game.GetService("Players").LocalPlayer;
    const playerGui = player.WaitForChild("PlayerGui") as PlayerGui;
    createRoot(playerGui).render(<App/>);
}