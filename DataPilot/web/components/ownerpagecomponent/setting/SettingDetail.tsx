import SettingLeftSide from "./SettingLeftSide";
import SettingRightSide from "./SettingRIghtSide";

export default function SettingDetail(){
    return (
        <div className="flex gap-3 px-4 pt-34 bg-[#0B1224]">
            <SettingLeftSide />
            <SettingRightSide />
        </div>
    )
}