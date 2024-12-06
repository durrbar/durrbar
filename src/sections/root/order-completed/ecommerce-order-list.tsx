import type { ICheckoutItem } from 'src/types/checkout';

import { Table, TableRow, TableBody, TableCell, TableHead, TableContainer } from '@mui/material';

import { Scrollbar } from 'src/components/scrollbar';

import EcommerceOrderItem from './ecommerce-order-item';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { id: 'product', label: 'Product' },
  { id: 'price', label: 'Price' },
  { id: 'quantity', label: 'Quantity' },
  { id: 'subTotal', label: 'Subtotal', align: 'right' },
];

// ----------------------------------------------------------------------

type Props = {
  products: ICheckoutItem[];
};

export default function EcommerceOrderList({ products }: Props) {
  return (
    <TableContainer
      sx={{
        overflow: 'unset',
        borderRadius: 2,
        border: (theme) => `dashed 1px ${theme.vars.palette.divider}`,
      }}
    >
      <Scrollbar>
        <Table sx={{ minWidth: 720 }}>
          <TableHead
            sx={{
              backgroundColor: 'transparent',
              borderBottom: (theme) => `solid 1px ${theme.vars.palette.divider}`,
            }}
          >
            <TableRow>
              {TABLE_HEAD.map((headCell) => (
                <TableCell
                  key={headCell.id}
                  align="left"
                  sx={{ color: 'text.primary', backgroundColor: 'transparent' }}
                >
                  {headCell.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {products.map((product) => (
              <EcommerceOrderItem key={product.id} product={product} />
            ))}
          </TableBody>
        </Table>
      </Scrollbar>
    </TableContainer>
  );
}
