import DataAndSupport from "./Data&Support";
import InformationAndBusiness from "./Information&Business";

export default function AccountSetting(){
    return (
        <div className="pt-2 bg-[#0B1224]">
            <InformationAndBusiness />
            <DataAndSupport />
        </div>
    )
}