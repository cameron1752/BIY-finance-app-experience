import { useState } from 'react'
import './App.css'
import MenuAppBar from './components/MenuAppBar.jsx'
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { Card, CardContent, Typography, Grid, Box } from '@mui/material';
import Container from '@mui/material/Container';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { DataGrid } from '@mui/x-data-grid';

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


const paginationModel = { page: 0, pageSize: 5 };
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
    { id: 1, title: 'Plants', description: 'Plants are essential for all life.' },
    { id: 2, title: 'Animals', description: 'Animals are a part of nature.' },
    { id: 3, title: 'Humans', description: 'Humans depend on plants and animals for survival.' },
    { id: 4, title: 'Aliens', description: 'Aliens are a hypothetical part of the universe.' },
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
                <Card sx={{ display: 'flex', flexDirection: 'column', width: '100%', minHeight: 180 }}>
                  <CardContent sx={{ flexGrow: 1, color: 'rgba(0, 0, 0, 0.87)' }}>
                    <Typography variant="h5">{item.title}</Typography>
                    <Typography variant="body2">{item.description}</Typography>
                  </CardContent>
                </Card>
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
              <Tab label="Item One" {...a11yProps(0)} />
              <Tab label="Item Two" {...a11yProps(1)} />
              <Tab label="Item Three" {...a11yProps(2)} />
            </Tabs>

            <TabPanel value={value} index={0}>
              <Grid container spacing={2} sx={{ padding: 3 }}>
                {/* at a glance for selected transaction */}
                <Grid key={1} size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex' }}>
                  <Card sx={{ display: 'flex', flexDirection: 'column', width: '100%', minHeight: 180 }}>
                    <CardContent sx={{ flexGrow: 1, color: 'rgba(0, 0, 0, 0.87)' }}>
                      <Typography variant="h5">{selectedRowData.map((row) => (
                        <Typography key={row.id}>{row.name}</Typography>
                      ))}</Typography>
                      <Typography variant="body2">{selectedRowData.map((row) => (
                        <Typography key={row.id}>{row.calories}</Typography>
                      ))}</Typography>
                    </CardContent>
                  </Card>
                </Grid>
                {/* table */}
                <Grid key={2} size={{ xs: 36, sm: 18, md: 9 }} sx={{ display: 'flex' }}>
                  <DataGrid
                    rows={rows}
                    columns={columns}
                    initialState={{ pagination: { paginationModel } }}
                    pageSizeOptions={[5, 10]}
                    checkboxSelection
                    onRowSelectionModelChange={(newSelection) => {
                      const idsArray = Array.from(newSelection.ids ?? newSelection);
                      setSelectedRows(idsArray);
                    }}
                    sx={{ border: 0 }}
                  />
                </Grid>
              </Grid>
            </TabPanel>

            <TabPanel value={value} index={1}>
              <Typography>This is the content for Item Two, testing the data grid. </Typography>
              <DataGrid
                rows={rows}
                columns={columns}
                initialState={{ pagination: { paginationModel } }}
                pageSizeOptions={[5, 10]}
                checkboxSelection
                onRowSelectionModelChange={(newSelection) => {
                  const idsArray = Array.from(newSelection.ids ?? newSelection);
                  setSelectedRows(idsArray);
                }}
                sx={{ border: 0 }}
              />

              <Box sx={{ mt: 2 }}>
                <Typography variant="h6">Selected:</Typography>
                {selectedRowData.map((row) => (
                  <Typography key={row.id}>{row.name}</Typography>
                ))}
              </Box>

            </TabPanel>
            <TabPanel value={value} index={2}>
              <Typography>This is the content for Item Three.</Typography>
            </TabPanel>
          </Grid>
        </Container>
      </div>
    </ThemeProvider>
  )
}

export default App