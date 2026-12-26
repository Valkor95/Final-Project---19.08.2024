import { useState } from 'react';
import PropTypes from 'prop-types';

import { useFormik } from 'formik';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';

import { Alert, Grid } from '@mui/material';

import { ROUTES } from '@/fb/config/routes.js';
import { clearCart } from '@/fb/features/cart/stores/cartCount.js';
import CartListPreview from '@/fb/features/cart/components/CartListPreview.jsx';
import CartSummary from './child/CartSummary.jsx';
import ContactInfoForm from './child/ContactInfoForm.jsx';
import DeliveryMethodForm from './child/DeliveryMethodForm.jsx';
import PaymentMethodForm from './child/PaymentMethodForm.jsx';

const CheckoutList = props => {
  const { cartLines, unavailableEntries, catalogStatus, canCheckout, onRemoveUnavailable } = props;
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [warehouses, setWarehouses] = useState([]);
  const [deliveryMethod, setDeliveryMethod] = useState('pickup');

  const totalAmount = cartLines.reduce((total, line) => total + line.subtotal, 0);
  const totalQuantity = cartLines.reduce((total, line) => total + line.quantity, 0);

  const formik = useFormik({
    initialValues: {
      lastName: '',
      firstName: '',
      patronymic: '',
      phone: '',
      paymentMethod: 'cashOnDelivery',
      receiverLastName: '',
      receiverFirstName: '',
      receiverPatronymic: '',
      receiverPhone: '',
      warehouse: '',
      deliveryDate: '',
      agree: false,
    },
    validationSchema: Yup.object({
      lastName: Yup.string().required('Поле обязательно'),
      firstName: Yup.string().required('Поле обязательно'),
      patronymic: Yup.string().required('Поле обязательно'),
      phone: Yup.string().required('Поле обязательно'),
      paymentMethod: Yup.string().required('Поле обязательно'),
      agree: Yup.bool().oneOf([true], 'Подтвердите согласие'),
    }),
    onSubmit: async values => {
      if (!canCheckout) return;

      try {
        const response = await fetch('https://fakestoreapi.com/carts', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            userId: 1,
            date: new Date(),
            products: cartLines.map(({ id, quantity }) => ({ id, quantity })),
            ...values,
          }),
        });

        if (response.ok) {
          dispatch(clearCart());
          alert('Заказ успешно оформлен!');
          navigate(ROUTES.HOME);
        }
      } catch (error) {
        console.error('Ошибка отправки данных:', error);
      }
    },
  });

  return (
    <Grid
      component="form"
      onSubmit={formik.handleSubmit}
      container
      spacing={2}
    >
      <Grid
        item
        xs={12}
        md={6}
      >
        <CartListPreview
          lines={cartLines}
          unavailableEntries={unavailableEntries}
          onRemove={onRemoveUnavailable}
        />
        {unavailableEntries.length > 0 && (
          <Alert severity="warning">
            Товары не найдены. Удалите их или обновите страницу, чтобы продолжить оформление.
          </Alert>
        )}
        {catalogStatus === 'error' && (
          <Alert severity="error">Не удалось загрузить каталог. Обновите страницу.</Alert>
        )}
        {catalogStatus === 'loading' && cartLines.length > 0 && (
          <Alert severity="info">Загрузка данных корзины...</Alert>
        )}
        <ContactInfoForm
          formik={formik}
          setWarehouses={setWarehouses}
        />
        <DeliveryMethodForm
          formik={formik}
          deliveryMethod={deliveryMethod}
          setDeliveryMethod={setDeliveryMethod}
          warehouses={warehouses}
        />
        <PaymentMethodForm formik={formik} />
      </Grid>
      <Grid
        item
        xs={12}
        md={6}
      >
        <CartSummary
          formik={formik}
          totalAmount={totalAmount}
          totalQuantity={totalQuantity}
        />
      </Grid>
    </Grid>
  );
};

CheckoutList.propTypes = {
  cartLines: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      quantity: PropTypes.number.isRequired,
    }),
  ).isRequired,
  unavailableEntries: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
    }),
  ).isRequired,
  catalogStatus: PropTypes.oneOf(['loading', 'error', 'ready']).isRequired,
  canCheckout: PropTypes.bool.isRequired,
  onRemoveUnavailable: PropTypes.func.isRequired,
};

export default CheckoutList;
