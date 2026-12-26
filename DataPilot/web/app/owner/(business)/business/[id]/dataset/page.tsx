import DataSetAllDetail from "@/components/ownerpagecomponent/dataset/DataSetAllDetail";
import DataSetHeader from "@/components/ownerpagecomponent/dataset/DataSetHeader";
import DataSetStat from "@/components/ownerpagecomponent/dataset/DataSetStat";

export default function Notification() {
    return (
        <div className="w-full h-full">
            <DataSetHeader />
            <DataSetStat />
            <DataSetAllDetail />
        </div>
    )
}