import GeneralSetting from "./GeneralSetting"
import BusinessProfile from "./BusinessProfile"
import DataUpload from "./Data&Upload"

export default function SettingRightSide() {

    return (
        <div className="w-[100%] pt-8 pl-80 ">
            <GeneralSetting />
            <BusinessProfile />
            <DataUpload />
        </div>
    )
}