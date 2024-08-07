import type { ICheckoutItem } from 'src/types/checkout';

import { Table, TableRow, TableBody, TableCell, TableHead, TableContainer } from '@mui/material';

import { Scrollbar } from 'src/components/scrollbar';

import EcommerceCartItem from './cart-item';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { id: 'product', label: 'Product' },
  { id: 'price', label: 'Price' },
  { id: 'quantity', label: 'Quantity' },
  { id: 'subTotal', label: 'Subtotal', align: 'right' },
  { id: '' },
];

// ----------------------------------------------------------------------

type Props = {
  products: ICheckoutItem[];
  wishlist?: boolean;
  onDelete: (id: string) => void;
  onDecreaseQuantity: (id: string) => void;
  onIncreaseQuantity: (id: string) => void;
};

export default function CartList({
  products,
  wishlist = false,
  onDelete,
  onDecreaseQuantity,
  onIncreaseQuantity,
}: Props) {
  return (
    <TableContainer sx={{ overflow: 'unset' }}>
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
              <EcommerceCartItem
                key={product.id}
                product={product}
                wishlist={wishlist}
                onDelete={() => onDelete(product.id)}
                onDecrease={() => onDecreaseQuantity(product.id)}
                onIncrease={() => onIncreaseQuantity(product.id)}
              />
            ))}
          </TableBody>
        </Table>
      </Scrollbar>
    </TableContainer>
  );
}
