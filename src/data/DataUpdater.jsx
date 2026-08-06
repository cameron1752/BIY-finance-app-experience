import { generateTraceId } from '../util/TraceIdGenerater.jsx';

// 1. Add "signal" as the third optional parameter 👈
async function patchTransaction(draftRow, currentTab, signal = null) {
    console.log('Posting transaction:', draftRow);
    draftRow.accountId = '2038010339'; 
    let endpoint = "";

    switch (currentTab) {
        case 0: 
            draftRow.type = 'transaction';
            endpoint = "transactions";
            break;
        case 1: 
            draftRow.type = 'bill';
            endpoint = "bills";
            break;
        case 2: 
            draftRow.type = 'income';
            endpoint = "incomes";
            break;
        default:
            console.error('Unknown tab index:', currentTab);
            return;
    }

    console.log('Draft row after adding accountId, id, and type:', draftRow);

    // 2. Add the signal directly into the fetch options object 👈
    const response = await fetch('http://localhost:8080/v1/' + endpoint, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
            'traceId': generateTraceId(),
            'accountId': '2038010339',
        },
        body: JSON.stringify(draftRow),
        signal: signal // 👈 Links this fetch request to the AbortController
    });

    if (!response.ok) {
        // Fix: Changed response.JSON to response.status to avoid console undefined errors
        console.log(`HTTP error! status: ${response.status}`);
        throw new Error(`HTTP error! status: ${response.status}`);
    } else {
        console.log(`HTTP success! status: ${response.json()}`);
    }

    return response.json();
}

export default patchTransaction;
