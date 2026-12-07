import {useState, useEffect} from 'react'

function useFetch(url){
    const [data, setData] = useState(null)
    const [isPending, setIsPending] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        async function fetchData()
        {
            const token = localStorage.getItem('accessToken')
            const res = await fetch(url, {
                headers: {
                    'Content-Type': 'application/json',
                    ...(token ? { Authorization: `Bearer ${token}` } : {})
                }
            })

            fetch(url)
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
        }
        fetchData()
    }, [url])

    return {data, isPending, error}
}

export default useFetch