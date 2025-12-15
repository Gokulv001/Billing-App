import axios from './api';

export const getInvoiceFields = () =>
  axios.get('/invoice/invoice-fields');

export const searchCustomer = (mobile: string) =>
  axios.get(`/invoice/customers/search?mobile=${mobile}`);

export const searchProducts = (name: string) =>
  axios.get(`/inventory/products/search?name=${name}`);

export const saveInvoice = (payload: any) =>
  axios.post('/invoice/add', payload);

export const updateInvoice = (id: string, payload: any) =>
  axios.put(`/invoice/update/${id}`, payload);
