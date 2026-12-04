import DataSetAllDetail from "@/components/ownerpagecomponent/dataset/DataSetAllDetail";
import DataSetHeader from "@/components/ownerpagecomponent/dataset/DataSetHeader";
import DataSetStat from "@/components/ownerpagecomponent/dataset/DataSetStat";
import FilterDataset from "@/components/ownerpagecomponent/dataset/FilterDataset";

export default function Notification() {
    return (
        <div className="w-full h-full">
            <DataSetHeader />
            <DataSetStat />
            <FilterDataset />
            <DataSetAllDetail />
        </div>
    )
}