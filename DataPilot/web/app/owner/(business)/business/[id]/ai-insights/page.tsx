import AiCustomTab from "@/components/ownerpagecomponent/ai-insight/AiCustomTab";
import AiInsightHeader from "@/components/ownerpagecomponent/ai-insight/AiInsightHeader";

export default function AiInsights() {
    return (
        <div className="w-full h-full">
            <AiInsightHeader />
            <AiCustomTab />
        </div>
    )
}