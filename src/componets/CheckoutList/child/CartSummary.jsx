import PropTypes from 'prop-types';

import { Box, Button, Checkbox, FormControlLabel, Typography } from '@mui/material';

const CartSummary = props => {
  const { formik, totalAmount, totalQuantity } = props;
  const styles = cartSummaryStyles();

  return (
    <Box sx={styles.summary}>
      <Typography variant="h4">Корзина</Typography>
      <Typography variant="h6">Итого:</Typography>
      <Typography variant="body1">${totalAmount.toFixed(2)}</Typography>
      <Typography variant="body2">Количество товаров: {totalQuantity}</Typography>
      <FormControlLabel
        control={
          <Checkbox
            name="agree"
            color="primary"
            checked={formik.values.agree}
            onChange={formik.handleChange}
          />
        }
        label="I confirm the order, I accept the terms of the user agreement"
      />
      {formik.touched.agree && formik.errors.agree && (
        <Typography color="error">{formik.errors.agree}</Typography>
      )}
      <Button
        color="primary"
        variant="contained"
        type="submit"
      >
        Оформить заказ
      </Button>
    </Box>
  );
};

const cartSummaryStyles = () => ({
  summary: { p: 2, border: '1px solid gray', borderRadius: 2, width: { xs: '100%', lg: '80%' } },
});

CartSummary.propTypes = {
  formik: PropTypes.shape({
    values: PropTypes.shape({
      agree: PropTypes.bool.isRequired,
    }).isRequired,
    handleChange: PropTypes.func.isRequired,
    touched: PropTypes.shape({
      agree: PropTypes.bool,
    }).isRequired,
    errors: PropTypes.shape({
      agree: PropTypes.string,
    }).isRequired,
  }).isRequired,
  totalAmount: PropTypes.number.isRequired,
  totalQuantity: PropTypes.number.isRequired,
};

export default CartSummary;
