import AiInsightHeader from "./AiInsightHeader";
import AiInsightStat from "./AiInsightStat";
import AiSuggestion from "./AiSuggestion";
import SalesAndRecommendation from "./Sales&Recommendation";

export default function LeftSide() {
    return (
        <div className="w-[68%] ">
            <AiInsightHeader />
            <AiInsightStat />
            <AiSuggestion />
            {/* <SalesAndRecommendation /> */}
        </div>
    )
}