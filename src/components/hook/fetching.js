import React, { useEffect, useState } from 'react'

const fetching = (url) => {
  const [data, setData] = useState(null);

    useEffect(() => {
        if (!url) return;
        fetch(url)
            .then((res) => res.json())
            .then((json) => setData(json))
            .catch(err => console.error(err));
    }, [url])
    
  return data;
}

export default fetching