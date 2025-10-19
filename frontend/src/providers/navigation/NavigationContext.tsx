

import { useContext, createContext } from "react";




type NavigationContextType = {
    currentPage: string
    navigate:(Page:string) => void
};

export const NavigationContext = createContext<NavigationContextType | undefined >(undefined);

export const useNavigation = () => {
    const context = useContext(NavigationContext);

    if (!context){
         throw new Error    (" must e within NavigationProvider");
    }

    return context;
}