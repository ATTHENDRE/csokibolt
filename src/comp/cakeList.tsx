import { useEffect, useState } from "react";

function CakeList(){

    type cakeType = "vanilia"|"csoki"|"epres"


    interface Cake{
        id: number;
        name: string;
        price: number;
        meret: number;
        fajta: cakeType;
        lactosFree: Boolean;
    }

    const API = "http://localhost:3000/cakes"

    const [cakes, setCakes] = useState<Cake[]>([])
    const [error, setError] = useState("")
    const [loading,setLoading] = useState(true)

    useEffect(()=>{
        const adatLekeres = async () => {
        try{
            const response = await fetch(API)
            const data: Cake[] = await response.json()

            setCakes(data)
        }catch(err){
            setError(
                err instanceof Error ? err.message : "Hiba"
            )
        }finally{
            setLoading(false)
        }
        }
            adatLekeres()
        }, [])


        if(loading){
            return <>
            <p>loading</p>
            </>
        }
        if(error){
            return <>
            <h2>{error}</h2>
            </>
        }

    return <>
        <h2>Sütik</h2>
        {
            cakes.length === 0 ? (
                <p>Nincs elerheto suti</p>
            ) : 
            cakes.map((cake)=>{<h3>{cake.name}</h3>
            })
        }
    </>
}

export default CakeList;

