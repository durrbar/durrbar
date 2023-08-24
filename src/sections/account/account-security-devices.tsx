'use client';

import { useState, useCallback, useEffect } from 'react';
// @mui
import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import Grid from '@mui/system/Unstable_Grid';
import TableRow from '@mui/material/TableRow';
import Checkbox from '@mui/material/Checkbox';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import CardHeader from '@mui/material/CardHeader';
import ListItemText from '@mui/material/ListItemText';
import TableContainer from '@mui/material/TableContainer';
// routes
import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';
// hooks
import { useUser } from './hooks';
import { useBoolean } from 'src/hooks/use-boolean';
// components
import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
import { ConfirmDialog } from 'src/components/custom-dialog';
import Image from 'src/components/image';
import {
  useTable,
  emptyRows,
  TableNoData,
  TableEmptyRows,
  TableHeadCustom,
  TableSelectedAction,
  TablePaginationCustom,
} from 'src/components/table';
// types
import { IAuthDevice } from '@aws-amplify/auth/lib-esm/types';
// redux
import { useDispatch } from 'src/redux/store';
import { getUserLoggedInDevices } from 'src/redux/slices/user';
//
import { parse } from 'next-useragent';
import { assetsUrl } from 'src/config-global';


// ----------------------------------------------------------------------

function useInitial() {
  const dispatch = useDispatch();

  const getUserLoggedInDevicesCallback = useCallback(() => {
    dispatch(getUserLoggedInDevices());
  }, [dispatch]);

  useEffect(() => {
    getUserLoggedInDevicesCallback();
  }, [getUserLoggedInDevicesCallback]);

  return null;
}

const TABLE_HEAD = [
  { id: 'device', label: 'Device' },
  { id: 'os', label: 'Operating System' },
  { id: 'browser', label: 'Browser' },
  { id: '', width: 88 },
];


// ----------------------------------------------------------------------

export default function AccountSecurityDevices() {

  useInitial();

  const { devices, onDeleteUserLoggedInDevice, onDeleteUserLoggedInDeviceAll } = useUser();

  const table = useTable();

  const router = useRouter();

  const confirm = useBoolean();

  const confirmAll = useBoolean();

  const [tableData, setTableData] = useState(devices);


  const dataInPage = devices.slice(
    table.page * table.rowsPerPage,
    table.page * table.rowsPerPage + table.rowsPerPage
  );

  const denseHeight = table.dense ? 52 : 72;

  const notFound = !devices.length;

  const handleDeleteRow = useCallback(
    (id: string) => {
      onDeleteUserLoggedInDevice(id);
      const deleteRow = tableData.filter((row) => row.id !== id);
      setTableData(deleteRow);

      table.onUpdatePageDeleteRow(dataInPage.length);
    },
    [dataInPage.length, onDeleteUserLoggedInDevice, table, tableData]
  );

  const handleDeleteRows = useCallback(() => {
    const deleteRows = tableData.filter((row) => !table.selected.includes(row.id));
    setTableData(deleteRows);

    table.onUpdatePageDeleteRows({
      totalRows: tableData.length,
      totalRowsInPage: dataInPage.length,
      totalRowsFiltered: devices.length,
    });
  }, [dataInPage.length, devices.length, table, tableData]);

  const handleEditRow = useCallback(
    (id: string) => {
      router.push(paths.dashboard.user.edit(id));
    },
    [router]
  );

  return (
    <>
      <Card sx={{ my: 3 }}>
        <CardHeader
          title="Logged-in Devices"
          // action={<Button
          //   variant="contained"
          //   color="error"
          //   onClick={() => {
          //     confirmAll.onTrue();
          //   }}
          // >
          //   Delete All
          // </Button>}
          sx={{ mb: 2 }} 
        />
          <TableContainer sx={{ position: 'relative', overflow: 'unset' }}>
            <TableSelectedAction
              dense={table.dense}
              numSelected={table.selected.length}
              rowCount={tableData.length}
              onSelectAllRows={(checked) =>
                table.onSelectAllRows(
                  checked,
                  tableData.map((row) => row.id)
                )
              }
              action={
                <Tooltip title="Delete">
                  <IconButton color="primary" onClick={confirm.onTrue}>
                    <Iconify icon="solar:trash-bin-trash-bold" />
                  </IconButton>
                </Tooltip>
              }
            />

            <Scrollbar>
              <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 960 }}>
                <TableHeadCustom
                  order={table.order}
                  orderBy={table.orderBy}
                  headLabel={TABLE_HEAD}
                  rowCount={tableData.length}
                  numSelected={table.selected.length}
                  onSort={table.onSort}
                  onSelectAllRows={(checked) =>
                    table.onSelectAllRows(
                      checked,
                      tableData.map((row) => row.id)
                    )
                  }
                />

                <TableBody>
                  {devices
                    .slice(
                      table.page * table.rowsPerPage,
                      table.page * table.rowsPerPage + table.rowsPerPage
                    )
                    .map((row) => (
                      <AccountSecurityDeviceTableRow
                        key={row.id}
                        row={row}
                        selected={table.selected.includes(row.id)}
                        onSelectRow={() => table.onSelectRow(row.id)}
                        onDeleteRow={() => handleDeleteRow(row.id)}
                        onEditRow={() => handleEditRow(row.id)}
                      />
                    ))}

                  <TableEmptyRows
                    height={denseHeight}
                    emptyRows={emptyRows(table.page, table.rowsPerPage, tableData.length)}
                  />

                  <TableNoData notFound={notFound} />
                </TableBody>
              </Table>
            </Scrollbar>
          </TableContainer>

          <TablePaginationCustom
            count={devices.length}
            page={table.page}
            rowsPerPage={table.rowsPerPage}
            onPageChange={table.onChangePage}
            onRowsPerPageChange={table.onChangeRowsPerPage}
            //
            dense={table.dense}
            onChangeDense={table.onChangeDense}
          />
        </Card>

      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Delete"
        content={
          <>
            Are you sure want to delete <strong> {table.selected.length} </strong> items?
          </>
        }
        action={
          <Button
            variant="contained"
            color="error"
            onClick={() => {
              handleDeleteRows();
              confirm.onFalse();
            }}
          >
            Delete
          </Button>
        }
      />
      <ConfirmDialog
        open={confirmAll.value}
        onClose={confirmAll.onFalse}
        title="Delete All"
        content={
          <>
            Are you sure want to delete all items?
          </>
        }
        action={
          <Button
            variant="contained"
            color="error"
            onClick={() => {
              onDeleteUserLoggedInDeviceAll();
              confirmAll.onFalse();
            }}
          >
            Delete
          </Button>
        }
      />
    </>
  );
}


