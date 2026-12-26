import { AllBusiness } from "@/contexts/BusinessContext";
import { GetReport } from "./reportType";
import { OnlyDataSet } from "./dataSetType";
import { TeamMemberType } from "@/store/slice/teamSlice";

export type SearchType =
    | (AllBusiness & { types: 'business', id: AllBusiness['id'] })
    | (GetReport & { types: 'report', id: GetReport['id'] })
    | (OnlyDataSet & { types: 'dataset', id: OnlyDataSet['id'] })
    | (TeamMemberType & { types: 'businessMember', id: TeamMemberType['id']})