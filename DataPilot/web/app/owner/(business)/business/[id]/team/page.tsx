import AllTeamDetail from "@/components/ownerpagecomponent/team/AllTeamDetail";
import TeamHeader from "@/components/ownerpagecomponent/team/TeamHeader";
import TeamStat from "@/components/ownerpagecomponent/team/TeamStat";

export default function Teams(){
    return (
        <div className="w-full h-full">
            <TeamHeader />
            <TeamStat />
            <AllTeamDetail />
        </div>
    )
}