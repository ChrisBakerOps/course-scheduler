import {useState, useEffect} from 'react'

function useFetch(url){
    const [data, setData] = useState(null)
    const [isPending, setIsPending] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const token = localStorage.getItem('accessToken')
        fetch(url, {
            headers: {
                'Content-Type': 'application/json',
                ...(token ? { Authorization: `Bearer ${token}` } : {})
            }
        })
            .then(res => {
                if (!res.ok) throw Error("Could not fetch data")
                return res.json()
            })
            .then(result => {
                setData(result)
                setIsPending(false)
            })
            .catch(err => {
                setError(err.message)
                setIsPending(false)
            })
    }, [url])

    return {data, isPending, error}
}

export default useFetch