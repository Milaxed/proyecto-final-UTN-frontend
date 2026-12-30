import { useCallback, useState } from "react"

function useRequest (){
    
    const [loading, setLoading] = useState(false)
    const [response, setResponse] = useState(null)
    const [error, setError] = useState(null)


    /* Manejo de consulta al servidor, interaccion con los estados */
    const sendRequest = useCallback(async (requestCb) => {
        try{
            setLoading(true)
            const data = await requestCb()
            if(!data.ok){
                throw new Error(data.message)
            }
            setResponse(data)
            setError(null)
        }
        catch(error){
            setError(error.message)
            setResponse(null)
        }
        finally{
            setLoading(false)
        }
    }, [])

    return {loading, response, error, sendRequest}
}

export default useRequest