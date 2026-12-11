import type { Dispatch, SetStateAction } from 'react'


export type counters = {
    internCount:number;
    setInternCount: Dispatch<SetStateAction<number>>;
    respondCount:number; 
    setRespondCount: Dispatch<SetStateAction<number>>;
}