import TeamMember from "./TeamMember";
import UploadDataSet from "./UploadDataSet";

export default function UploadAndTeam() {
    return (
        <div className="flex  gap-3 px-2 py-2">
            <TeamMember />
            <UploadDataSet />
        </div>
    )
}