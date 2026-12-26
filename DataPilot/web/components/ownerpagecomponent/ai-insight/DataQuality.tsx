import DataQualityHeader from "./data-quality/DataQualityHeader";
import DataQualityStat from "./data-quality/DataQualityStat";

export default function DataQuality(){
    return (
        <div>
            <DataQualityHeader />
            <DataQualityStat />
        </div>
    )
}