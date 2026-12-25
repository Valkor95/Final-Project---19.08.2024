import { useState } from 'react';

import { useFormik } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';

import { Grid } from '@mui/material';

import { ROUTES } from '@/fb/config/routes.js';

import { useGetProductsQuery } from '@/fb/features/catalog/api/catalogApi.js';
import { clearCart } from '../../store/slices/cartCount.js';
import CartSummary from './child/CartSummary.jsx';
import ContactInfoForm from './child/ContactInfoForm.jsx';
import DeliveryMethodForm from './child/DeliveryMethodForm.jsx';
import PaymentMethodForm from './child/PaymentMethodForm.jsx';
import ProductList from './child/ProductList.jsx';

const CheckoutList = () => {
  const cartItems = useSelector(state => state.cartCount.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [warehouses, setWarehouses] = useState([]);
  const [deliveryMethod, setDeliveryMethod] = useState('pickup');

  const { data: products = [], isLoading } = useGetProductsQuery(undefined, {
    skip: cartItems.length === 0,
  });
  const cartProducts = cartItems.map(item => ({
    ...item,
    product: products.find(product => product.id === item.id),
  }));

  const totalAmount = cartProducts.reduce(
    (acc, { product, quantity }) => acc + (product ? product.price * quantity : 0),
    0,
  );
  const totalQuantity = cartItems.reduce((acc, item) => acc + item.quantity, 0);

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
      try {
        const response = await fetch('https://fakestoreapi.com/carts', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            userId: 1, // допустим, что userId захардкожен
            date: new Date(),
            products: JSON.parse(localStorage.getItem('cartCount')) || [], // Получаем данные из localStorage
            ...values, // Добавляем все данные формы
          }),
        });

        if (response.ok) {
          dispatch(clearCart()); // Очищаем корзину после успешного запроса
          alert('Заказ успешно оформлен!');
          navigate(ROUTES.HOME); // Переадресация на главную страницу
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
        <ProductList
          cartProducts={cartProducts}
          isLoading={isLoading}
        />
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

export default CheckoutList;
