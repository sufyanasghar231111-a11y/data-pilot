import LeftSide from "./ai-insight/LeftSide";
import RightSide from "./ai-insight/RightSide";

export default function AiInsight() {
    return (
        <div className="flex gap-3 pt-2 pb-2 h-[calc(100vh-184px)] min-h-0">
            <LeftSide />
            <RightSide />
        </div>
    )
}