// ----------------------------------------------------------------------

type Props = {
  selected: boolean;
  onEditRow: VoidFunction;
  row: IAuthDevice;
  onSelectRow: VoidFunction;
  onDeleteRow: VoidFunction;
};

export function AccountSecurityDeviceTableRow({
  row,
  selected,
  onSelectRow,
  onDeleteRow,
}: Props) {
  const { name } = row;

  const sessionData = parse(name);

  const {
    isBot,
    browser,
    browserVersion,
    isChrome,
    isOpera,
    isSafari,
    isEdge,
    isFirefox,
    deviceType,
    deviceVendor,
    engine,
    engineVersion,
    isMobile,
    isAndroid,
    isIpad,
    isIphone,
    isTablet,
    isChromeOS,
    isDesktop,
    isIE,
    isIos,
    isMac,
    isWindows,
    os,
    osVersion } = sessionData;
  
  const confirm = useBoolean();

  return (
    <>
      <TableRow hover selected={selected}>
        <TableCell padding="checkbox">
          <Checkbox checked={selected} onClick={onSelectRow} />
        </TableCell>

        <TableCell sx={{  justifyItems: "center" }}>
          
        <Grid container spacing={2} direction={"row"}>
            <Grid>
          <Image height={60} alt={
            (isDesktop && "monitor") ||
            (isTablet && "ipad") ||
            (isMobile && "iphone1") ||
            "unknown"} src={`${assetsUrl}/assets/devices/${
            (isDesktop && "monitor") ||
            (isTablet && "ipad") ||
            (isMobile && "iphone") ||
            ("unknown")}.png`
          } /></Grid></Grid>
        </TableCell>

        <TableCell sx={{  justifyItems: "center" }}>
          <Grid container spacing={2} direction={"row"}>
            <Grid>
            <Image width={50} alt={
                (isAndroid && "android") ||
                (isWindows && "windows") ||
                (isMac && "mac") ||
                (isChromeOS && "chrome") ||
                (isIos && "ios") ||
                "unknown"} src={`${assetsUrl}/assets/devices/${
                (isWindows && "windows") ||
                (isAndroid && "android") ||
                (isMac && "mac") ||
                (isChromeOS && "chrome") ||
                (isIos && "ios") ||
                ("unknown")}.png`
          } />
            </Grid>

            <Grid sx={{ my: 'auto' }}>
              <ListItemText
                primary={osVersion}
                secondary={os}
                primaryTypographyProps={{ typography: 'body2' }}
                secondaryTypographyProps={{ component: 'span', color: 'text.disabled' }}
              />
            </Grid>
          </Grid>
        </TableCell>

        <TableCell  sx={{  justifyItems: "center" }}>
          <Grid container spacing={2} direction={"row"}>
            <Grid>
              <Image width={50} alt={
                (isChrome && "chrome") ||
                (isEdge && "edge") ||
                (isFirefox && "firefox") ||
                (isOpera && "opera") ||
                (isSafari && "safari") ||
                (isIE && "internetexplorer") ||
                "unknown"} src={`${assetsUrl}/assets/devices/${
                (isChrome && "chrome") ||
                (isEdge && "edge") ||
                (isFirefox && "firefox") ||
                (isOpera && "opera") ||
                (isSafari && "safari") ||
                (isIE && "internetexplorer") ||
                ("unknown")}.png`
              } />
            </Grid>

            <Grid>
              <ListItemText
                primary={browserVersion}
                secondary={browser}
                primaryTypographyProps={{ typography: 'body2' }}
                secondaryTypographyProps={{ component: 'span', color: 'text.disabled' }}
                />
            </Grid>
          </Grid>
        </TableCell>

        <TableCell align="right" sx={{ px: 1, whiteSpace: 'nowrap' }}>
          <Tooltip title="Delete Session" placement="top" arrow>
            <IconButton color="error" onClick={() => confirm.onTrue()}>
              <Iconify icon="solar:trash-bin-trash-bold" />
            </IconButton>
          </Tooltip>
        </TableCell>
      </TableRow>

      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Delete"
        content="Are you sure want to delete?"
        action={
          <Button variant="contained" color="error" onClick={onDeleteRow}>
            Delete
          </Button>
        }
      />
    </>
  );
}

