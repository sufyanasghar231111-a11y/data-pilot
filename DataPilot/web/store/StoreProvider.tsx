"use client"
import { Provider } from "react-redux";
import { AppStore, makeStore } from "./store";
import { useRef } from "react";

export default function StoreProvider({ children }: { children: React.ReactNode }) {
    
    const storeRef = useRef<AppStore | null>(null)

    // eslint-disable-next-line react-hooks/refs
    if (!storeRef.current) {
        storeRef.current = makeStore()
    }

    // eslint-disable-next-line react-hooks/refs
    return <Provider store={storeRef.current}>
        {children}
    </Provider>

}