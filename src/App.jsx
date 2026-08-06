import { useState } from 'react'
import './App.css'
import MenuAppBar from './components/MenuAppBar.jsx'
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Container from '@mui/material/Container';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';

import QwikCard from './components/QwikCard.jsx';
import Grid from '@mui/material/Grid';
import { Typography } from '@mui/material';
import Box from '@mui/material/Box';
import QwikDataGrid from './components/QwikDataGrid.jsx';
import TransactionDataFetcher from './data/TransactionDataFetcher.jsx';

const theme = createTheme({
  palette: {
    text: { primary: '#ffffff' },
  },
});

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

const columns = [
  { field: 'description', headerName: 'Description', width: 250 },
  { field: 'category', headerName: 'Category', width: 165 },
  { field: 'amount', headerName: 'Amount', width: 165 },
  { field: 'date', headerName: 'Date', width: 165 },
  { field: 'pending', headerName: 'Pending', width: 130 },
]

function TabPanel({ children, value, index, ...other }) {
  return (
    <div role="tabpanel" hidden={value !== index} id={`simple-tabpanel-${index}`} aria-labelledby={`simple-tab-${index}`} {...other}>
      {value === index && (
        <Box sx={{ p: 3 }}>{children}</Box>
      )}
    </div>
  );
}

function getPendingBills(billsData) {
    let totalPending = 0;

    billsData.forEach(bill => {
        if (bill.pending === true) {
            totalPending += bill.amount;
        }
    });
    return '$' +totalPending;
}

function getPaidBills(billsData){
    let totalPaid = 0;

    billsData.forEach(bill => {
        if (bill.pending === false) {
            totalPaid += bill.amount;
        }
    });

    return '$' + totalPaid;
}

function getCurrentBalance(transactionData, billsData, incomeData) {
    let totalIncome = 0;
    let totalBills = 0;
    let totalTransactions = 0;

    incomeData.forEach(income => {
      if (income.pending === false) {
        totalIncome += income.amount;
      }
    });

    billsData.forEach(bill => {
      if (bill.pending === false) {
        totalBills += bill.amount;
      }
    });

    transactionData.forEach(transaction => {
      if (transaction.pending === false) {
        totalTransactions += transaction.amount;
      }
    });

    const currentBalance = totalIncome - (totalBills + totalTransactions);
    return '$' + currentBalance;
}

function getPendingBalance(transactionData, billsData, incomeData) {
    let totalIncome = 0;
    let totalBills = 0;
    let totalTransactions = 0;

    incomeData.forEach(income => {
      if (income.pending === false) {
        totalIncome += income.amount;
      }
    });

        billsData.forEach(bill => {
        totalBills += bill.amount;
    });

    transactionData.forEach(transaction => {
        totalTransactions += transaction.amount;
    });

    const pendingBalance = totalIncome - (totalBills + totalTransactions);
    return '$' + pendingBalance;
}

function getSumByCategory(data, category) {
  let amount = 0;

  console.log('Calculating sum for category:', category);

  data.forEach(item => {
    if (item.category === category && item.pending === false) {
      amount += item.amount;
    }
  });
  return '$' + amount.toFixed(2);
}

