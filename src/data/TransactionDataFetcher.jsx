import React, { useState, useEffect } from 'react';
import { generateTraceId } from '../util/TraceIdGenerater.jsx';

function TransactionDataFetcher() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Define the async function inside the effect
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:8080/v1/transactions', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'traceId': generateTraceId(), // Add the trace ID header
          },
        });
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const json = await response.json();
        // console.log('Fetched data:', json); // Log the fetched data for debugging
        setData(json);  // Assuming the API returns an object with an 'objects' array
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []); // Empty dependency array ensures this runs exactly once on mount



  return {data, loading, error};
}

export default TransactionDataFetcher;
