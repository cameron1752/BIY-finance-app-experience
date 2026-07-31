
import { DataGrid } from '@mui/x-data-grid';

function normalizeSelection(newSelection) {
  return Array.from(newSelection.ids ?? newSelection);
}

export default function DessertDataGrid({ rows, columns, onSelectionChange }) {
  const handleSelectionChange = (newSelection) => {
    const idsArray = normalizeSelection(newSelection);
    onSelectionChange(idsArray);
  };

    const paginationModel = { page: 0, pageSize: 5 };
    return (
        <DataGrid
            rows={rows}
            columns={columns}
            initialState={{ pagination: { paginationModel } }}
            pageSizeOptions={[5, 10]}
            checkboxSelection
            onRowSelectionModelChange={handleSelectionChange}
            sx={{ border: 0 , color: 'rgba(0, 0, 0, 0.87)' }}
        />)
}