function App() {
  const [value, setValue] = useState(0)
  const [selectedRows, setSelectedRows] = useState([]);
  const [selectedRowBills, setSelectedBillRows] = useState([]);
  const [selectedRowIncome, setSelectedIncomeRows] = useState([]);

  // transactions call
  const { data: transactionRows = [], loading, error } = TransactionDataFetcher(0);
  // bills call
  const { data: billsRows = [], loading: billsLoading, error: billsError } = TransactionDataFetcher(1);
  // income call
  const { data: incomeRows = [], loading: incomeLoading, error: incomeError } = TransactionDataFetcher(2);

  // 2. Point selected row filtering directly to your live API array state
  const selectedRowData = transactionRows.filter((row) => selectedRows.includes(row.id));
  const selectedRowBillsData = billsRows.filter((row) => selectedRowBills.includes(row.id));
  const selectedRowIncomeData = incomeRows.filter((row) => selectedRowIncome.includes(row.id));

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const cards = [
    { id: 1, title: 'Current Balance', description: getCurrentBalance(transactionRows, billsRows, incomeRows) },
    { id: 2, title: 'Pending Balance', description: getPendingBalance(transactionRows, billsRows, incomeRows) },
    { id: 3, title: 'Bills Remaining', description: getPendingBills(billsRows) },
    { id: 4, title: 'Bills Paid', description: getPaidBills(billsRows) },
  ];

  return (
    <ThemeProvider theme={theme}>
      <div className="App">
        <Container maxWidth="lg">
          <MenuAppBar />
          <Grid container spacing={2} sx={{ padding: 3 }}>
            {cards.map((item) => (
              <Grid key={item.id} size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex' }}>
                <QwikCard title={item.title} body={item.description} />
              </Grid>
            ))}
          </Grid>
        </Container>

        <Container maxWidth="lg">
          <Grid container spacing={2} sx={{ padding: 3 }}>
            <Tabs value={value} onChange={handleChange} aria-label="basic tabs example" sx={{
              '& .MuiTab-root': { color: 'white' },
              '& .Mui-selected': { color: 'light-blue' },
            }}>
              <Tab label="Transactions" {...a11yProps(0)} />
              <Tab label="Bills" {...a11yProps(1)} />
              <Tab label="Income" {...a11yProps(2)} />
              <Tab label="Settings" {...a11yProps(3)} /> {/* Fixed index mapping issue */}
            </Tabs>

            {/* Tab 0: Transactions */}
            <TabPanel value={value} index={0}>
              <Grid container spacing={2} sx={{ padding: 3 }}>
                {/* <Grid key={1} size={{ xs: 12, sm: 6, md: 2 }} sx={{ display: 'flex' }}>
                  <QwikCard 
                    category={selectedRowData.map((row) => <Typography key={row.id}>{row.category}</Typography>)}
                    body={selectedRowData.map((row) => <Typography key={row.id}>{getSumByCategory(transactionRows, row.category)}</Typography>)} 
                  />
                </Grid> */}
                <Grid key={2} size={{ xs: 36, sm: 18, md: 12 }} sx={{ display: 'flex' }}>
                  {loading ? <p>Loading data...</p> : (
                    <QwikDataGrid rows={transactionRows} columns={columns} onSelectionChange={setSelectedRows} currentTab={value} />
                  )}
                </Grid>
              </Grid>
            </TabPanel>
            <TabPanel value={value} index={1}>
              <Grid container spacing={2} sx={{ padding: 3 }}>
                {/* <Grid key={1} size={{ xs: 12, sm: 6, md: 2 }} sx={{ display: 'flex' }}>
                  <QwikCard 
                    category={selectedRowBillsData.map((row) => <Typography key={row.id}>{row.category}</Typography>)} 
                    body={selectedRowBillsData.map((row) => <Typography key={row.id}>{getSumByCategory(billsRows, row.category)}</Typography>)} 
                  />
                </Grid> */}
                <Grid key={2} size={{ xs: 36, sm: 18, md: 12 }} sx={{ display: 'flex' }}>
                  <Box sx={{ width: '100%', height: 400 }}>
                  {loading ? <p>Loading data...</p> : (
                    <QwikDataGrid rows={billsRows} columns={columns} onSelectionChange={setSelectedBillRows} currentTab={value}/>
                  )}
                  </Box>
                </Grid>
              </Grid>
            </TabPanel>

            {/* Tab 2: Income */}
            <TabPanel value={value} index={2}>
              <Grid container spacing={2} sx={{ padding: 3 }}>
                {/* <Grid key={1} size={{ xs: 12, sm: 6, md: 2 }} sx={{ display: 'flex' }}>
                  <QwikCard 
                    category={selectedRowIncomeData.map((row) => <Typography key={row.id}>{row.category}</Typography>)}
                    body={selectedRowIncomeData.map((row) => <Typography key={row.id}>{getSumByCategory(incomeRows, row.category)}</Typography>)} 
                  />
                </Grid> */}
                <Grid key={2} size={{ xs: 36, sm: 18, md: 12 }} sx={{ display: 'flex' }}>
                  {loading ? <p>Loading data...</p> : (
                    <QwikDataGrid rows={incomeRows} columns={columns} onSelectionChange={setSelectedIncomeRows} currentTab={value}/>
                  )}
                </Grid>
              </Grid>
            </TabPanel>

            {/* Tab 3: Settings */}
            <TabPanel value={value} index={3}>
              {loading ? <p>Loading data...</p> : (
                <QwikDataGrid rows={transactionRows} columns={columns} onSelectionChange={setSelectedRows} currentTab={value}/>
              )}
            </TabPanel>
          </Grid>
        </Container>
      </div>
    </ThemeProvider>
  )
}

export default App
