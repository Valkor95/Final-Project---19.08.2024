import PropTypes from 'prop-types';

import { Box, FormControl, FormControlLabel, Radio, RadioGroup, Typography } from '@mui/material';

const PaymentMethodForm = props => {
  const { formik } = props;
  const styles = paymentMethodFormStyles();

  return (
    <Box sx={styles.form}>
      <Typography variant="h6">Метод оплаты</Typography>
      <FormControl component="fieldset">
        <RadioGroup
          name="paymentMethod"
          value={formik.values.paymentMethod}
          onChange={formik.handleChange}
        >
          <FormControlLabel
            value="cashOnDelivery"
            control={<Radio />}
            label="Оплата при получении"
          />
          <FormControlLabel
            value="onlinePayment"
            control={<Radio />}
            label="Онлайн оплата"
          />
        </RadioGroup>
      </FormControl>
    </Box>
  );
};

const paymentMethodFormStyles = () => ({
  form: { mb: 4 },
});

PaymentMethodForm.propTypes = {
  formik: PropTypes.shape({
    values: PropTypes.shape({
      paymentMethod: PropTypes.string.isRequired,
    }).isRequired,
    handleChange: PropTypes.func.isRequired,
  }).isRequired,
};

export default PaymentMethodForm;
