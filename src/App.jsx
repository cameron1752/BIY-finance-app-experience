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

const theme = createTheme({
  palette: {
    text: {
      primary: '#ffffff',
    },
  },
});

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

function createData(id, name, calories, fat, carbs, protein) {
  return { id, name, calories, fat, carbs, protein };
}

const rows = [
  createData('1', 'Frozen yoghurt', 159, 6.0, 24, 4.0),
  createData('2', 'Ice cream sandwich', 237, 9.0, 37, 4.3),
  createData('3', 'Eclair', 262, 16.0, 24, 6.0),
  createData('4', 'Cupcake', 305, 3.7, 67, 4.3),
  createData('5', 'Gingerbread', 356, 16.0, 49, 3.9),
];
const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'name', headerName: 'Name', width: 130 },
  { field: 'calories', headerName: 'Calories', width: 130 },
  { field: 'fat', headerName: 'Fat (g)', width: 130 },
  { field: 'carbs', headerName: 'Carbs (g)', width: 130 },
  { field: 'protein', headerName: 'Protein (g)', width: 130 },
]



function TabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

function App() {
  const [value, setValue] = useState(0)


  const [selectedRows, setSelectedRows] = useState([]);
  const selectedRowData = rows.filter((row) => selectedRows.includes(row.id));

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
            {/* quick at a glance cards */}
            {cards.map((item) => (
              <Grid key={item.id} size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex' }}>
                <QwikCard title={item.title} body={item.description} />
              </Grid>
            ))}
          </Grid>
        </Container>

        <Container maxWidth="lg">
          <Grid container spacing={2} sx={{ padding: 3 }}>

            {/* space for composite view of selected transaction */}

            {/* tabs */}
            <Tabs value={value} onChange={handleChange} aria-label="basic tabs example" sx={{
              '& .MuiTab-root': { color: 'white' },
              '& .Mui-selected': { color: 'light-blue' },
            }}>
              <Tab label="Transactions" {...a11yProps(0)} />
              <Tab label="Bills" {...a11yProps(1)} />
              <Tab label="Income" {...a11yProps(2)} />
              <Tab label="Settings" {...a11yProps(2)} />
            </Tabs>

            <TabPanel value={value} index={0}>
              <Grid container spacing={2} sx={{ padding: 3 }}>
                {/* at a glance for selected transaction */}
                <Grid key={1} size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex' }}>
                  <QwikCard title={selectedRowData.map((row) => (
                    <Typography key={row.id}>{row.name}</Typography>
                  ))} body={selectedRowData.map((row) => (
                    <Typography key={row.id}>{row.calories}</Typography>
                  ))} />
                </Grid>
                {/* table */}
                <Grid key={2} size={{ xs: 36, sm: 18, md: 9 }} sx={{ display: 'flex' }}>
                  <QwikDataGrid rows={rows} columns={columns} onSelectionChange={setSelectedRows} />
                </Grid>
              </Grid>
            </TabPanel>

            <TabPanel value={value} index={1}>
              <Grid container spacing={2} sx={{ padding: 3 }}>
                {/* at a glance for selected transaction */}
                <Grid key={1} size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex' }}>
                  <QwikCard title={selectedRowData.map((row) => (
                    <Typography key={row.id}>{row.name}</Typography>
                  ))} body={selectedRowData.map((row) => (
                    <Typography key={row.id}>{row.calories}</Typography>
                  ))} />
                </Grid>
                {/* table */}
                <Grid key={2} size={{ xs: 36, sm: 18, md: 9 }} sx={{ display: 'flex' }}>
                  <QwikDataGrid rows={rows} columns={columns} onSelectionChange={setSelectedRows} />
                </Grid>
              </Grid>
            </TabPanel>
            <TabPanel value={value} index={2}>
              <Grid container spacing={2} sx={{ padding: 3 }}>
                {/* at a glance for selected transaction */}
                <Grid key={1} size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex' }}>
                  <QwikCard title={selectedRowData.map((row) => (
                    <Typography key={row.id}>{row.name}</Typography>
                  ))} body={selectedRowData.map((row) => (
                    <Typography key={row.id}>{row.calories}</Typography>
                  ))} />
                </Grid>
                {/* table */}
                <Grid key={2} size={{ xs: 36, sm: 18, md: 9 }} sx={{ display: 'flex' }}>
                  <QwikDataGrid rows={rows} columns={columns} onSelectionChange={setSelectedRows} />
                </Grid>
              </Grid>
            </TabPanel>
            <TabPanel value={value} index={3}>
              <QwikDataGrid rows={rows} columns={columns} onSelectionChange={setSelectedRows} />

            </TabPanel>
          </Grid>
        </Container>
      </div>
    </ThemeProvider>
  )
}

export default App