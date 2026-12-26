"use client"
import { useAppSelector } from "@/hooks/reduxHook";
import {
    RiDatabase2Fill,
    RiCheckboxCircleFill,
    RiLoader4Fill,
    RiErrorWarningFill
} from "@remixicon/react";

export default function StatData() {
    const { getDataSet } = useAppSelector((state) => state.getDataset)
    const data = [
        {
            name: "Total Datasets",
            value: getDataSet?.totalDataSet,
            icon: RiDatabase2Fill,
            color: "bg-blue-500/15 text-blue-400",
            vsLastMonth: getDataSet?.percentageOfTotal,
        },
        {
            name: "Successful",
            value: getDataSet?.completeDataSet,
            icon: RiCheckboxCircleFill,
            color: "bg-emerald-500/15 text-emerald-400",
            vsLastMonth: getDataSet?.percentageOfComplete,
        },
        {
            name: "Processing",
            value: getDataSet?.processDataSet,
            icon: RiLoader4Fill,
            color: "bg-amber-500/15 text-amber-400",
            vsLastMonth: getDataSet?.percentageOfProcess,
        },
        {
            name: "Failed",
            value: getDataSet?.failedDataSet,
            icon: RiErrorWarningFill,
            color: "bg-red-500/15 text-red-400",
            vsLastMonth: getDataSet?.percentageOfFailed,
        },
    ];

    return data;
}