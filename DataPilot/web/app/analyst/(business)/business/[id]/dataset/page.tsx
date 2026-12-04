import AllDataSetDetail from "@/components/analystComponent/singlebusiness/dataset/AllDataSetDetail";
import DataSetFilter from "@/components/analystComponent/singlebusiness/dataset/DataSetFIlter";
import DataSetHeader from "@/components/analystComponent/singlebusiness/dataset/DataSetHeader";
import DataSetStat from "@/components/analystComponent/singlebusiness/dataset/DatasetStat";

export default function DataSet() {
    return (
        <div className="w-full h-full">
            <DataSetHeader />
            <DataSetStat />
            <DataSetFilter />
            <AllDataSetDetail />
        </div>
    )
}