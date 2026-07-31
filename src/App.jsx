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
import DataFetcher from './data/DataFetcher.jsx';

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
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'description', headerName: 'Description', width: 130 },
  { field: 'category', headerName: 'Category', width: 130 },
  { field: 'amount', headerName: 'Amount', width: 130 },
  { field: 'date', headerName: 'Date', width: 130 },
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

function App() {
  const [value, setValue] = useState(0)
  const [selectedRows, setSelectedRows] = useState([]);

  // 1. Call your data fetcher hook
  const { data: transactionRows = [], loading, error } = DataFetcher();

  // 2. Point selected row filtering directly to your live API array state
  const selectedRowData = transactionRows.filter((row) => selectedRows.includes(row.id));

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const cards = [
    { id: 1, title: 'Current Balance', description: 'Plants are essential for all life.' },
    { id: 2, title: 'Pending Balance', description: 'Animals are a part of nature.' },
    { id: 3, title: 'Bills Remaining', description: 'Humans depend on plants and animals for survival.' },
    { id: 4, title: 'Bills Paid', description: 'Aliens are a hypothetical part of the universe.' },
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
                <Grid key={1} size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex' }}>
                  <QwikCard 
                    title={selectedRowData.map((row) => <Typography key={row.id}>{row.description}</Typography>)} 
                    body={selectedRowData.map((row) => <Typography key={row.id}>{row.amount}</Typography>)} 
                  />
                </Grid>
                <Grid key={2} size={{ xs: 36, sm: 18, md: 9 }} sx={{ display: 'flex' }}>
                  {loading ? <p>Loading data...</p> : (
                    <QwikDataGrid rows={transactionRows} columns={columns} onSelectionChange={setSelectedRows} />
                  )}
                </Grid>
              </Grid>
            </TabPanel>

            {/* Tab 1: Bills */}
            <TabPanel value={value} index={1}>
              <Grid container spacing={2} sx={{ padding: 3 }}>
                <Grid key={1} size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex' }}>
                  <QwikCard 
                    title={selectedRowData.map((row) => <Typography key={row.id}>{row.description}</Typography>)} 
                    body={selectedRowData.map((row) => <Typography key={row.id}>{row.amount}</Typography>)} 
                  />
                </Grid>
                <Grid key={2} size={{ xs: 36, sm: 18, md: 9 }} sx={{ display: 'flex' }}>
                  {loading ? <p>Loading data...</p> : (
                    <QwikDataGrid rows={transactionRows} columns={columns} onSelectionChange={setSelectedRows} />
                  )}
                </Grid>
              </Grid>
            </TabPanel>

            {/* Tab 2: Income */}
            <TabPanel value={value} index={2}>
              <Grid container spacing={2} sx={{ padding: 3 }}>
                <Grid key={1} size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex' }}>
                  <QwikCard 
                    title={selectedRowData.map((row) => <Typography key={row.id}>{row.description}</Typography>)} 
                    body={selectedRowData.map((row) => <Typography key={row.id}>{row.amount}</Typography>)} 
                  />
                </Grid>
                <Grid key={2} size={{ xs: 36, sm: 18, md: 9 }} sx={{ display: 'flex' }}>
                  {loading ? <p>Loading data...</p> : (
                    <QwikDataGrid rows={transactionRows} columns={columns} onSelectionChange={setSelectedRows} />
                  )}
                </Grid>
              </Grid>
            </TabPanel>

            {/* Tab 3: Settings */}
            <TabPanel value={value} index={3}>
              {loading ? <p>Loading data...</p> : (
                <QwikDataGrid rows={transactionRows} columns={columns} onSelectionChange={setSelectedRows} />
              )}
            </TabPanel>
          </Grid>
        </Container>
      </div>
    </ThemeProvider>
  )
}

export default App
