import ProfileUpdate from "./ProfileUpdate";
import SettingPreference from "./SettingPreference";

export default function SettingDetail() {
    return (
        <div className="flex  px-5 py-4 gap-3 bg-[#0B1224]">
            <ProfileUpdate />
            <SettingPreference />
        </div>
    )
}