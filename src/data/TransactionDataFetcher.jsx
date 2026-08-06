import React, { useState, useEffect } from 'react';
import { generateTraceId } from '../util/TraceIdGenerater.jsx';

function TransactionDataFetcher(currentTab) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Define the async function inside the effect
    const fetchData = async () => {

      try {
        let endpoint = "";

        switch (currentTab) {
          case 0:
            endpoint = "transactions";
            break;
          case 1:
            endpoint = "bills";
            break;
          case 2:
            endpoint = "incomes";
            break;
          default:
            console.error('Unknown tab index:', currentTab);
            return;
        }

        // 2. Add the signal directly into the fetch options object 👈
        const response = await fetch('http://localhost:8080/v1/' + endpoint, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'traceId': generateTraceId(), // Add the trace ID header
            'accountId': '2038010339'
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



  return { data, loading, error };
}

export default TransactionDataFetcher;
